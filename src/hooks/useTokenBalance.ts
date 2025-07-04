import { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import { useContract } from './useContract';
import { TokenInfo } from '../types';
import { useWalletContext } from '../contexts/WalletContext';

export function useTokenBalance() {
  const { account, provider } = useWalletContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  const myHalalTokenContract = useContract('MyHalalToken');

  const getTokenInfo = useCallback(async (address: string): Promise<TokenInfo> => {
    setIsLoading(true);
    setError(null);
    
    try {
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
  }, [myHalalTokenContract, provider]);

  return {
    getTokenInfo,
    isLoading,
    error
  };
}