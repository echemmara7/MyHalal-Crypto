// Token information
export interface TokenInfo {
  symbol: string;
  name: string;
  decimals: number;
  balance: string;
  allowances: Record<string, string>;
  address?: string;
  price?: number;
  priceChange24h?: number;
  marketCap?: number;
  isHalal?: boolean;
  logo?: string;
}

// Token transaction
export interface TokenTransaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  type: 'transfer' | 'approval' | 'swap' | 'stake' | 'unstake' | 'claim';
}

// Token price data
export interface TokenPriceData {
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  allTimeHigh: number;
  allTimeLow: number;
}

// Token compliance status
export interface TokenComplianceStatus {
  isHalal: boolean;
  complianceScore: number; // 0-100
  lastVerified: number; // timestamp
  verifiedBy: string;
  notes?: string;
}