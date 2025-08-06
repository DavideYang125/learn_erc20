const hre = require("hardhat");

async function main() {
  const initialSupply = 1000000;
  
  // 获取合约工厂
  const VSampleToken = await hre.ethers.getContractFactory("VSampleToken");
  
  // 部署合约
  const token = await VSampleToken.deploy(initialSupply);
  
  // 等待部署确认
  await token.waitForDeployment();
  
  // 获取合约地址
  const tokenAddress = await token.getAddress();
  console.log(`Token deployed to: ${tokenAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});