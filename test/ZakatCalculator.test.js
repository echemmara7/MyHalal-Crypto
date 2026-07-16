const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ZakatCalculator", function () {
  let zakatCalculator;
  let myHalalToken;
  let owner;
  let zakatRecipient;
  let user1;
  let user2;

  const NISAB_THRESHOLD = ethers.parseEther("5000"); // $5000 USD
  const ZAKAT_RATE = 250; // 2.5% in basis points
  const INITIAL_TOKEN_PRICE = ethers.parseEther("5"); // $5 per token to make 1500 tokens = $7500 > nisab

  beforeEach(async function () {
    [owner, zakatRecipient, user1, user2] = await ethers.getSigners();

    // Deploy MyHalalToken
    const MyHalalToken = await ethers.getContractFactory("MyHalalToken");
    myHalalToken = await MyHalalToken.deploy(owner.address);
    await myHalalToken.waitForDeployment();

    // Deploy ZakatCalculator
    const ZakatCalculator = await ethers.getContractFactory("ZakatCalculator");
    zakatCalculator = await ZakatCalculator.deploy(owner.address, zakatRecipient.address);
    await zakatCalculator.waitForDeployment();

    // Add MyHalalToken as supported token
    await zakatCalculator.addSupportedToken(await myHalalToken.getAddress(), INITIAL_TOKEN_PRICE);

    // Mint tokens to users for testing
    await myHalalToken.mint(user1.address, ethers.parseEther("1500")); // Test 4: Should have 1500 tokens
    await myHalalToken.mint(user2.address, ethers.parseEther("2000"));
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await zakatCalculator.owner()).to.equal(owner.address);
    });

    it("Should set the right zakat recipient", async function () {
      expect(await zakatCalculator.zakatRecipient()).to.equal(zakatRecipient.address);
    });

    it("Should set the correct nisab threshold", async function () {
      expect(await zakatCalculator.nisabThresholdUSD()).to.equal(NISAB_THRESHOLD);
    });

    it("Should set the correct zakat rate", async function () {
      expect(await zakatCalculator.zakatRate()).to.equal(ZAKAT_RATE);
    });
  });

  describe("Token Management", function () {
    it("Should add supported token correctly", async function () {
      const tokenInfo = await zakatCalculator.supportedTokens(await myHalalToken.getAddress());
      expect(tokenInfo.isSupported).to.be.true;
      expect(tokenInfo.priceUSD).to.equal(INITIAL_TOKEN_PRICE);
    });

    it("Should update token price", async function () {
      const newPrice = ethers.parseEther("2.0");
      await zakatCalculator.updateTokenPrice(await myHalalToken.getAddress(), newPrice);
      
      const tokenInfo = await zakatCalculator.supportedTokens(await myHalalToken.getAddress());
      expect(tokenInfo.priceUSD).to.equal(newPrice);
    });

    it("Should remove supported token", async function () {
      await zakatCalculator.removeSupportedToken(await myHalalToken.getAddress());
      
      const tokenInfo = await zakatCalculator.supportedTokens(await myHalalToken.getAddress());
      expect(tokenInfo.isSupported).to.be.false;
    });

    it("Should revert when non-owner tries to add token", async function () {
      await expect(
        zakatCalculator.connect(user1).addSupportedToken(await myHalalToken.getAddress(), INITIAL_TOKEN_PRICE)
      ).to.be.revertedWithCustomError(zakatCalculator, "OwnableUnauthorizedAccount");
    });
  });

  describe("Holdings Registration", function () {
    it("Should register holdings correctly", async function () {
      const amount = ethers.parseEther("1000");
      await zakatCalculator.connect(user1).registerHolding(await myHalalToken.getAddress(), amount);
      
      const holding = await zakatCalculator.userHoldings(user1.address, await myHalalToken.getAddress());
      expect(holding.amount).to.equal(amount);
      expect(holding.registrationTime).to.be.gt(0);
    });

    it("Should update existing holdings", async function () {
      const initialAmount = ethers.parseEther("1000");
      const additionalAmount = ethers.parseEther("500");
      
      await zakatCalculator.connect(user1).registerHolding(await myHalalToken.getAddress(), initialAmount);
      await zakatCalculator.connect(user1).registerHolding(await myHalalToken.getAddress(), additionalAmount);
      
      const holding = await zakatCalculator.userHoldings(user1.address, await myHalalToken.getAddress());
      expect(holding.amount).to.equal(initialAmount + additionalAmount);
    });

    it("Should revert for unsupported token", async function () {
      const UnsupportedToken = await ethers.getContractFactory("MyHalalToken");
      const unsupportedToken = await UnsupportedToken.deploy(owner.address);
      
      await expect(
        zakatCalculator.connect(user1).registerHolding(await unsupportedToken.getAddress(), ethers.parseEther("1000"))
      ).to.be.revertedWith("Token not supported");
    });
  });

  describe("Portfolio Value Calculation", function () {
    beforeEach(async function () {
      // Register holdings for user1
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("1500")
      );
    });

    it("Should calculate portfolio value correctly", async function () {
      const tokens = [await myHalalToken.getAddress()];
      const portfolioValue = await zakatCalculator.getPortfolioValueUSD(user1.address, tokens);
      
      // 1500 tokens * $5 = $7500
      const expectedValue = ethers.parseEther("7500");
      expect(portfolioValue).to.equal(expectedValue);
    });

    it("Should return zero for empty portfolio", async function () {
      const tokens = [await myHalalToken.getAddress()];
      const portfolioValue = await zakatCalculator.getPortfolioValueUSD(user2.address, tokens);
      expect(portfolioValue).to.equal(0);
    });
  });

  describe("Nisab Threshold Check", function () {
    it("Should return true when portfolio exceeds nisab", async function () {
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("1500") // $7500 value with $5 token price
      );
      
      const tokens = [await myHalalToken.getAddress()];
      const meetsNisab = await zakatCalculator.checkNisabThreshold(user1.address, tokens);
      expect(meetsNisab).to.be.true;
    });

    it("Should return false when portfolio is below nisab", async function () {
      await zakatCalculator.connect(user2).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("900") // $4500 value with $5 token price
      );
      
      const tokens = [await myHalalToken.getAddress()];
      const meetsNisab = await zakatCalculator.checkNisabThreshold(user2.address, tokens);
      expect(meetsNisab).to.be.false;
    });
  });

  describe("Zakat Calculation", function () {
    beforeEach(async function () {
      // Register holdings that exceed nisab
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("5000") // $6250 value
      );
      
      // Fast forward time to meet holding period
      await ethers.provider.send("evm_increaseTime", [365 * 24 * 60 * 60]); // 1 year
      await ethers.provider.send("evm_mine");
    });

    it("Should calculate zakat correctly for eligible user", async function () {
      // Register the full balance of 1500 tokens
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(),
        ethers.parseEther("1500")
      );
      
      const result = await zakatCalculator.calculateZakat(user1.address, await myHalalToken.getAddress());
      
      expect(result.isEligible).to.be.true;
      // 1500 tokens * 2.5% = 37.5 tokens
      expect(result.zakatDue).to.equal(ethers.parseEther("37.5"));
    });

    it("Should return zero zakat for ineligible user", async function () {
      const result = await zakatCalculator.calculateZakat(user2.address, await myHalalToken.getAddress());
      
      expect(result.isEligible).to.be.false;
      expect(result.zakatDue).to.equal(0);
    });

    it("Should return zero if holding period not met", async function () {
      // Register new holdings (recent registration)
      await zakatCalculator.connect(user2).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("10000") // High value but recent
      );
      
      const result = await zakatCalculator.calculateZakat(user2.address, await myHalalToken.getAddress());
      expect(result.isEligible).to.be.false;
    });
  });

  describe("Zakat Payment", function () {
    beforeEach(async function () {
      // Setup user1 with eligible zakat
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("1500")
      );
      
      // Fast forward time
      await ethers.provider.send("evm_increaseTime", [365 * 24 * 60 * 60]);
      await ethers.provider.send("evm_mine");
      
      // Approve zakat calculator to spend tokens
      await myHalalToken.connect(user1).approve(
        await zakatCalculator.getAddress(), 
        ethers.parseEther("1000")
      );
    });

    it("Should pay zakat successfully", async function () {
      // Register the full balance of 1500 tokens
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(),
        ethers.parseEther("1500")
      );
      
      const initialRecipientBalance = await myHalalToken.balanceOf(zakatRecipient.address);
      const initialUserBalance = await myHalalToken.balanceOf(user1.address);
      
      await zakatCalculator.connect(user1).payZakat(await myHalalToken.getAddress());
      
      const finalRecipientBalance = await myHalalToken.balanceOf(zakatRecipient.address);
      const finalUserBalance = await myHalalToken.balanceOf(user1.address);
      
      // Check that zakat was transferred (2.5% of 1500 = 37.5 tokens)
      const zakatAmount = ethers.parseEther("37.5");
      expect(finalRecipientBalance - initialRecipientBalance).to.equal(zakatAmount);
      expect(initialUserBalance - finalUserBalance).to.equal(zakatAmount);
    });

    it("Should update zakat history after payment", async function () {
      await zakatCalculator.connect(user1).payZakat(await myHalalToken.getAddress());
      
      const history = await zakatCalculator.getZakatHistory(user1.address, await myHalalToken.getAddress());
      expect(history.amount).to.equal(ethers.parseEther("125"));
      expect(history.lastPayment).to.be.gt(0);
      expect(history.totalPaid).to.equal(ethers.parseEther("125"));
    });

    it("Should prevent double payment in same period", async function () {
      await zakatCalculator.connect(user1).payZakat(await myHalalToken.getAddress());
      
      await expect(
        zakatCalculator.connect(user1).payZakat(await myHalalToken.getAddress())
      ).to.be.revertedWith("Zakat already paid for this period");
    });

    it("Should revert if user is not eligible", async function () {
      await expect(
        zakatCalculator.connect(user2).payZakat(await myHalalToken.getAddress())
      ).to.be.revertedWith("Not eligible for zakat payment");
    });
  });

  describe("Emergency Functions", function () {
    it("Should allow owner to pause contract", async function () {
      await zakatCalculator.pause();
      expect(await zakatCalculator.paused()).to.be.true;
      
      await expect(
        zakatCalculator.connect(user1).registerHolding(await myHalalToken.getAddress(), ethers.parseEther("1000"))
      ).to.be.revertedWith("Pausable: paused");
    });

    it("Should allow owner to unpause contract", async function () {
      await zakatCalculator.pause();
      await zakatCalculator.unpause();
      expect(await zakatCalculator.paused()).to.be.false;
    });

    it("Should allow owner to update zakat recipient", async function () {
      await zakatCalculator.updateZakatRecipient(user2.address);
      expect(await zakatCalculator.zakatRecipient()).to.equal(user2.address);
    });

    it("Should revert when non-owner tries emergency functions", async function () {
      await expect(
        zakatCalculator.connect(user1).pause()
      ).to.be.revertedWithCustomError(zakatCalculator, "OwnableUnauthorizedAccount");
      
      await expect(
        zakatCalculator.connect(user1).updateZakatRecipient(user2.address)
      ).to.be.revertedWithCustomError(zakatCalculator, "OwnableUnauthorizedAccount");
    });
  });

  describe("Events", function () {
    it("Should emit HoldingRegistered event", async function () {
      const amount = ethers.parseEther("1000");
      
      await expect(
        zakatCalculator.connect(user1).registerHolding(await myHalalToken.getAddress(), amount)
      ).to.emit(zakatCalculator, "HoldingRegistered")
        .withArgs(user1.address, await myHalalToken.getAddress(), amount);
    });

    it("Should emit ZakatPaid event", async function () {
      // Setup eligible user
      await zakatCalculator.connect(user1).registerHolding(
        await myHalalToken.getAddress(), 
        ethers.parseEther("5000")
      );
      
      await ethers.provider.send("evm_increaseTime", [365 * 24 * 60 * 60]);
      await ethers.provider.send("evm_mine");
      
      await myHalalToken.connect(user1).approve(
        await zakatCalculator.getAddress(), 
        ethers.parseEther("1000")
      );
      
      await expect(
        zakatCalculator.connect(user1).payZakat(await myHalalToken.getAddress())
      ).to.emit(zakatCalculator, "ZakatPaid")
        .withArgs(user1.address, await myHalalToken.getAddress(), ethers.parseEther("125"));
    });
  });
});
