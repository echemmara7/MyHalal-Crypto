const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyHalalToken", function () {
  let myHalalToken;
  let owner;
  let addr1;
  let addr2;
  let addrs;

  beforeEach(async function () {
    [owner, addr1, addr2, ...addrs] = await ethers.getSigners();

    const MyHalalToken = await ethers.getContractFactory("MyHalalToken");
    myHalalToken = await MyHalalToken.deploy(owner.address);
    await myHalalToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await myHalalToken.owner()).to.equal(owner.address);
    });

    it("Should assign the total supply of tokens to the owner", async function () {
      const ownerBalance = await myHalalToken.balanceOf(owner.address);
      expect(await myHalalToken.totalSupply()).to.equal(ownerBalance);
    });

    it("Should set the compliance authority to the owner", async function () {
      expect(await myHalalToken.complianceAuthority()).to.equal(owner.address);
    });

    it("Should set initial compliance status to true", async function () {
      expect(await myHalalToken.isHalalCompliant()).to.equal(true);
    });
  });

  describe("Transactions", function () {
    it("Should transfer tokens between accounts", async function () {
      // Transfer 50 tokens from owner to addr1
      await myHalalToken.transfer(addr1.address, 50);
      const addr1Balance = await myHalalToken.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(50);

      // Transfer 50 tokens from addr1 to addr2
      await myHalalToken.connect(addr1).transfer(addr2.address, 50);
      const addr2Balance = await myHalalToken.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(50);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const initialOwnerBalance = await myHalalToken.balanceOf(owner.address);

      // Try to send 1 token from addr1 (0 tokens) to owner
      await expect(
        myHalalToken.connect(addr1).transfer(owner.address, 1)
      ).to.be.revertedWithCustomError(myHalalToken, "ERC20InsufficientBalance");

      // Owner balance shouldn't have changed
      expect(await myHalalToken.balanceOf(owner.address)).to.equal(
        initialOwnerBalance
      );
    });

    it("Should fail if token is not halal compliant", async function () {
      // Set compliance status to false
      await myHalalToken.setComplianceStatus(false);
      
      // Try to transfer tokens
      await expect(
        myHalalToken.transfer(addr1.address, 50)
      ).to.be.revertedWith("Token is not halal compliant");
    });
  });

  describe("Compliance Management", function () {
    it("Should allow compliance authority to update compliance status", async function () {
      await myHalalToken.setComplianceStatus(false);
      expect(await myHalalToken.isHalalCompliant()).to.equal(false);
      
      await myHalalToken.setComplianceStatus(true);
      expect(await myHalalToken.isHalalCompliant()).to.equal(true);
    });
    
    it("Should not allow non-authority to update compliance status", async function () {
      await expect(
        myHalalToken.connect(addr1).setComplianceStatus(false)
      ).to.be.revertedWith("Only compliance authority can update status");
    });
    
    it("Should allow compliance authority to transfer authority", async function () {
      await myHalalToken.setComplianceAuthority(addr1.address);
      expect(await myHalalToken.complianceAuthority()).to.equal(addr1.address);
      
      // New authority should be able to update compliance status
      await myHalalToken.connect(addr1).setComplianceStatus(false);
      expect(await myHalalToken.isHalalCompliant()).to.equal(false);
    });
    
    it("Should not allow non-authority to transfer authority", async function () {
      await expect(
        myHalalToken.connect(addr1).setComplianceAuthority(addr2.address)
      ).to.be.revertedWith("Only current authority can transfer authority");
    });
  });
});