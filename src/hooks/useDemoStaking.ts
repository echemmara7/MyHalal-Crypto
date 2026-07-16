"use client";

import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { useDemoWalletContext } from '../contexts/DemoWalletContext';
import { useNamedContract } from './useContract';
import { StakingTier, UserStake, StakingStats } from '../types';
import { demoService } from '../services/demoService';

export function useStaking() {
  const { account, chainId, signer, isDemoMode } = useDemoWalletContext();
  
  // Create a walletInfo object for compatibility with the original useStaking hook
  const walletInfo = {
    address: account,
    chainId: chainId,
    isConnected: !!account,
    balance: '0'
  };
  const [userStake, setUserStake] = useState<UserStake | null>(null);
  const [stakingTiers, setStakingTiers] = useState<StakingTier[]>([]);
  const [stats, setStats] = useState<StakingStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Get staking contract
  const stakingContract = useNamedContract(
    'HalalStaking',
    walletInfo.chainId,
    signer
  );

  // Get token contract
  const tokenContract = useNamedContract(
    'MyHalalToken',
    walletInfo.chainId,
    signer
  );

  // Fetch user staking info
  const fetchUserStake = useCallback(async (address?: string) => {
    if (isDemoMode) {
      // Use demo data
      const demoStakingData = demoService.getStakingData();
      const demoUserStakes = demoStakingData.userStakes;
      
      if (demoUserStakes.length > 0) {
        const demoStake = demoUserStakes[0];
        
        const stake: UserStake = {
          amount: demoStake.amount,
          stakingTimestamp: new Date(demoStake.startDate).getTime() / 1000,
          lastRewardClaim: new Date().getTime() / 1000 - 86400, // 1 day ago
          totalRewardsClaimed: '0',
          tier: demoStake.tier,
          isActive: demoStake.isActive,
          pendingRewards: demoStake.rewards,
          timeUntilWithdraw: 0,
          unlockDate: new Date(demoStake.endDate)
        };
        
        setUserStake(stake);
        return stake;
      }
      
      return null;
    } else {
      // Use real data
      if (!stakingContract || !walletInfo.address) {
        return null;
      }

      const targetAddress = address || walletInfo.address;
      setIsLoading(true);
      setError(null);

      try {
        const userStakeInfo = await stakingContract.getUserStakeInfo(targetAddress);
        
        const stake: UserStake = {
          amount: ethers.formatEther(userStakeInfo.amount),
          stakingTimestamp: Number(userStakeInfo.stakingTimestamp),
          lastRewardClaim: Number(userStakeInfo.lastRewardClaim),
          totalRewardsClaimed: ethers.formatEther(userStakeInfo.totalRewardsClaimed),
          tier: Number(userStakeInfo.tier),
          isActive: userStakeInfo.isActive,
          pendingRewards: ethers.formatEther(userStakeInfo.pendingRewards),
          timeUntilWithdraw: Number(userStakeInfo.timeUntilWithdraw),
          unlockDate: new Date(
            (Number(userStakeInfo.stakingTimestamp) + 
             Number(userStakeInfo.timeUntilWithdraw)) * 1000
          ),
        };

        setUserStake(stake);
        return stake;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch staking info';
        setError(new Error(errorMessage));
        return null;
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, walletInfo.address, isDemoMode]);

  // Fetch staking tiers
  const fetchStakingTiers = useCallback(async () => {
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
      
      setStakingTiers(tiers);
      return tiers;
    } else {
      // Use real data
      if (!stakingContract) {
        return [];
      }

      setIsLoading(true);
      setError(null);

      try {
        const tiersInfo = await stakingContract.getAllTiers();
        
        const tiers: StakingTier[] = tiersInfo.tierIds.map((id: any, index: number) => {
          const multiplier = Number(tiersInfo.multipliers[index]) / 10000; // Convert from basis points
          const period = Number(tiersInfo.periods[index]);
          
          // Calculate APY based on multiplier and period
          // This is a simplified calculation
          const dailyRate = (multiplier * 10) / 365; // Assuming 10 tokens per day base rate
          const apy = (dailyRate * 365 * 100).toFixed(2);
          
          return {
            id: Number(id),
            name: tiersInfo.names[index],
            minAmount: ethers.formatEther(tiersInfo.minAmounts[index]),
            multiplier: String(multiplier),
            period: String(period),
            totalStaked: ethers.formatEther(tiersInfo.totalStaked[index]),
            apy,
          };
        });

        setStakingTiers(tiers);
        return tiers;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch staking tiers';
        setError(new Error(errorMessage));
        return [];
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, isDemoMode]);

  // Fetch staking statistics
  const fetchStakingStats = useCallback(async () => {
    if (isDemoMode) {
      // Use demo data
      const demoStakingData = demoService.getStakingData();
      const demoTiers = await fetchStakingTiers();
      
      const stats: StakingStats = {
        totalValueLocked: demoStakingData.totalStaked,
        totalRewardsDistributed: demoStakingData.totalRewards,
        activeStakers: demoStakingData.userStakes.length,
        averageStakingPeriod: 90, // Demo value
        topTier: demoTiers[demoTiers.length - 1] // Highest tier
      };
      
      setStats(stats);
      return stats;
    } else {
      // Use real data
      if (!stakingContract) {
        return null;
      }

      setIsLoading(true);
      setError(null);

      try {
        const [totalSupply, rewardRate] = await Promise.all([
          stakingContract.totalSupply(),
          stakingContract.baseRewardRate(),
        ]);
        
        // This would typically come from a subgraph or API in a real app
        // Here we're making a simplified calculation
        const totalValueLocked = ethers.formatEther(totalSupply);
        
        // For a real app, you'd fetch these from an indexer or subgraph
        const activeStakers = 0;
        const totalRewardsDistributed = '0';
        const averageStakingPeriod = 0;
        
        // Find the top tier (highest multiplier)
        const tiers = await fetchStakingTiers();
        const topTier = tiers.reduce(
          (max, tier) => (parseFloat(tier.multiplier) > parseFloat(max.multiplier) ? tier : max),
          tiers[0]
        );

        const stats: StakingStats = {
          totalValueLocked,
          totalRewardsDistributed,
          activeStakers,
          averageStakingPeriod,
          topTier,
        };

        setStats(stats);
        return stats;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch staking stats';
        setError(new Error(errorMessage));
        return null;
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, fetchStakingTiers, isDemoMode]);

  // Stake tokens
  const stakeTokens = useCallback(async (amount: string) => {
    if (isDemoMode) {
      // Simulate staking in demo mode
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate transaction
        const result = demoService.simulateTransaction('stake', { amount });
        
        // Refresh user stake info
        await fetchUserStake();
        
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to stake tokens';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Use real staking
      if (!stakingContract || !tokenContract || !signer) {
        throw new Error('Contracts not initialized or wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const amountWei = ethers.parseEther(amount);
        
        // First approve the staking contract to spend tokens
        const stakingAddress = await stakingContract.getAddress();
        const approveTx = await tokenContract.approve(stakingAddress, amountWei);
        await approveTx.wait();
        
        // Then stake the tokens
        const stakeTx = await stakingContract.stake(amountWei);
        const receipt = await stakeTx.wait();
        
        // Refresh user stake info
        await fetchUserStake();
        
        return receipt;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to stake tokens';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, tokenContract, signer, fetchUserStake, isDemoMode]);

  // Withdraw staked tokens
  const withdrawTokens = useCallback(async (amount: string) => {
    if (isDemoMode) {
      // Simulate withdrawing in demo mode
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate transaction
        const result = demoService.simulateTransaction('withdraw', { amount });
        
        // Refresh user stake info
        await fetchUserStake();
        
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to withdraw tokens';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Use real withdrawing
      if (!stakingContract || !signer) {
        throw new Error('Staking contract not initialized or wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const amountWei = ethers.parseEther(amount);
        const withdrawTx = await stakingContract.withdraw(amountWei);
        const receipt = await withdrawTx.wait();
        
        // Refresh user stake info
        await fetchUserStake();
        
        return receipt;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to withdraw tokens';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, signer, fetchUserStake, isDemoMode]);

  // Claim rewards
  const claimRewards = useCallback(async () => {
    if (isDemoMode) {
      // Simulate claiming rewards in demo mode
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate transaction
        const result = demoService.simulateTransaction('claim', {});
        
        // Refresh user stake info
        await fetchUserStake();
        
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to claim rewards';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Use real claiming
      if (!stakingContract || !signer) {
        throw new Error('Staking contract not initialized or wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const claimTx = await stakingContract.getReward();
        const receipt = await claimTx.wait();
        
        // Refresh user stake info
        await fetchUserStake();
        
        return receipt;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to claim rewards';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, signer, fetchUserStake, isDemoMode]);

  // Exit staking (withdraw all + claim rewards)
  const exitStaking = useCallback(async () => {
    if (isDemoMode) {
      // Simulate exiting staking in demo mode
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simulate transaction
        const result = demoService.simulateTransaction('exit', {});
        
        // Refresh user stake info
        await fetchUserStake();
        
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to exit staking';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    } else {
      // Use real exiting
      if (!stakingContract || !signer) {
        throw new Error('Staking contract not initialized or wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const exitTx = await stakingContract.exit();
        const receipt = await exitTx.wait();
        
        // Refresh user stake info
        await fetchUserStake();
        
        return receipt;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to exit staking';
        setError(new Error(errorMessage));
        throw new Error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  }, [stakingContract, signer, fetchUserStake, isDemoMode]);

  // Load data when wallet changes
  useEffect(() => {
    if ((walletInfo.isConnected && stakingContract) || isDemoMode) {
      fetchUserStake();
      fetchStakingTiers();
      fetchStakingStats();
    } else {
      setUserStake(null);
    }
  }, [walletInfo.isConnected, walletInfo.address, walletInfo.chainId, stakingContract, fetchUserStake, fetchStakingTiers, fetchStakingStats, isDemoMode]);

  return {
    userStake,
    stakingTiers,
    stats,
    isLoading,
    error,
    fetchUserStake,
    fetchStakingTiers,
    fetchStakingStats,
    stakeTokens,
    withdrawTokens,
    claimRewards,
    exitStaking,
  };
}