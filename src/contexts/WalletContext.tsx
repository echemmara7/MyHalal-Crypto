import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWallet } from '../hooks/useWallet';
import { WalletInfo, WalletStatus, Transaction } from '../types';
import { SupportedChainId } from '../config/networks';

interface WalletContextType {
  wallet: WalletInfo;
  isConnecting: boolean;
  isConnected: boolean;
  error: Error | null;
  transactions: Transaction[];
  connect: () => Promise<boolean>;
  disconnect: () => void;
  switchNetwork: (chainId: SupportedChainId) => Promise<boolean>;
  addTransaction: (transaction: Transaction) => void;
  clearTransactions: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const {
    wallet,
    error,
    connect: connectWallet,
    disconnect: disconnectWallet,
    switchNetwork,
  } = useWallet();

  const [isConnecting, setIsConnecting] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Check if wallet is connected
  const isConnected = wallet.status === WalletStatus.CONNECTED;

  // Connect wallet
  const connect = async () => {
    setIsConnecting(true);
    try {
      const success = await connectWallet();
      return success;
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnect = () => {
    disconnectWallet();
    clearTransactions();
  };

  // Add transaction to history
  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  // Clear transaction history
  const clearTransactions = () => {
    setTransactions([]);
  };

  // Load transactions from local storage
  useEffect(() => {
    if (wallet.address) {
      const savedTransactions = localStorage.getItem(`transactions_${wallet.address}`);
      if (savedTransactions) {
        try {
          setTransactions(JSON.parse(savedTransactions));
        } catch (e) {
          console.error('Failed to parse saved transactions', e);
        }
      }
    }
  }, [wallet.address]);

  // Save transactions to local storage
  useEffect(() => {
    if (wallet.address && transactions.length > 0) {
      localStorage.setItem(
        `transactions_${wallet.address}`,
        JSON.stringify(transactions.slice(0, 50)) // Store only last 50 transactions
      );
    }
  }, [wallet.address, transactions]);

  return (
    <WalletContext.Provider
      value={{
        wallet,
        isConnecting,
        isConnected,
        error,
        transactions,
        connect,
        disconnect,
        switchNetwork,
        addTransaction,
        clearTransactions,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWalletContext() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWalletContext must be used within a WalletProvider');
  }
  return context;
}