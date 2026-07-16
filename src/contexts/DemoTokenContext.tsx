l"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWalletContext as useDemoWalletContext } from './DemoWalletContext';
import { useTokenBalance } from '../hooks/useDemoTokenBalance';
import { TokenInfo } from '../types';
import { demoService } from '../services/demoService';

interface TokenContextType {
  myHalalToken: TokenInfo;
  refreshBalance: () => Promise<void>;
  isLoading: boolean;
}

const TokenContext = createContext<TokenContextType | undefined>(undefined);

export const TokenProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { account, chainId, isDemoMode } = useDemoWalletContext();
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
      
      if (isDemoMode) {
        // Use demo data
        const demoTokens = demoService.getTokens();
        const mhtToken = demoTokens.find(t => t.symbol === 'MHT');
        
        if (mhtToken) {
          setMyHalalToken({
            symbol: 'MHT',
            name: 'MyHalal Token',
            decimals: 18,
            balance: mhtToken.balance,
            allowances: {}
          });
        }
      } else {
        // Use real data
        const tokenInfo = await tokenBalanceHook.getTokenInfo(account);
        setMyHalalToken(tokenInfo);
      }
    } catch (error) {
      console.error("Error loading token data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTokenData();
  }, [account, chainId, isDemoMode]);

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