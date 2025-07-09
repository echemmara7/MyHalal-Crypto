// Contract addresses configuration
import { SupportedChainId } from './networks';

// Contract address type by network
export type ContractAddresses = {
  [chainId in SupportedChainId]?: string;
};

// Contract addresses for each network
export const CONTRACT_ADDRESSES: {
  MyHalalToken: ContractAddresses;
  HalalCompliance: ContractAddresses;
  HalalStaking: ContractAddresses;
  CoinbaseConnector: ContractAddresses;
  ZakatCalculator: ContractAddresses;
  GovernanceToken: ContractAddresses;
} = {
  MyHalalToken: {
    1: process.env.NEXT_PUBLIC_TOKEN_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_TOKEN_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_TOKEN_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_TOKEN_ADDRESS_SEPOLIA || '',
  },
  HalalCompliance: {
    1: process.env.NEXT_PUBLIC_COMPLIANCE_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_COMPLIANCE_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_COMPLIANCE_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_COMPLIANCE_ADDRESS_SEPOLIA || '',
  },
  HalalStaking: {
    1: process.env.NEXT_PUBLIC_STAKING_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_STAKING_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_STAKING_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_STAKING_ADDRESS_SEPOLIA || '',
  },
  CoinbaseConnector: {
    1: process.env.NEXT_PUBLIC_CONNECTOR_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_CONNECTOR_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_CONNECTOR_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_CONNECTOR_ADDRESS_SEPOLIA || '',
  },
  ZakatCalculator: {
    1: process.env.NEXT_PUBLIC_ZAKAT_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_ZAKAT_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_ZAKAT_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_ZAKAT_ADDRESS_SEPOLIA || '',
  },
  GovernanceToken: {
    1: process.env.NEXT_PUBLIC_GOVERNANCE_ADDRESS_MAINNET || '',
    8453: process.env.NEXT_PUBLIC_GOVERNANCE_ADDRESS_BASE || '',
    84531: process.env.NEXT_PUBLIC_GOVERNANCE_ADDRESS_BASE_GOERLI || '',
    11155111: process.env.NEXT_PUBLIC_GOVERNANCE_ADDRESS_SEPOLIA || '',
  },
};

import { DEMO_CONTRACT_ADDRESSES } from './demoContracts';

// Get contract address for current chain
export function getContractAddress(contractName: keyof typeof CONTRACT_ADDRESSES, chainId: SupportedChainId): string {
  // For demo mode or development, use mock addresses
  if (process.env.NEXT_PUBLIC_DEMO_MODE === 'true' || process.env.NODE_ENV === 'development') {
    return DEMO_CONTRACT_ADDRESSES[contractName] || '';
  }
  
  const addresses = CONTRACT_ADDRESSES[contractName];
  return addresses?.[chainId] || '';
}