import { SupportedChainId } from '../config/networks';

// Blockchain transaction status
export enum TransactionStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  FAILED = 'failed',
}

// Transaction receipt
export interface TransactionReceipt {
  hash: string;
  blockNumber: number;
  blockHash: string;
  from: string;
  to: string;
  status: boolean;
  gasUsed: string;
}

// Transaction with metadata
export interface Transaction {
  id: string;
  hash: string;
  type: 'transfer' | 'swap' | 'stake' | 'unstake' | 'claim' | 'bridge' | 'mint' | 'burn' | 'approve' | 'other';
  status: TransactionStatus;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  chainId: SupportedChainId;
  receipt?: TransactionReceipt;
  metadata?: Record<string, any>;
}

// Wallet connection status
export enum WalletStatus {
  DISCONNECTED = 'disconnected',
  CONNECTING = 'connecting',
  CONNECTED = 'connected',
  ERROR = 'error',
}

// Wallet provider type
export enum WalletProvider {
  METAMASK = 'metamask',
  WALLET_CONNECT = 'walletconnect',
  COINBASE = 'coinbase',
  INJECTED = 'injected',
  OTHER = 'other',
}

// Wallet information
export interface WalletInfo {
  address: string;
  chainId: SupportedChainId;
  provider: WalletProvider;
  status: WalletStatus;
  ens?: string;
  balance?: string;
}

// Block information
export interface Block {
  number: number;
  hash: string;
  timestamp: number;
}

// Gas price information
export interface GasPrice {
  slow: string;
  standard: string;
  fast: string;
  instant: string;
  baseFee: string;
  lastBlock: number;
}