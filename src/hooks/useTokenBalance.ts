import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { useWallet } from './useWallet';
import { TokenBalance, Token } from '../types';
import { getContractAddress } from '../config/contracts';
import { useContract } from './useContract';
import ERC20ABI from '../abi/ERC20.json';

export function useTokenBalance(token?: Token) {
  const { wallet, provider, signer } = useWallet();
  const [balance, setBalance] = useState<TokenBalance | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Get contract instance for the token
  const tokenContract = useContract(
    token?.address || '',
    ERC20ABI,
    signer || provider
  );

  // Fetch token balance
  const fetchBalance = useCallback(async (address?: string) => {
    if (!token || !tokenContract || !provider) {
      return null;
    }

    const targetAddress = address || wallet.address;
    if (!targetAddress) {
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const rawBalance = await tokenContract.balanceOf(targetAddress);
      const formattedBalance = ethers.formatUnits(rawBalance, token.decimals);
      
      let balanceUsd: string | undefined;
      if (token.price?.usd) {
        const balanceNumber = parseFloat(formattedBalance);
        balanceUsd = (balanceNumber * token.price.usd).toFixed(2);
      }

      const tokenBalance: TokenBalance = {
        token,
        balance: formattedBalance,
        balanceUsd,
      };

      setBalance(tokenBalance);
      return tokenBalance;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch token balance';
      setError(new Error(errorMessage));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [token, tokenContract, provider, wallet.address]);

  // Fetch MyHalal token balance
  const fetchMyHalalBalance = useCallback(async (address?: string) => {
    if (!provider || !wallet.chainId) {
      return null;
    }

    const tokenAddress = getContractAddress('MyHalalToken', wallet.chainId);
    if (!tokenAddress) {
      setError(new Error('MyHalal token address not found for current network'));
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const tokenContract = new ethers.Contract(
        tokenAddress,
        ERC20ABI,
        signer || provider
      );

      const targetAddress = address || wallet.address;
      if (!targetAddress) {
        throw new Error('No address provided');
      }

      const [rawBalance, decimals, name, symbol] = await Promise.all([
        tokenContract.balanceOf(targetAddress),
        tokenContract.decimals(),
        tokenContract.name(),
        tokenContract.symbol(),
      ]);

      const formattedBalance = ethers.formatUnits(rawBalance, decimals);

      const myHalalToken: Token = {
        address: tokenAddress,
        name,
        symbol,
        decimals,
        isHalal: true,
        chainId: wallet.chainId,
      };

      const tokenBalance: TokenBalance = {
        token: myHalalToken,
        balance: formattedBalance,
      };

      setBalance(tokenBalance);
      return tokenBalance;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch MyHalal token balance';
      setError(new Error(errorMessage));
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [provider, signer, wallet.address, wallet.chainId]);

  // Refresh balance when wallet or token changes
  useEffect(() => {
    if (wallet.status === 'connected') {
      if (token) {
        fetchBalance();
      } else {
        fetchMyHalalBalance();
      }
    } else {
      setBalance(null);
    }
  }, [wallet.status, wallet.address, wallet.chainId, token, fetchBalance, fetchMyHalalBalance]);

  return {
    balance,
    isLoading,
    error,
    fetchBalance,
    fetchMyHalalBalance,
  };
}