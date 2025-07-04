"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ethers } from 'ethers';
import { WalletInfo, ChainConfig } from '../types';
import { supportedChains } from '../config/networks';
import { useDemoContext } from './DemoContext';
import { demoService } from '../services/demoService';

// Extend the WalletContextType to include demo-specific properties
interface DemoWalletContextType {
  account: string | null;
  chainId: number | null;
  balance: string;
  isConnecting: boolean;
  isConnected: boolean;
  isDemoMode: boolean;
  connectWallet: () => Promise<boolean>;
  connectDemoWallet: (username?: string, password?: string) => Promise<boolean>;
  connectGuestWallet: () => Promise<boolean>;
  disconnectWallet: () => void;
  switchNetwork: (chainId: number) => Promise<boolean>;
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
}

const DemoWalletContext = createContext<DemoWalletContextType | undefined>(undefined);

export const DemoWalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [balance, setBalance] = useState<string>('0');
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  
  // Get demo context
  const { isDemoMode, demoModeType, activateDemo, deactivateDemo } = useDemoContext();

  // Check if wallet is already connected
  useEffect(() => {
    const checkConnection = async () => {
      // Check for demo mode in localStorage
      const savedDemoMode = localStorage.getItem('myhalal_demo_mode');
      const savedDemoType = localStorage.getItem('myhalal_demo_type');
      
      if (savedDemoMode === 'true') {
        // Restore demo session
        const demoUser = demoService.getUserData();
        setAccount(demoUser.address);
        setChainId(demoUser.chainId);
        setBalance(demoUser.balance);
        setIsConnected(true);
        return;
      }
      
      // Check for real wallet connection
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const ethProvider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await ethProvider.listAccounts();
          
          if (accounts.length > 0) {
            const ethSigner = await ethProvider.getSigner();
            const network = await ethProvider.getNetwork();
            const ethBalance = await ethProvider.getBalance(accounts[0].address);
            
            setAccount(accounts[0].address);
            setChainId(Number(network.chainId));
            setBalance(ethers.formatEther(ethBalance));
            setProvider(ethProvider);
            setSigner(ethSigner);
            setIsConnected(true);
          }
        } catch (error) {
          console.error("Error checking wallet connection:", error);
        }
      }
    };
    
    checkConnection();
  }, []);

  // Listen for account changes (only for real wallet)
  useEffect(() => {
    if (!isDemoMode && typeof window !== 'undefined' && window.ethereum) {
      const handleAccountsChanged = async (accounts: string[]) => {
        if (accounts.length === 0) {
          // User disconnected
          setAccount(null);
          setBalance('0');
          setIsConnected(false);
          setSigner(null);
        } else if (accounts[0] !== account) {
          // Account changed
          setAccount(accounts[0]);
          if (provider) {
            const ethBalance = await provider.getBalance(accounts[0]);
            setBalance(ethers.formatEther(ethBalance));
            const ethSigner = await provider.getSigner();
            setSigner(ethSigner);
          }
        }
      };

      const handleChainChanged = async (chainIdHex: string) => {
        const newChainId = parseInt(chainIdHex, 16);
        setChainId(newChainId);
        
        // Refresh provider and signer on chain change
        if (window.ethereum && account) {
          const ethProvider = new ethers.BrowserProvider(window.ethereum);
          setProvider(ethProvider);
          
          const ethSigner = await ethProvider.getSigner();
          setSigner(ethSigner);
          
          const ethBalance = await ethProvider.getBalance(account);
          setBalance(ethers.formatEther(ethBalance));
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, [account, provider, isDemoMode]);

  // Connect real wallet
  const connectWallet = async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !window.ethereum) {
      alert('Please install MetaMask or another Ethereum wallet provider');
      return false;
    }

    try {
      setIsConnecting(true);
      
      const ethProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (accounts.length === 0) {
        return false;
      }
      
      const ethSigner = await ethProvider.getSigner();
      const network = await ethProvider.getNetwork();
      const ethBalance = await ethProvider.getBalance(accounts[0]);
      
      setAccount(accounts[0]);
      setChainId(Number(network.chainId));
      setBalance(ethers.formatEther(ethBalance));
      setProvider(ethProvider);
      setSigner(ethSigner);
      setIsConnected(true);
      
      // Deactivate demo mode if active
      if (isDemoMode) {
        deactivateDemo();
      }
      
      return true;
    } catch (error) {
      console.error("Error connecting wallet:", error);
      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  // Connect demo wallet with credentials
  const connectDemoWallet = async (username?: string, password?: string): Promise<boolean> => {
    try {
      setIsConnecting(true);
      
      // Activate demo mode with credentials
      const success = activateDemo('credentials', username, password);
      
      if (!success) {
        return false;
      }
      
      // Set demo wallet data
      const demoUser = demoService.getUserData();
      setAccount(demoUser.address);
      setChainId(demoUser.chainId);
      setBalance(demoUser.balance);
      setProvider(null);
      setSigner(null);
      setIsConnected(true);
      
      return true;
    } catch (error) {
      console.error("Error connecting demo wallet:", error);
      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  // Connect as guest
  const connectGuestWallet = async (): Promise<boolean> => {
    try {
      setIsConnecting(true);
      
      // Activate demo mode as guest
      activateDemo('guest');
      
      // Set demo wallet data
      const demoUser = demoService.getUserData();
      setAccount(demoUser.address);
      setChainId(demoUser.chainId);
      setBalance(demoUser.balance);
      setProvider(null);
      setSigner(null);
      setIsConnected(true);
      
      return true;
    } catch (error) {
      console.error("Error connecting guest wallet:", error);
      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = (): void => {
    setAccount(null);
    setChainId(null);
    setBalance('0');
    setProvider(null);
    setSigner(null);
    setIsConnected(false);
    
    // Deactivate demo mode if active
    if (isDemoMode) {
      deactivateDemo();
    }
  };

  // Switch network (only works for real wallet)
  const switchNetwork = async (targetChainId: number): Promise<boolean> => {
    if (isDemoMode) {
      // In demo mode, just update the chainId
      setChainId(targetChainId);
      return true;
    }
    
    if (!window.ethereum) return false;
    
    const chain = supportedChains.find(c => c.chainId === targetChainId);
    if (!chain) return false;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${targetChainId.toString(16)}` }],
      });
      return true;
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: `0x${targetChainId.toString(16)}`,
                chainName: chain.name,
                nativeCurrency: {
                  name: chain.nativeCurrency.name,
                  symbol: chain.nativeCurrency.symbol,
                  decimals: chain.nativeCurrency.decimals,
                },
                rpcUrls: chain.rpcUrls,
                blockExplorerUrls: chain.blockExplorerUrls,
              },
            ],
          });
          return true;
        } catch (addError) {
          console.error("Error adding chain:", addError);
          return false;
        }
      }
      console.error("Error switching chain:", switchError);
      return false;
    }
  };

  return (
    <DemoWalletContext.Provider
      value={{
        account,
        chainId,
        balance,
        isConnecting,
        isConnected,
        isDemoMode,
        connectWallet,
        connectDemoWallet,
        connectGuestWallet,
        disconnectWallet,
        switchNetwork,
        provider,
        signer
      }}
    >
      {children}
    </DemoWalletContext.Provider>
  );
};

export const useDemoWalletContext = (): DemoWalletContextType => {
  const context = useContext(DemoWalletContext);
  if (context === undefined) {
    throw new Error('useDemoWalletContext must be used within a DemoWalletProvider');
  }
  return context;
};