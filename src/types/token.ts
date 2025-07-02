// Token information
export interface Token {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  logoURI?: string;
  isHalal: boolean;
  chainId: number;
  price?: TokenPrice;
  tags?: string[];
}

// Token price information
export interface TokenPrice {
  usd: number;
  usd24hChange: number;
  eth?: number;
  eth24hChange?: number;
  lastUpdated: number;
}

// Token balance
export interface TokenBalance {
  token: Token;
  balance: string;
  balanceUsd?: string;
}

// Token list
export interface TokenList {
  name: string;
  logoURI?: string;
  timestamp: string;
  version: {
    major: number;
    minor: number;
    patch: number;
  };
  tokens: Token[];
}

// Token pair for swapping
export interface TokenPair {
  inputToken: Token;
  outputToken: Token;
  inputAmount: string;
  outputAmount: string;
  exchangeRate: number;
  priceImpact: number;
  route: Token[];
  fee: number;
}

// Token transaction
export interface TokenTransaction {
  hash: string;
  timestamp: number;
  from: string;
  to: string;
  value: string;
  tokenAddress: string;
  tokenSymbol: string;
  tokenDecimals: number;
  type: 'transfer' | 'approval' | 'swap' | 'stake' | 'unstake' | 'other';
}

// Halal compliance status
export interface HalalComplianceStatus {
  isHalal: boolean;
  lastChecked: number;
  reasons?: string[];
  authority?: string;
  certificationUrl?: string;
}