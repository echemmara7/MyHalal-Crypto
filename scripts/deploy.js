const hre = require("hardhat");

async function main() {
  console.log("Deploying MyHalal contracts...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log(`Deploying contracts with the account: ${deployer.address}`);

  // Deploy MyHalalToken
  const MyHalalToken = await hre.ethers.getContractFactory("MyHalalToken");
  const myHalalToken = await MyHalalToken.deploy(deployer.address);
  await myHalalToken.waitForDeployment();
  console.log(`MyHalalToken deployed to: ${await myHalalToken.getAddress()}`);

  // Deploy HalalCompliance
  const HalalCompliance = await hre.ethers.getContractFactory("HalalCompliance");
  const halalCompliance = await HalalCompliance.deploy(deployer.address);
  await halalCompliance.waitForDeployment();
  console.log(`HalalCompliance deployed to: ${await halalCompliance.getAddress()}`);

  // Deploy HalalStaking
  const HalalStaking = await hre.ethers.getContractFactory("HalalStaking");
  const halalStaking = await HalalStaking.deploy(await myHalalToken.getAddress(), deployer.address);
  await halalStaking.waitForDeployment();
  console.log(`HalalStaking deployed to: ${await halalStaking.getAddress()}`);

  console.log("Deployment complete!");

  // Verify contracts if not on a local network
  const networkName = hre.network.name;
  if (networkName !== "hardhat" && networkName !== "localhost") {
    console.log("Waiting for block confirmations...");
    
    // Wait for 6 block confirmations
    await myHalalToken.deploymentTransaction().wait(6);
    await halalCompliance.deploymentTransaction().wait(6);
    await halalStaking.deploymentTransaction().wait(6);
    
    console.log("Verifying contracts...");
    
    // Verify MyHalalToken
    await hre.run("verify:verify", {
      address: await myHalalToken.getAddress(),
      constructorArguments: [deployer.address],
    });
    
    // Verify HalalCompliance
    await hre.run("verify:verify", {
      address: await halalCompliance.getAddress(),
      constructorArguments: [deployer.address],
    });
    
    // Verify HalalStaking
    await hre.run("verify:verify", {
      address: await halalStaking.getAddress(),
      constructorArguments: [await myHalalToken.getAddress(), deployer.address],
    });
    
    console.log("Verification complete!");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });