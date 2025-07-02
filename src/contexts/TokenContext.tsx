import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Token, TokenBalance } from '../types';
import { useWalletContext } from './WalletContext';
import apiService from '../services/apiService';
import { useTokenBalance } from '../hooks/useTokenBalance';
import { getContractAddress } from '../config/contracts';

interface TokenContextType {
  tokens: Token[];
  halalTokens: Token[];
  userTokens: TokenBalance[];
  myHalalToken: Token | null;
  myHalalBalance: TokenBalance | null;
  isLoading: boolean;
  error: Error | null;
  refreshBalances: () => Promise<void>;
  getTokenByAddress: (address: string) => Token | undefined;
  getTokenBySymbol: (symbol: string) => Token | undefined;
}

const TokenContext = createContext<TokenContextType | undefined>(undefined);

export function TokenProvider({ children }: { children: ReactNode }) {
  const { wallet, isConnected } = useWalletContext();
  const [tokens, setTokens] = useState<Token[]>([]);
  const [halalTokens, setHalalTokens] = useState<Token[]>([]);
  const [userTokens, setUserTokens] = useState<TokenBalance[]>([]);
  const [myHalalToken, setMyHalalToken] = useState<Token | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Use the token balance hook for MyHalal token
  const { balance: myHalalBalance, fetchMyHalalBalance } = useTokenBalance();

  // Fetch tokens list
  useEffect(() => {
    const fetchTokens = async () => {
      setIsLoading(true);
      try {
        // In a real app, you would fetch from an API or token list
        const halalTokensList = await apiService.getHalalTokens();
        setHalalTokens(halalTokensList);
        
        // Combine with other tokens
        setTokens([...halalTokensList]);
        
        // Set MyHalal token
        const myHalalAddress = getContractAddress('MyHalalToken', wallet.chainId);
        if (myHalalAddress) {
          const myHalal = halalTokensList.find(t => t.address.toLowerCase() === myHalalAddress.toLowerCase());
          if (myHalal) {
            setMyHalalToken(myHalal);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch tokens'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchTokens();
  }, [wallet.chainId]);

  // Fetch user token balances when connected
  useEffect(() => {
    if (isConnected && wallet.address) {
      refreshBalances();
    } else {
      setUserTokens([]);
    }
  }, [isConnected, wallet.address]);

  // Refresh user token balances
  const refreshBalances = async () => {
    if (!isConnected || !wallet.address) {
      return;
    }

    setIsLoading(true);
    try {
      // Fetch MyHalal token balance
      const myHalalBalanceData = await fetchMyHalalBalance();
      
      // In a real app, you would fetch balances for all tokens
      // For now, we'll just use the MyHalal token
      const userTokenBalances: TokenBalance[] = [];
      if (myHalalBalanceData) {
        userTokenBalances.push(myHalalBalanceData);
      }
      
      setUserTokens(userTokenBalances);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch token balances'));
    } finally {
      setIsLoading(false);
    }
  };

  // Get token by address
  const getTokenByAddress = (address: string) => {
    return tokens.find(t => t.address.toLowerCase() === address.toLowerCase());
  };

  // Get token by symbol
  const getTokenBySymbol = (symbol: string) => {
    return tokens.find(t => t.symbol.toLowerCase() === symbol.toLowerCase());
  };

  return (
    <TokenContext.Provider
      value={{
        tokens,
        halalTokens,
        userTokens,
        myHalalToken,
        myHalalBalance,
        isLoading,
        error,
        refreshBalances,
        getTokenByAddress,
        getTokenBySymbol,
      }}
    >
      {children}
    </TokenContext.Provider>
  );
}

export function useTokenContext() {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useTokenContext must be used within a TokenProvider');
  }
  return context;
}