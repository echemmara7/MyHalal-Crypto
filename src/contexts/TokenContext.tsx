"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWalletContext } from './WalletContext';
import { useTokenBalance } from '../hooks/useTokenBalance';
import { TokenInfo } from '../types';

interface TokenContextType {
  myHalalToken: TokenInfo;
  refreshBalance: () => Promise<void>;
  isLoading: boolean;
}

const TokenContext = createContext<TokenContextType | undefined>(undefined);

export const TokenProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { account, chainId } = useWalletContext();
  const tokenBalanceHook = useTokenBalance();
  
  const [myHalalToken, setMyHalalToken] = useState<TokenInfo>({
    symbol: 'MHT',
    name: 'MyHalal Token',
    decimals: 18,
    balance: '0',
    allowances: {}
  });
  
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const loadTokenData = async () => {
    if (!account) return;
    
    try {
      setIsLoading(true);
      const tokenInfo = await tokenBalanceHook.getTokenInfo(account);
      setMyHalalToken(tokenInfo);
    } catch (error) {
      console.error("Error loading token data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTokenData();
  }, [account, chainId]);

  const refreshBalance = async (): Promise<void> => {
    await loadTokenData();
  };

  return (
    <TokenContext.Provider
      value={{
        myHalalToken,
        refreshBalance,
        isLoading
      }}
    >
      {children}
    </TokenContext.Provider>
  );
};

export const useTokenContext = (): TokenContextType => {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useTokenContext must be used within a TokenProvider');
  }
  return context;
};