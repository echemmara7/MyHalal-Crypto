const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HalalStaking", function () {
  let halalStaking;
  let myHalalToken;
  let owner;
  let user1;
  let user2;
  let rewardDistributor;

  // Staking tiers configuration
  const TIERS = [
    {
      name: "Bronze",
      minAmount: ethers.parseEther("1000"),
      multiplier: 100, // 1x
      period: 30 * 24 * 3600 // 30 days
    },
    {
      name: "Silver",
      minAmount: ethers.parseEther("5000"),
      multiplier: 150, // 1.5x
      period: 90 * 24 * 3600 // 90 days
    },
    {
      name: "Gold",
      minAmount: ethers.parseEther("10000"),
      multiplier: 200, // 2x
      period: 180 * 24 * 3600 // 180 days
    }
  ];

  const REWARD_RATE = ethers.parseEther("0.1"); // 0.1 tokens per second
  const REWARD_DURATION = 7 * 24 * 3600; // 1 week

  beforeEach(async function () {
    [owner, user1, user2, rewardDistributor] = await ethers.getSigners();

    // Deploy MyHalalToken
    const MyHalalToken = await ethers.getContractFactory("MyHalalToken");
    myHalalToken = await MyHalalToken.deploy(owner.address);
    await myHalalToken.waitForDeployment();

    // Deploy HalalStaking
    const HalalStaking = await ethers.getContractFactory("HalalStaking");
    halalStaking = await HalalStaking.deploy(await myHalalToken.getAddress(), owner.address);
    await halalStaking.waitForDeployment();

    // Setup tiers
    for (const tier of TIERS) {
      await halalStaking.addTier(
        tier.name,
        tier.minAmount,
        tier.multiplier,
        tier.period
      );
    }

    // Setup reward distributor
    await halalStaking.setRewardDistributor(rewardDistributor.address);

    // Mint tokens to users and approve staking contract
    await myHalalToken.mint(user1.address, ethers.parseEther("20000"));
    await myHalalToken.mint(user2.address, ethers.parseEther("15000"));
    await myHalalToken.mint(rewardDistributor.address, ethers.parseEther("100000"));

    await myHalalToken.connect(user1).approve(
      await halalStaking.getAddress(),
      ethers.parseEther("20000")
    );
    await myHalalToken.connect(user2).approve(
      await halalStaking.getAddress(),
      ethers.parseEther("15000")
    );
    await myHalalToken.connect(rewardDistributor).approve(
      await halalStaking.getAddress(),
      ethers.parseEther("100000")
    );
  });

  describe("Deployment & Setup", function () {
    it("Should deploy with correct parameters", async function () {
      expect(await halalStaking.stakingToken()).to.equal(await myHalalToken.getAddress());
      expect(await halalStaking.owner()).to.equal(owner.address);
      expect(await halalStaking.rewardDistributor()).to.equal(rewardDistributor.address);
    });

    it("Should set up tiers correctly", async function () {
      const tiersInfo = await halalStaking.getAllTiers();
      
      expect(tiersInfo.names.length).to.equal(3);
      expect(tiersInfo.names[0]).to.equal("Bronze");
      expect(tiersInfo.minAmounts[0]).to.equal(TIERS[0].minAmount);
      expect(tiersInfo.multipliers[0]).to.equal(TIERS[0].multiplier);
      expect(tiersInfo.periods[0]).to.equal(TIERS[0].period);
    });
  });

  describe("Staking", function () {
    it("Should stake tokens and assign correct tier", async function () {
      const stakeAmount = ethers.parseEther("5000"); // Silver tier
      
      await halalStaking.connect(user1).stake(stakeAmount);
      
      const userInfo = await halalStaking.getUserStakeInfo(user1.address);
      expect(userInfo.amount).to.equal(stakeAmount);
      expect(userInfo.tier).to.equal(1); // Silver tier index
      expect(userInfo.isActive).to.be.true;
    });

    it("Should update tier when staking additional tokens", async function () {
      // Initially stake for Bronze tier
      await halalStaking.connect(user1).stake(ethers.parseEther("1000"));
      
      // Add more to reach Gold tier
      await halalStaking.connect(user1).stake(ethers.parseEther("9000"));
      
      const userInfo = await halalStaking.getUserStakeInfo(user1.address);
      expect(userInfo.tier).to.equal(2); // Gold tier index
      expect(userInfo.amount).to.equal(ethers.parseEther("10000"));
    });

    it("Should prevent staking below minimum tier amount", async function () {
      const smallAmount = ethers.parseEther("500"); // Below Bronze tier
      
      await expect(
        halalStaking.connect(user1).stake(smallAmount)
      ).to.be.revertedWith("Amount below minimum tier requirement");
    });

    it("Should track total staked amount per tier", async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000")); // Gold
      await halalStaking.connect(user2).stake(ethers.parseEther("5000")); // Silver
      
      const tiersInfo = await halalStaking.getAllTiers();
      expect(tiersInfo.totalStaked[2]).to.equal(ethers.parseEther("10000")); // Gold
      expect(tiersInfo.totalStaked[1]).to.equal(ethers.parseEther("5000")); // Silver
    });
  });

  describe("Rewards", function () {
    beforeEach(async function () {
      // Setup reward period
      await halalStaking.connect(rewardDistributor).notifyRewardAmount(
        ethers.parseEther("10000"),
        REWARD_DURATION
      );
    });

    it("Should calculate rewards with tier multipliers", async function () {
      // User1 stakes in Gold tier
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
      
      // User2 stakes in Silver tier
      await halalStaking.connect(user2).stake(ethers.parseEther("5000"));
      
      // Advance time
      await ethers.provider.send("evm_increaseTime", [86400]); // 1 day
      await ethers.provider.send("evm_mine");
      
      const user1Earned = await halalStaking.earned(user1.address);
      const user2Earned = await halalStaking.earned(user2.address);
      
      // User1 should earn more due to higher multiplier
      expect(user1Earned).to.be.gt(user2Earned);
    });

    it("Should distribute rewards correctly", async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
      
      // Advance time
      await ethers.provider.send("evm_increaseTime", [REWARD_DURATION]);
      await ethers.provider.send("evm_mine");
      
      const earnedBefore = await halalStaking.earned(user1.address);
      await halalStaking.connect(user1).getReward();
      const earnedAfter = await halalStaking.earned(user1.address);
      
      expect(earnedBefore).to.be.gt(0);
      expect(earnedAfter).to.equal(0);
    });

    it("Should handle multiple reward periods", async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
      
      // Complete first reward period
      await ethers.provider.send("evm_increaseTime", [REWARD_DURATION]);
      await ethers.provider.send("evm_mine");
      
      // Start new reward period
      await halalStaking.connect(rewardDistributor).notifyRewardAmount(
        ethers.parseEther("5000"),
        REWARD_DURATION
      );
      
      // Advance into new period
      await ethers.provider.send("evm_increaseTime", [86400]);
      await ethers.provider.send("evm_mine");
      
      const earned = await halalStaking.earned(user1.address);
      expect(earned).to.be.gt(0);
    });
  });

  describe("Withdrawals", function () {
    beforeEach(async function () {
      // Stake in Gold tier
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
    });

    it("Should enforce lock period based on tier", async function () {
      // Try to withdraw before lock period
      await expect(
        halalStaking.connect(user1).withdraw(ethers.parseEther("5000"))
      ).to.be.revertedWith("Tokens are still locked");
      
      // Advance past lock period
      await ethers.provider.send("evm_increaseTime", [180 * 24 * 3600]); // 180 days
      await ethers.provider.send("evm_mine");
      
      // Should now be able to withdraw
      await halalStaking.connect(user1).withdraw(ethers.parseEther("5000"));
      
      const userInfo = await halalStaking.getUserStakeInfo(user1.address);
      expect(userInfo.amount).to.equal(ethers.parseEther("5000"));
    });

    it("Should update tier on partial withdrawal", async function () {
      // Advance past lock period
      await ethers.provider.send("evm_increaseTime", [180 * 24 * 3600]);
      await ethers.provider.send("evm_mine");
      
      // Withdraw to Silver tier amount
      await halalStaking.connect(user1).withdraw(ethers.parseEther("5000"));
      
      const userInfo = await halalStaking.getUserStakeInfo(user1.address);
      expect(userInfo.tier).to.equal(1); // Silver tier
    });

    it("Should handle emergency withdrawal", async function () {
      await halalStaking.pause();
      
      const initialBalance = await myHalalToken.balanceOf(user1.address);
      await halalStaking.connect(user1).emergencyWithdraw();
      const finalBalance = await myHalalToken.balanceOf(user1.address);
      
      expect(finalBalance - initialBalance).to.equal(ethers.parseEther("10000"));
      
      const userInfo = await halalStaking.getUserStakeInfo(user1.address);
      expect(userInfo.amount).to.equal(0);
      expect(userInfo.isActive).to.be.false;
    });
  });

  describe("Admin Functions", function () {
    it("Should allow adding new tier", async function () {
      await halalStaking.addTier(
        "Platinum",
        ethers.parseEther("20000"),
        250, // 2.5x
        365 * 24 * 3600 // 1 year
      );
      
      const tiersInfo = await halalStaking.getAllTiers();
      expect(tiersInfo.names[3]).to.equal("Platinum");
    });

    it("Should allow updating tier parameters", async function () {
      const newMinAmount = ethers.parseEther("2000");
      await halalStaking.updateTier(0, "Bronze+", newMinAmount, 120, 45 * 24 * 3600);
      
      const tiersInfo = await halalStaking.getAllTiers();
      expect(tiersInfo.names[0]).to.equal("Bronze+");
      expect(tiersInfo.minAmounts[0]).to.equal(newMinAmount);
    });

    it("Should allow pausing and unpausing", async function () {
      await halalStaking.pause();
      expect(await halalStaking.paused()).to.be.true;
      
      await expect(
        halalStaking.connect(user1).stake(ethers.parseEther("1000"))
      ).to.be.revertedWithCustomError(halalStaking, "EnforcedPause");
      
      await halalStaking.unpause();
      expect(await halalStaking.paused()).to.be.false;
    });

    it("Should allow updating reward distributor", async function () {
      await halalStaking.setRewardDistributor(user2.address);
      expect(await halalStaking.rewardDistributor()).to.equal(user2.address);
    });
  });

  describe("View Functions", function () {
    beforeEach(async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000")); // Gold tier
      await halalStaking.connect(user2).stake(ethers.parseEther("5000")); // Silver tier
    });

    it("Should return correct user stake info", async function () {
      const user1Info = await halalStaking.getUserStakeInfo(user1.address);
      
      expect(user1Info.amount).to.equal(ethers.parseEther("10000"));
      expect(user1Info.tier).to.equal(2); // Gold tier
      expect(user1Info.isActive).to.be.true;
      expect(user1Info.stakingTimestamp).to.be.gt(0);
    });

    it("Should return correct tier info", async function () {
      const goldTier = await halalStaking.getTierInfo(2);
      
      expect(goldTier.name).to.equal("Gold");
      expect(goldTier.minAmount).to.equal(TIERS[2].minAmount);
      expect(goldTier.multiplier).to.equal(TIERS[2].multiplier);
      expect(goldTier.period).to.equal(TIERS[2].period);
    });

    it("Should calculate time until withdrawal correctly", async function () {
      const timeUntilWithdraw = await halalStaking.getTimeUntilWithdraw(user1.address);
      expect(timeUntilWithdraw).to.be.approximately(
        TIERS[2].period,
        5 // Allow small deviation due to block times
      );
    });

    it("Should return all staking statistics", async function () {
      const stats = await halalStaking.getStakingStats();
      
      expect(stats.totalStaked).to.equal(ethers.parseEther("15000"));
      expect(stats.totalStakers).to.equal(2);
      expect(stats.rewardRate).to.be.gt(0);
      expect(stats.totalRewardsDistributed).to.equal(0);
    });
  });

  describe("Events", function () {
    it("Should emit correct events on stake", async function () {
      const amount = ethers.parseEther("5000");
      
      await expect(halalStaking.connect(user1).stake(amount))
        .to.emit(halalStaking, "Staked")
        .withArgs(user1.address, amount, 1) // Silver tier
        .to.emit(halalStaking, "TierAssigned")
        .withArgs(user1.address, 1); // Silver tier
    });

    it("Should emit correct events on withdraw", async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
      
      // Advance past lock period
      await ethers.provider.send("evm_increaseTime", [180 * 24 * 3600]);
      await ethers.provider.send("evm_mine");
      
      const withdrawAmount = ethers.parseEther("5000");
      
      await expect(halalStaking.connect(user1).withdraw(withdrawAmount))
        .to.emit(halalStaking, "Withdrawn")
        .withArgs(user1.address, withdrawAmount)
        .to.emit(halalStaking, "TierAssigned")
        .withArgs(user1.address, 1); // Downgrade to Silver
    });

    it("Should emit reward events", async function () {
      await halalStaking.connect(user1).stake(ethers.parseEther("10000"));
      
      await expect(
        halalStaking.connect(rewardDistributor).notifyRewardAmount(
          ethers.parseEther("10000"),
          REWARD_DURATION
        )
      ).to.emit(halalStaking, "RewardAdded")
        .withArgs(ethers.parseEther("10000"), REWARD_DURATION);
      
      // Advance time
      await ethers.provider.send("evm_increaseTime", [86400]);
      await ethers.provider.send("evm_mine");
      
      await expect(halalStaking.connect(user1).getReward())
        .to.emit(halalStaking, "RewardPaid")
        .withArgs(user1.address, await halalStaking.earned(user1.address));
    });
  });
});
