const hre = require("hardhat");

async function main() {
  console.log("Deploying MyHalal contracts...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log(`Deploying contracts with the account: ${deployer.address}`);

  // Deploy MyHalalToken
  console.log("\n1. Deploying MyHalalToken...");
  const MyHalalToken = await hre.ethers.getContractFactory("MyHalalToken");
  const myHalalToken = await MyHalalToken.deploy(deployer.address);
  await myHalalToken.waitForDeployment();
  console.log(`MyHalalToken deployed to: ${await myHalalToken.getAddress()}`);

  // Deploy HalalCompliance
  console.log("\n2. Deploying HalalCompliance...");
  const HalalCompliance = await hre.ethers.getContractFactory("HalalCompliance");
  const halalCompliance = await HalalCompliance.deploy(deployer.address);
  await halalCompliance.waitForDeployment();
  console.log(`HalalCompliance deployed to: ${await halalCompliance.getAddress()}`);

  // Deploy ZakatCalculator
  console.log("\n3. Deploying ZakatCalculator...");
  const ZakatCalculator = await hre.ethers.getContractFactory("ZakatCalculator");
  const zakatCalculator = await ZakatCalculator.deploy(deployer.address, deployer.address);
  await zakatCalculator.waitForDeployment();
  console.log(`ZakatCalculator deployed to: ${await zakatCalculator.getAddress()}`);

  // Deploy GovernanceToken
  console.log("\n4. Deploying GovernanceToken...");
  const GovernanceToken = await hre.ethers.getContractFactory("GovernanceToken");
  const governanceToken = await GovernanceToken.deploy(deployer.address);
  await governanceToken.waitForDeployment();
  console.log(`GovernanceToken deployed to: ${await governanceToken.getAddress()}`);

  // Deploy HalalStaking
  console.log("\n5. Deploying HalalStaking...");
  const HalalStaking = await hre.ethers.getContractFactory("HalalStaking");
  const halalStaking = await HalalStaking.deploy(await myHalalToken.getAddress(), deployer.address);
  await halalStaking.waitForDeployment();
  console.log(`HalalStaking deployed to: ${await halalStaking.getAddress()}`);

  // Deploy CoinbaseConnector
  console.log("\n6. Deploying CoinbaseConnector...");
  const CoinbaseConnector = await hre.ethers.getContractFactory("CoinbaseConnector");
  const coinbaseConnector = await CoinbaseConnector.deploy(
    deployer.address,
    "0x0000000000000000000000000000000000000000", // Placeholder bridge address
    deployer.address // Fee recipient
  );
  await coinbaseConnector.waitForDeployment();
  console.log(`CoinbaseConnector deployed to: ${await coinbaseConnector.getAddress()}`);

  // Setup initial configurations
  console.log("\n7. Setting up initial configurations...");
  
  // Add MyHalalToken to ZakatCalculator supported tokens
  console.log("Adding MyHalalToken to ZakatCalculator...");
  await zakatCalculator.addSupportedToken(
    await myHalalToken.getAddress(),
    hre.ethers.parseEther("1.25") // $1.25 initial price
  );
  
  // Add MyHalalToken to CoinbaseConnector supported tokens
  console.log("Adding MyHalalToken to CoinbaseConnector...");
  await coinbaseConnector.addSupportedToken(await myHalalToken.getAddress());

  // Print deployment summary
  console.log("\n=== DEPLOYMENT SUMMARY ===");
  console.log("MyHalalToken:", await myHalalToken.getAddress());
  console.log("HalalCompliance:", await halalCompliance.getAddress());
  console.log("ZakatCalculator:", await zakatCalculator.getAddress());
  console.log("GovernanceToken:", await governanceToken.getAddress());
  console.log("HalalStaking:", await halalStaking.getAddress());
  console.log("CoinbaseConnector:", await coinbaseConnector.getAddress());

  // Save deployment addresses to a file
  const fs = require('fs');
  const deploymentInfo = {
    network: hre.network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      MyHalalToken: await myHalalToken.getAddress(),
      HalalCompliance: await halalCompliance.getAddress(),
      ZakatCalculator: await zakatCalculator.getAddress(),
      GovernanceToken: await governanceToken.getAddress(),
      HalalStaking: await halalStaking.getAddress(),
      CoinbaseConnector: await coinbaseConnector.getAddress()
    }
  };

  fs.writeFileSync(
    `deployments-${hre.network.name}.json`,
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log(`\nDeployment info saved to deployments-${hre.network.name}.json`);

  // Verify contracts if not on a local network
  const networkName = hre.network.name;
  if (networkName !== "hardhat" && networkName !== "localhost") {
    console.log("\n8. Waiting for block confirmations...");
    
    // Wait for 6 block confirmations for each contract
    await myHalalToken.deploymentTransaction().wait(6);
    await halalCompliance.deploymentTransaction().wait(6);
    await zakatCalculator.deploymentTransaction().wait(6);
    await governanceToken.deploymentTransaction().wait(6);
    await halalStaking.deploymentTransaction().wait(6);
    await coinbaseConnector.deploymentTransaction().wait(6);
    
    console.log("Verifying contracts...");
    
    const contractsToVerify = [
      {
        name: "MyHalalToken",
        address: await myHalalToken.getAddress(),
        args: [deployer.address]
      },
      {
        name: "HalalCompliance",
        address: await halalCompliance.getAddress(),
        args: [deployer.address]
      },
      {
        name: "ZakatCalculator",
        address: await zakatCalculator.getAddress(),
        args: [deployer.address, deployer.address]
      },
      {
        name: "GovernanceToken",
        address: await governanceToken.getAddress(),
        args: [deployer.address]
      },
      {
        name: "HalalStaking",
        address: await halalStaking.getAddress(),
        args: [await myHalalToken.getAddress(), deployer.address]
      },
      {
        name: "CoinbaseConnector",
        address: await coinbaseConnector.getAddress(),
        args: [deployer.address, "0x0000000000000000000000000000000000000000", deployer.address]
      }
    ];

    for (const contract of contractsToVerify) {
      try {
        console.log(`Verifying ${contract.name}...`);
        await hre.run("verify:verify", {
          address: contract.address,
          constructorArguments: contract.args,
        });
        console.log(`${contract.name} verified successfully`);
      } catch (error) {
        console.log(`Error verifying ${contract.name}:`, error.message);
      }
    }
  }

  console.log("\n✅ Deployment completed successfully!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
