import { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import { useNamedContract } from './useContract';
import { TokenInfo } from '../types';
import { useDemoWalletContext } from '../contexts/DemoWalletContext';
import { demoService } from '../services/demoService';

export function useTokenBalance() {
  const { account, provider, isDemoMode, chainId } = useDemoWalletContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  // Use the useNamedContract hook instead of useContract for contract name
  const myHalalTokenContract = useNamedContract(
    'MyHalalToken',
    isDemoMode
      ? 1
      : [1, 8453, 84531, 11155111].includes(chainId ?? 0)
      ? (chainId as 1 | 8453 | 84531 | 11155111)
      : 1, // Use chainId 1 (Ethereum) as fallback
    provider
  );

  const getTokenInfo = useCallback(async (address: string): Promise<TokenInfo> => {
    setIsLoading(true);
    setError(null);
    
    try {
      // If in demo mode, return mock data
      if (isDemoMode) {
        const demoTokens = demoService.getTokens();
        const mhtToken = demoTokens.find(t => t.symbol === 'MHT');
        
        return {
          symbol: 'MHT',
          name: 'MyHalal Token',
          decimals: 18,
          balance: mhtToken ? mhtToken.balance : '1000.00',
          allowances: {}
        };
      }
      
      // Otherwise, fetch real data
      let balance = '0';
      let symbol = 'MHT';
      let name = 'MyHalal Token';
      let decimals = 18;
      
      if (myHalalTokenContract && provider) {
        try {
          const tokenBalance = await myHalalTokenContract.balanceOf(address);
          balance = ethers.formatEther(tokenBalance);
          symbol = await myHalalTokenContract.symbol();
          name = await myHalalTokenContract.name();
          decimals = await myHalalTokenContract.decimals();
        } catch (err) {
          console.error('Error fetching token details:', err);
        }
      }
      
      return {
        symbol,
        name,
        decimals,
        balance,
        allowances: {}
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch token info';
      setError(new Error(errorMessage));
      
      // Return default token info on error
      return {
        symbol: 'MHT',
        name: 'MyHalal Token',
        decimals: 18,
        balance: '0',
        allowances: {}
      };
    } finally {
      setIsLoading(false);
    }
  }, [myHalalTokenContract, provider, isDemoMode]);

  return {
    getTokenInfo,
    isLoading,
    error
  };
}
