import { useMemo } from 'react';
import { ethers, Contract } from 'ethers';
import { getContractAddress } from '../config/contracts';
import { SupportedChainId } from '../config/networks';

// Import ABIs
import MyHalalTokenABI from '../abi/MyHalalToken.json';
import HalalComplianceABI from '../abi/HalalCompliance.json';
import HalalStakingABI from '../abi/HalalStaking.json';
import CoinbaseConnectorABI from '../abi/CoinbaseConnector.json';
import ZakatCalculatorABI from '../abi/ZakatCalculator.json';
import GovernanceTokenABI from '../abi/GovernanceToken.json';
import ERC20ABI from '../abi/ERC20.json';

// Contract types
export type ContractName = 
  | 'MyHalalToken'
  | 'HalalCompliance'
  | 'HalalStaking'
  | 'CoinbaseConnector'
  | 'ZakatCalculator'
  | 'GovernanceToken';

// ABI mapping
const contractABIs = {
  MyHalalToken: MyHalalTokenABI.abi,
  HalalCompliance: HalalComplianceABI.abi,
  HalalStaking: HalalStakingABI.abi,
  CoinbaseConnector: CoinbaseConnectorABI.abi,
  ZakatCalculator: ZakatCalculatorABI.abi,
  GovernanceToken: GovernanceTokenABI.abi,
};

/**
 * Hook to get a contract instance by name
 */
export function useNamedContract(
  contractName: ContractName,
  chainId?: SupportedChainId,
  signerOrProvider?: ethers.Signer | ethers.Provider | null
) {
  return useMemo(() => {
    if (!chainId) return null;
    
    const address = getContractAddress(contractName, chainId);
    if (!address) return null;
    
    const abi = contractABIs[contractName];
    if (!abi) return null;
    
    try {
      return new ethers.Contract(address, abi, signerOrProvider || null);
    } catch (error) {
      console.error(`Error creating ${contractName} contract:`, error);
      return null;
    }
  }, [contractName, chainId, signerOrProvider]);
}

/**
 * Hook to get a contract instance by address and ABI
 */
export function useContract(
  address: string,
  abi: any,
  signerOrProvider?: ethers.Signer | ethers.Provider | null
) {
  return useMemo(() => {
    if (!address || !abi) return null;
    
    try {
      return new ethers.Contract(address, abi, signerOrProvider || null);
    } catch (error) {
      console.error('Error creating contract:', error);
      return null;
    }
  }, [address, abi, signerOrProvider]);
}

/**
 * Hook to get an ERC20 token contract
 */
export function useERC20Contract(
  tokenAddress: string,
  signerOrProvider?: ethers.Signer | ethers.Provider | null
) {
  return useContract(tokenAddress, ERC20ABI, signerOrProvider);
}