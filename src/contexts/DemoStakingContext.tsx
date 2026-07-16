"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useStaking } from '../hooks/useDemoStaking';
import { useDemoWalletContext } from './DemoWalletContext';
import { StakingTier, UserStake, StakingStats } from '../types';
import { demoService } from '../services/demoService';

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
  const { account, chainId, isDemoMode } = useDemoWalletContext();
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
      
      if (isDemoMode) {
        // Use demo data
        const demoStakingData = demoService.getStakingData();
        
        // Convert demo staking tiers to the format expected by the UI
        const tiers: StakingTier[] = demoStakingData.tiers.map(tier => ({
          id: tier.id,
          name: tier.name,
          minAmount: tier.minAmount,
          multiplier: '1', // Demo value
          period: tier.period,
          totalStaked: tier.totalStaked,
          apy: tier.apr
        }));
        
        // Convert demo user stakes to the format expected by the UI
        const stakes: UserStake[] = demoStakingData.userStakes.map(stake => ({
          amount: stake.amount,
          stakingTimestamp: new Date(stake.startDate).getTime() / 1000,
          lastRewardClaim: new Date().getTime() / 1000 - 86400, // 1 day ago
          totalRewardsClaimed: '0',
          tier: stake.tier,
          isActive: stake.isActive,
          pendingRewards: stake.rewards,
          timeUntilWithdraw: 0,
          unlockDate: new Date(stake.endDate)
        }));
        
        // Set the demo data
        setStakingTiers(tiers);
        setUserStakes(stakes);
        setStakingStats({
          totalValueLocked: demoStakingData.totalStaked,
          totalRewardsDistributed: demoStakingData.totalRewards,
          activeStakers: demoStakingData.userStakes.length,
          averageStakingPeriod: 90, // Demo value
          topTier: tiers[tiers.length - 1] // Highest tier
        });
        
        // Calculate total staked
        const total = parseFloat(demoStakingData.totalStaked);
        setTotalStaked(total);
      } else {
        // Use real data
        await stakingService.fetchStakingTiers();
        const userStake = await stakingService.fetchUserStake(account);
        const stats = await stakingService.fetchStakingStats();
        
        setStakingTiers(stakingService.stakingTiers);
        setUserStakes(userStake ? [userStake] : []);
        if (stats) setStakingStats(stats);
        
        // Calculate total staked
        const total = userStake ? parseFloat(userStake.amount) : 0;
        setTotalStaked(total);
      }
    } catch (error) {
      console.error("Error loading staking data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStakingData();
  }, [account, chainId, isDemoMode]);

  const stakeTokens = async (amount: number, tierId: number): Promise<boolean> => {
    if (!account) return false;
    
    try {
      setIsLoading(true);
      
      if (isDemoMode) {
        // Simulate staking in demo mode
        demoService.simulateTransaction('stake', { amount, tierId });
        await loadStakingData();
        return true;
      } else {
        // Real staking
        await stakingService.stakeTokens(amount.toString());
        await loadStakingData();
        return true;
      }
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
      
      if (isDemoMode) {
        // Simulate unstaking in demo mode
        demoService.simulateTransaction('unstake', { stakeId });
        await loadStakingData();
        return true;
      } else {
        // Real unstaking
        await stakingService.withdrawTokens(stakeId.toString());
        await loadStakingData();
        return true;
      }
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
      
      if (isDemoMode) {
        // Simulate claiming rewards in demo mode
        demoService.simulateTransaction('claim', { stakeId });
        await loadStakingData();
        return true;
      } else {
        // Real claiming
        await stakingService.claimRewards();
        await loadStakingData();
        return true;
      }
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