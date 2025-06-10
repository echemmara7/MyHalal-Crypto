const hre = require("hardhat");

async function main() {
  // Get the deployed contract addresses from the environment or a config file
  const tokenAddress = process.env.TOKEN_ADDRESS;
  const complianceAddress = process.env.COMPLIANCE_ADDRESS;
  const stakingAddress = process.env.STAKING_ADDRESS;
  
  if (!tokenAddress || !complianceAddress || !stakingAddress) {
    console.error("Please set the contract addresses in the environment variables");
    return;
  }

  // Get the signer
  const [signer] = await ethers.getSigners();
  console.log(`Interacting with contracts using account: ${signer.address}`);

  // Get contract instances
  const myHalalToken = await ethers.getContractAt("MyHalalToken", tokenAddress);
  const halalCompliance = await ethers.getContractAt("HalalCompliance", complianceAddress);
  const halalStaking = await ethers.getContractAt("HalalStaking", stakingAddress);

  // Display token information
  const name = await myHalalToken.name();
  const symbol = await myHalalToken.symbol();
  const totalSupply = await myHalalToken.totalSupply();
  const decimals = await myHalalToken.decimals();
  
  console.log("Token Information:");
  console.log(`- Name: ${name}`);
  console.log(`- Symbol: ${symbol}`);
  console.log(`- Total Supply: ${ethers.formatUnits(totalSupply, decimals)}`);
  console.log(`- Decimals: ${decimals}`);
  
  // Check compliance status
  const isHalalCompliant = await myHalalToken.isHalalCompliant();
  console.log(`\nToken Halal Compliance Status: ${isHalalCompliant ? "Compliant" : "Non-Compliant"}`);
  
  // Check staking information
  const stakedBalance = await halalStaking.balanceOf(signer.address);
  const earned = await halalStaking.earned(signer.address);
  const rewardRate = await halalStaking.rewardRate();
  
  console.log("\nStaking Information:");
  console.log(`- Your Staked Balance: ${ethers.formatEther(stakedBalance)}`);
  console.log(`- Your Earned Rewards: ${ethers.formatEther(earned)}`);
  console.log(`- Current Reward Rate: ${ethers.formatEther(rewardRate)} tokens per second`);
  
  // Example interaction: Approve tokens for staking
  const approvalAmount = ethers.parseEther("100");
  console.log(`\nApproving ${ethers.formatEther(approvalAmount)} tokens for staking...`);
  
  const approveTx = await myHalalToken.approve(stakingAddress, approvalAmount);
  await approveTx.wait();
  console.log(`Approval transaction confirmed: ${approveTx.hash}`);
  
  // Example interaction: Stake tokens
  const stakeAmount = ethers.parseEther("50");
  console.log(`\nStaking ${ethers.formatEther(stakeAmount)} tokens...`);
  
  const stakeTx = await halalStaking.stake(stakeAmount);
  await stakeTx.wait();
  console.log(`Staking transaction confirmed: ${stakeTx.hash}`);
  
  // Updated staking information
  const updatedStakedBalance = await halalStaking.balanceOf(signer.address);
  console.log(`\nUpdated Staked Balance: ${ethers.formatEther(updatedStakedBalance)}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });