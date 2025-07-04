"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useStaking } from '../hooks/useStaking';
import { useWalletContext } from './WalletContext';
import { StakingTier, UserStake, StakingStats } from '../types';

interface StakingContextType {
  stakingTiers: StakingTier[];
  userStakes: UserStake[];
  stakingStats: StakingStats;
  totalStaked: number;
  isLoading: boolean;
  stakeTokens: (amount: number, tierId: number) => Promise<boolean>;
  unstakeTokens: (stakeId: number) => Promise<boolean>;
  claimRewards: (stakeId: number) => Promise<boolean>;
  refreshStakingData: () => Promise<void>;
}

const StakingContext = createContext<StakingContextType | undefined>(undefined);

export const StakingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { account, chainId } = useWalletContext();
  const stakingService = useStaking();
  
  const [stakingTiers, setStakingTiers] = useState<StakingTier[]>([]);
  const [userStakes, setUserStakes] = useState<UserStake[]>([]);
  const [stakingStats, setStakingStats] = useState<StakingStats>({
    totalValueLocked: '0',
    totalRewardsDistributed: '0',
    activeStakers: 0,
    averageStakingPeriod: 0,
    topTier: {
      id: 0,
      name: 'Bronze',
      minAmount: '0',
      multiplier: '1',
      period: '0',
      totalStaked: '0',
      apy: '0'
    }
  });
  const [totalStaked, setTotalStaked] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadStakingData = async () => {
    if (!account) {
      setUserStakes([]);
      setTotalStaked(0);
      return;
    }
    
    try {
      setIsLoading(true);
      await stakingService.fetchStakingTiers();
      const userStake = await stakingService.fetchUserStake(account);
      const stats = await stakingService.fetchStakingStats();
      
      setStakingTiers(stakingService.stakingTiers);
      setUserStakes(userStake ? [userStake] : []);
      if (stats) setStakingStats(stats);
      
      // Calculate total staked
      const total = userStake ? parseFloat(userStake.amount) : 0;
      setTotalStaked(total);
    } catch (error) {
      console.error("Error loading staking data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStakingData();
  }, [account, chainId]);

  const stakeTokens = async (amount: number, tierId: number): Promise<boolean> => {
    if (!account) return false;
    
    try {
      setIsLoading(true);
      await stakingService.stakeTokens(amount.toString());
      await loadStakingData();
      return true;
    } catch (error) {
      console.error("Error staking tokens:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const unstakeTokens = async (stakeId: number): Promise<boolean> => {
    if (!account) return false;
    
    try {
      setIsLoading(true);
      await stakingService.withdrawTokens(stakeId.toString());
      await loadStakingData();
      return true;
    } catch (error) {
      console.error("Error unstaking tokens:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const claimRewards = async (stakeId: number): Promise<boolean> => {
    if (!account) return false;
    
    try {
      setIsLoading(true);
      await stakingService.claimRewards();
      await loadStakingData();
      return true;
    } catch (error) {
      console.error("Error claiming rewards:", error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshStakingData = async (): Promise<void> => {
    await loadStakingData();
  };

  return (
    <StakingContext.Provider
      value={{
        stakingTiers,
        userStakes,
        stakingStats,
        totalStaked,
        isLoading,
        stakeTokens,
        unstakeTokens,
        claimRewards,
        refreshStakingData
      }}
    >
      {children}
    </StakingContext.Provider>
  );
};

export const useStakingContext = (): StakingContextType => {
  const context = useContext(StakingContext);
  if (context === undefined) {
    throw new Error('useStakingContext must be used within a StakingProvider');
  }
  return context;
};