import { TokenBalance } from './token';
import { UserStake } from './staking';
import { WalletInfo } from './blockchain';
import { NFTCollection } from './nft';

// User profile
export interface UserProfile {
  id: string;
  username?: string;
  email?: string;
  avatar?: string;
  createdAt: number;
  updatedAt: number;
  wallets: WalletInfo[];
  preferences: UserPreferences;
  isVerified: boolean;
}

// User preferences
export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  currency: 'USD' | 'EUR' | 'GBP' | 'AED' | 'MYR';
  notifications: {
    email: boolean;
    push: boolean;
    transactions: boolean;
    marketing: boolean;
    stakingRewards: boolean;
    priceAlerts: boolean;
  };
  displayMode: 'simple' | 'advanced';
  defaultWallet?: string;
}

// User portfolio
export interface UserPortfolio {
  totalValueUsd: string;
  tokens: TokenBalance[];
  stakes: UserStake[];
  nfts: NFTCollection[];
  history: {
    daily: PortfolioSnapshot[];
    weekly: PortfolioSnapshot[];
    monthly: PortfolioSnapshot[];
    yearly: PortfolioSnapshot[];
  };
}

// Portfolio snapshot
export interface PortfolioSnapshot {
  timestamp: number;
  totalValueUsd: string;
  tokenDistribution: {
    symbol: string;
    percentage: number;
  }[];
}

// User activity
export interface UserActivity {
  id: string;
  type: 'transaction' | 'login' | 'stake' | 'unstake' | 'claim' | 'swap' | 'nft' | 'governance';
  description: string;
  timestamp: number;
  data?: any;
}

// User notification
export interface UserNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: number;
  read: boolean;
  link?: string;
  data?: any;
}