// Staking tier information
export interface StakingTier {
  id: number;
  name: string;
  minAmount: string;
  multiplier: string;
  period: string; // in seconds
  totalStaked: string;
  apy: string;
  icon?: string;
}

// User staking position
export interface UserStake {
  amount: string;
  stakingTimestamp: number;
  lastRewardClaim: number;
  totalRewardsClaimed: string;
  tier: number;
  isActive: boolean;
  pendingRewards: string;
  timeUntilWithdraw: number; // in seconds
  unlockDate?: Date;
}

// Staking pool information
export interface StakingPool {
  id: string;
  name: string;
  token: string;
  tokenSymbol: string;
  tokenAddress: string;
  totalStaked: string;
  apy: string;
  lockPeriod: number; // in seconds
  isActive: boolean;
  startDate: number;
  endDate?: number;
}

// Staking action types
export enum StakingActionType {
  STAKE = 'stake',
  UNSTAKE = 'unstake',
  CLAIM = 'claim',
  COMPOUND = 'compound',
}

// Staking action
export interface StakingAction {
  type: StakingActionType;
  amount: string;
  timestamp: number;
  transactionHash: string;
  tier?: number;
  rewards?: string;
}

// Staking statistics
export interface StakingStats {
  totalValueLocked: string;
  totalRewardsDistributed: string;
  activeStakers: number;
  averageStakingPeriod: number; // in days
  topTier: StakingTier;
}