import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useStaking } from '../hooks/useStaking';
import { useWalletContext } from './WalletContext';
import { StakingTier, UserStake, StakingStats } from '../types';

interface StakingContextType {
  userStake: UserStake | null;
  stakingTiers: StakingTier[];
  stats: StakingStats | null;
  isLoading: boolean;
  error: Error | null;
  stakeTokens: (amount: string) => Promise<any>;
  withdrawTokens: (amount: string) => Promise<any>;
  claimRewards: () => Promise<any>;
  exitStaking: () => Promise<any>;
  refreshStakingInfo: () => Promise<void>;
}

const StakingContext = createContext<StakingContextType | undefined>(undefined);

export function StakingProvider({ children }: { children: ReactNode }) {
  const { isConnected } = useWalletContext();
  const {
    userStake,
    stakingTiers,
    stats,
    isLoading,
    error,
    stakeTokens,
    withdrawTokens,
    claimRewards,
    exitStaking,
    fetchUserStake,
    fetchStakingTiers,
    fetchStakingStats,
  } = useStaking();

  // Refresh all staking information
  const refreshStakingInfo = async () => {
    if (!isConnected) return;
    
    await Promise.all([
      fetchUserStake(),
      fetchStakingTiers(),
      fetchStakingStats(),
    ]);
  };

  // Refresh staking info when connection status changes
  useEffect(() => {
    if (isConnected) {
      refreshStakingInfo();
    }
  }, [isConnected]);

  return (
    <StakingContext.Provider
      value={{
        userStake,
        stakingTiers,
        stats,
        isLoading,
        error,
        stakeTokens,
        withdrawTokens,
        claimRewards,
        exitStaking,
        refreshStakingInfo,
      }}
    >
      {children}
    </StakingContext.Provider>
  );
}

export function useStakingContext() {
  const context = useContext(StakingContext);
  if (context === undefined) {
    throw new Error('useStakingContext must be used within a StakingProvider');
  }
  return context;
}