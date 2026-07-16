"use client";

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { WalletInfo } from '../types';

export const useWallet = () => {
  const [walletInfo, setWalletInfo] = useState<WalletInfo>({
    isConnected: false,
    address: null,
    chainId: null,
    balance: '0',
  });
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);

  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const ethProvider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await ethProvider.listAccounts();
          
          if (accounts.length > 0) {
            const ethSigner = await ethProvider.getSigner();
            const network = await ethProvider.getNetwork();
            const ethBalance = await ethProvider.getBalance(accounts[0].address);
            
            setWalletInfo({
              isConnected: true,
              address: accounts[0].address,
              chainId: Number(network.chainId),
              balance: ethers.formatEther(ethBalance),
            });
            
            setProvider(ethProvider);
            setSigner(ethSigner);
          }
        } catch (error) {
          console.error("Error checking wallet connection:", error);
        }
      }
    };
    
    checkConnection();
  }, []);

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
      
      setWalletInfo({
        isConnected: true,
        address: accounts[0],
        chainId: Number(network.chainId),
        balance: ethers.formatEther(ethBalance),
      });
      
      setProvider(ethProvider);
      setSigner(ethSigner);
      
      return true;
    } catch (error) {
      console.error("Error connecting wallet:", error);
      return false;
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = (): void => {
    setWalletInfo({
      isConnected: false,
      address: null,
      chainId: null,
      balance: '0',
    });
    setProvider(null);
    setSigner(null);
  };

  const switchNetwork = async (chainId: number): Promise<boolean> => {
    if (!window.ethereum) return false;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
      return true;
    } catch (error) {
      console.error("Error switching network:", error);
      return false;
    }
  };

  return {
    walletInfo,
    provider,
    signer,
    isConnecting,
    connectWallet,
    disconnectWallet,
    switchNetwork,
  };
};