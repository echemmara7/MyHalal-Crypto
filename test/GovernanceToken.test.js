const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("GovernanceToken", function () {
  let governanceToken;
  let owner;
  let user1;
  let user2;
  let user3;

  const INITIAL_SUPPLY = ethers.parseEther("1000000"); // 1M tokens
  const VOTING_DELAY = 1; // 1 block
  const VOTING_PERIOD = 50400; // ~1 week in blocks
  const PROPOSAL_THRESHOLD = ethers.parseEther("100000"); // 100K tokens

  beforeEach(async function () {
    [owner, user1, user2, user3] = await ethers.getSigners();

    // Deploy GovernanceToken
    const GovernanceToken = await ethers.getContractFactory("GovernanceToken");
    governanceToken = await GovernanceToken.deploy(owner.address);
    await governanceToken.waitForDeployment();

    // Distribute tokens to users
    await governanceToken.mint(user1.address, ethers.parseEther("200000"));
    await governanceToken.mint(user2.address, ethers.parseEther("150000"));
    await governanceToken.mint(user3.address, ethers.parseEther("50000"));
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await governanceToken.owner()).to.equal(owner.address);
    });

    it("Should have correct initial parameters", async function () {
      expect(await governanceToken.votingDelay()).to.equal(VOTING_DELAY);
      expect(await governanceToken.votingPeriod()).to.equal(VOTING_PERIOD);
      expect(await governanceToken.proposalThreshold()).to.equal(PROPOSAL_THRESHOLD);
    });

    it("Should have correct token details", async function () {
      expect(await governanceToken.name()).to.equal("MyHalal Governance");
      expect(await governanceToken.symbol()).to.equal("MHG");
      expect(await governanceToken.totalSupply()).to.equal(INITIAL_SUPPLY);
    });
  });

  describe("Token Functionality", function () {
    it("Should allow minting by owner", async function () {
      const mintAmount = ethers.parseEther("10000");
      const initialBalance = await governanceToken.balanceOf(user1.address);
      
      await governanceToken.mint(user1.address, mintAmount);
      
      const finalBalance = await governanceToken.balanceOf(user1.address);
      expect(finalBalance - initialBalance).to.equal(mintAmount);
    });

    it("Should prevent minting by non-owner", async function () {
      await expect(
        governanceToken.connect(user1).mint(user2.address, ethers.parseEther("1000"))
      ).to.be.revertedWithCustomError(governanceToken, "OwnableUnauthorizedAccount");
    });

    it("Should allow burning by token holders", async function () {
      const burnAmount = ethers.parseEther("1000");
      const initialBalance = await governanceToken.balanceOf(user1.address);
      
      await governanceToken.connect(user1).burn(burnAmount);
      
      const finalBalance = await governanceToken.balanceOf(user1.address);
      expect(initialBalance - finalBalance).to.equal(burnAmount);
    });

    it("Should allow burning from approved accounts", async function () {
      const burnAmount = ethers.parseEther("1000");
      
      await governanceToken.connect(user1).approve(user2.address, burnAmount);
      await governanceToken.connect(user2).burnFrom(user1.address, burnAmount);
      
      expect(await governanceToken.balanceOf(user1.address)).to.equal(
        ethers.parseEther("199000")
      );
    });
  });

  describe("Voting Power", function () {
    it("Should return correct voting power", async function () {
      const votingPower = await governanceToken.getVotingPower(user1.address);
      expect(votingPower).to.equal(ethers.parseEther("200000"));
    });

    it("Should delegate votes to self by default", async function () {
      const votes = await governanceToken.getVotes(user1.address);
      expect(votes).to.equal(ethers.parseEther("200000"));
    });

    it("Should allow delegation to another address", async function () {
      await governanceToken.connect(user1).delegate(user2.address);
      
      const user1Votes = await governanceToken.getVotes(user1.address);
      const user2Votes = await governanceToken.getVotes(user2.address);
      
      expect(user1Votes).to.equal(0);
      expect(user2Votes).to.equal(ethers.parseEther("350000")); // 150K + 200K delegated
    });
  });

  describe("Proposal Creation", function () {
    beforeEach(async function () {
      // Delegate votes to enable proposal creation
      await governanceToken.connect(user1).delegate(user1.address);
      await governanceToken.connect(user2).delegate(user2.address);
    });

    it("Should create proposal successfully", async function () {
      const title = "Test Proposal";
      const description = "This is a test proposal";
      const proposalType = 0; // GENERAL
      
      await expect(
        governanceToken.connect(user1).createProposal(title, description, proposalType, "0x")
      ).to.emit(governanceToken, "ProposalCreated");
      
      const proposal = await governanceToken.getProposal(1);
      expect(proposal.title).to.equal(title);
      expect(proposal.description).to.equal(description);
      expect(proposal.proposer).to.equal(user1.address);
    });

    it("Should prevent proposal creation below threshold", async function () {
      await expect(
        governanceToken.connect(user3).createProposal("Test", "Test", 0, "0x")
      ).to.be.revertedWith("Insufficient voting power to create proposal");
    });

    it("Should increment proposal counter", async function () {
      await governanceToken.connect(user1).createProposal("Test 1", "Test 1", 0, "0x");
      await governanceToken.connect(user1).createProposal("Test 2", "Test 2", 0, "0x");
      
      expect(await governanceToken.proposalCount()).to.equal(2);
    });
  });

  describe("Voting", function () {
    let proposalId;

    beforeEach(async function () {
      // Setup voting power
      await governanceToken.connect(user1).delegate(user1.address);
      await governanceToken.connect(user2).delegate(user2.address);
      await governanceToken.connect(user3).delegate(user3.address);
      
      // Create a proposal
      await governanceToken.connect(user1).createProposal(
        "Test Proposal",
        "Test Description",
        0,
        "0x"
      );
      proposalId = 1;
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
    });

    it("Should allow voting FOR", async function () {
      await expect(
        governanceToken.connect(user1).castVote(proposalId, 0) // FOR
      ).to.emit(governanceToken, "VoteCast")
        .withArgs(user1.address, proposalId, 0, ethers.parseEther("200000"));
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.forVotes).to.equal(ethers.parseEther("200000"));
    });

    it("Should allow voting AGAINST", async function () {
      await governanceToken.connect(user2).castVote(proposalId, 1); // AGAINST
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.againstVotes).to.equal(ethers.parseEther("150000"));
    });

    it("Should allow voting ABSTAIN", async function () {
      await governanceToken.connect(user3).castVote(proposalId, 2); // ABSTAIN
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.abstainVotes).to.equal(ethers.parseEther("50000"));
    });

    it("Should prevent double voting", async function () {
      await governanceToken.connect(user1).castVote(proposalId, 0);
      
      await expect(
        governanceToken.connect(user1).castVote(proposalId, 1)
      ).to.be.revertedWith("Already voted");
    });

    it("Should prevent voting on non-existent proposal", async function () {
      await expect(
        governanceToken.connect(user1).castVote(999, 0)
      ).to.be.revertedWith("Proposal does not exist");
    });

    it("Should prevent voting after period ends", async function () {
      // Fast forward past voting period
      for (let i = 0; i < VOTING_PERIOD + 1; i++) {
        await ethers.provider.send("evm_mine");
      }
      
      await expect(
        governanceToken.connect(user1).castVote(proposalId, 0)
      ).to.be.revertedWith("Voting period has ended");
    });
  });

  describe("Proposal Execution", function () {
    let proposalId;

    beforeEach(async function () {
      // Setup and create proposal
      await governanceToken.connect(user1).delegate(user1.address);
      await governanceToken.connect(user2).delegate(user2.address);
      
      await governanceToken.connect(user1).createProposal(
        "Test Proposal",
        "Test Description",
        0,
        "0x"
      );
      proposalId = 1;
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
      
      // Vote in favor
      await governanceToken.connect(user1).castVote(proposalId, 0); // FOR
      await governanceToken.connect(user2).castVote(proposalId, 0); // FOR
      
      // Move past voting period
      for (let i = 0; i < VOTING_PERIOD + 1; i++) {
        await ethers.provider.send("evm_mine");
      }
    });

    it("Should execute passed proposal", async function () {
      expect(await governanceToken.hasProposalPassed(proposalId)).to.be.true;
      
      await expect(
        governanceToken.executeProposal(proposalId)
      ).to.emit(governanceToken, "ProposalExecuted")
        .withArgs(proposalId);
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.executed).to.be.true;
    });

    it("Should prevent executing failed proposal", async function () {
      // Create a new proposal that will fail
      await governanceToken.connect(user1).createProposal(
        "Failing Proposal",
        "This will fail",
        0,
        "0x"
      );
      const failingProposalId = 2;
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
      
      // Vote against
      await governanceToken.connect(user1).castVote(failingProposalId, 1); // AGAINST
      await governanceToken.connect(user2).castVote(failingProposalId, 1); // AGAINST
      
      // Move past voting period
      for (let i = 0; i < VOTING_PERIOD + 1; i++) {
        await ethers.provider.send("evm_mine");
      }
      
      expect(await governanceToken.hasProposalPassed(failingProposalId)).to.be.false;
      
      await expect(
        governanceToken.executeProposal(failingProposalId)
      ).to.be.revertedWith("Proposal has not passed");
    });

    it("Should prevent double execution", async function () {
      await governanceToken.executeProposal(proposalId);
      
      await expect(
        governanceToken.executeProposal(proposalId)
      ).to.be.revertedWith("Proposal already executed");
    });
  });

  describe("Proposal Cancellation", function () {
    let proposalId;

    beforeEach(async function () {
      await governanceToken.connect(user1).delegate(user1.address);
      
      await governanceToken.connect(user1).createProposal(
        "Test Proposal",
        "Test Description",
        0,
        "0x"
      );
      proposalId = 1;
    });

    it("Should allow proposer to cancel proposal", async function () {
      await expect(
        governanceToken.connect(user1).cancelProposal(proposalId)
      ).to.emit(governanceToken, "ProposalCancelled")
        .withArgs(proposalId);
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.cancelled).to.be.true;
    });

    it("Should allow owner to cancel any proposal", async function () {
      await governanceToken.connect(owner).cancelProposal(proposalId);
      
      const proposal = await governanceToken.getProposal(proposalId);
      expect(proposal.cancelled).to.be.true;
    });

    it("Should prevent non-proposer from cancelling", async function () {
      await expect(
        governanceToken.connect(user2).cancelProposal(proposalId)
      ).to.be.revertedWith("Only proposer or owner can cancel");
    });

    it("Should prevent voting on cancelled proposal", async function () {
      await governanceToken.connect(user1).cancelProposal(proposalId);
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
      
      await expect(
        governanceToken.connect(user1).castVote(proposalId, 0)
      ).to.be.revertedWith("Proposal is cancelled");
    });
  });

  describe("Governance Parameters", function () {
    it("Should allow owner to update voting delay", async function () {
      const newDelay = 10;
      await governanceToken.updateVotingDelay(newDelay);
      expect(await governanceToken.votingDelay()).to.equal(newDelay);
    });

    it("Should allow owner to update voting period", async function () {
      const newPeriod = 100000;
      await governanceToken.updateVotingPeriod(newPeriod);
      expect(await governanceToken.votingPeriod()).to.equal(newPeriod);
    });

    it("Should allow owner to update proposal threshold", async function () {
      const newThreshold = ethers.parseEther("50000");
      await governanceToken.updateProposalThreshold(newThreshold);
      expect(await governanceToken.proposalThreshold()).to.equal(newThreshold);
    });

    it("Should prevent non-owner from updating parameters", async function () {
      await expect(
        governanceToken.connect(user1).updateVotingDelay(10)
      ).to.be.revertedWithCustomError(governanceToken, "OwnableUnauthorizedAccount");
      
      await expect(
        governanceToken.connect(user1).updateVotingPeriod(100000)
      ).to.be.revertedWithCustomError(governanceToken, "OwnableUnauthorizedAccount");
      
      await expect(
        governanceToken.connect(user1).updateProposalThreshold(ethers.parseEther("50000"))
      ).to.be.revertedWithCustomError(governanceToken, "OwnableUnauthorizedAccount");
    });
  });

  describe("Emergency Functions", function () {
    it("Should allow owner to pause contract", async function () {
      await governanceToken.pause();
      expect(await governanceToken.paused()).to.be.true;
      
      await expect(
        governanceToken.connect(user1).createProposal("Test", "Test", 0, "0x")
      ).to.be.revertedWithCustomError(governanceToken, "EnforcedPause");
    });

    it("Should allow owner to unpause contract", async function () {
      await governanceToken.pause();
      await governanceToken.unpause();
      expect(await governanceToken.paused()).to.be.false;
    });

    it("Should prevent non-owner from emergency functions", async function () {
      await expect(
        governanceToken.connect(user1).pause()
      ).to.be.revertedWithCustomError(governanceToken, "OwnableUnauthorizedAccount");
    });
  });

  describe("Quorum Calculation", function () {
    it("Should calculate quorum correctly", async function () {
      const totalSupply = await governanceToken.totalSupply();
      const expectedQuorum = totalSupply * BigInt(4) / BigInt(100); // 4% of total supply
      
      expect(await governanceToken.quorum()).to.equal(expectedQuorum);
    });

    it("Should check if proposal meets quorum", async function () {
      // Setup and create proposal
      await governanceToken.connect(user1).delegate(user1.address);
      await governanceToken.connect(user2).delegate(user2.address);
      
      await governanceToken.connect(user1).createProposal(
        "Quorum Test",
        "Testing quorum",
        0,
        "0x"
      );
      const proposalId = 1;
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
      
      // Vote with enough tokens to meet quorum
      await governanceToken.connect(user1).castVote(proposalId, 0); // 200K votes
      await governanceToken.connect(user2).castVote(proposalId, 0); // 150K votes
      
      // Total: 350K votes, which should be > 4% of 1M (40K)
      expect(await governanceToken.hasProposalPassed(proposalId)).to.be.true;
    });
  });

  describe("View Functions", function () {
    it("Should return correct proposal state", async function () {
      await governanceToken.connect(user1).delegate(user1.address);
      
      await governanceToken.connect(user1).createProposal(
        "State Test",
        "Testing states",
        0,
        "0x"
      );
      const proposalId = 1;
      
      // Should be in pending state initially
      expect(await governanceToken.getProposalState(proposalId)).to.equal(0); // PENDING
      
      // Move past voting delay to active
      await ethers.provider.send("evm_mine");
      expect(await governanceToken.getProposalState(proposalId)).to.equal(1); // ACTIVE
    });

    it("Should return user vote receipt", async function () {
      await governanceToken.connect(user1).delegate(user1.address);
      
      await governanceToken.connect(user1).createProposal("Test", "Test", 0, "0x");
      const proposalId = 1;
      
      // Move past voting delay
      await ethers.provider.send("evm_mine");
      
      await governanceToken.connect(user1).castVote(proposalId, 0);
      
      const receipt = await governanceToken.getReceipt(proposalId, user1.address);
      expect(receipt.hasVoted).to.be.true;
      expect(receipt.support).to.equal(0);
      expect(receipt.votes).to.equal(ethers.parseEther("200000"));
    });
  });
});
