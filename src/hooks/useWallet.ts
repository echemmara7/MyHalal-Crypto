import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { WalletInfo, WalletStatus, WalletProvider } from '../types';
import { SupportedChainId, SUPPORTED_NETWORKS, DEFAULT_CHAIN_ID } from '../config/networks';

export function useWallet() {
  const [wallet, setWallet] = useState<WalletInfo>({
    address: '',
    chainId: DEFAULT_CHAIN_ID,
    provider: WalletProvider.METAMASK,
    status: WalletStatus.DISCONNECTED,
  });
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [error, setError] = useState<Error | null>(null);

  // Initialize wallet connection
  const initialize = useCallback(async () => {
    if (!window.ethereum) {
      setError(new Error('No Ethereum provider found. Please install MetaMask or another wallet.'));
      return false;
    }

    try {
      const ethersProvider = new ethers.BrowserProvider(window.ethereum);
      setProvider(ethersProvider);

      // Check if already connected
      const accounts = await ethersProvider.listAccounts();
      if (accounts.length > 0) {
        const network = await ethersProvider.getNetwork();
        const chainId = Number(network.chainId) as SupportedChainId;
        const ethersSigner = await ethersProvider.getSigner();
        
        setWallet({
          address: accounts[0].address,
          chainId,
          provider: detectWalletProvider(),
          status: WalletStatus.CONNECTED,
        });
        setSigner(ethersSigner);
        return true;
      }
      
      return false;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to initialize wallet'));
      return false;
    }
  }, []);

  // Connect wallet
  const connect = useCallback(async () => {
    if (!provider) {
      await initialize();
      if (!provider) return false;
    }

    try {
      setWallet(prev => ({ ...prev, status: WalletStatus.CONNECTING }));
      
      // Request accounts
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      const accounts = await provider.listAccounts();
      if (accounts.length === 0) {
        throw new Error('No accounts found after connection');
      }
      
      const network = await provider.getNetwork();
      const chainId = Number(network.chainId) as SupportedChainId;
      const ethersSigner = await provider.getSigner();
      
      setWallet({
        address: accounts[0].address,
        chainId,
        provider: detectWalletProvider(),
        status: WalletStatus.CONNECTED,
      });
      setSigner(ethersSigner);
      setError(null);
      
      return true;
    } catch (err) {
      setWallet(prev => ({ ...prev, status: WalletStatus.ERROR }));
      setError(err instanceof Error ? err : new Error('Failed to connect wallet'));
      return false;
    }
  }, [provider, initialize]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    setWallet({
      address: '',
      chainId: DEFAULT_CHAIN_ID,
      provider: WalletProvider.METAMASK,
      status: WalletStatus.DISCONNECTED,
    });
    setSigner(null);
    setError(null);
  }, []);

  // Switch network
  const switchNetwork = useCallback(async (chainId: SupportedChainId) => {
    if (!window.ethereum) {
      setError(new Error('No Ethereum provider found'));
      return false;
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
      return true;
    } catch (err: any) {
      // If the chain hasn't been added to the user's wallet
      if (err.code === 4902 && SUPPORTED_NETWORKS[chainId]) {
        try {
          const network = SUPPORTED_NETWORKS[chainId];
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: `0x${chainId.toString(16)}`,
                chainName: network.name,
                nativeCurrency: network.nativeCurrency,
                rpcUrls: [network.rpcUrl],
                blockExplorerUrls: [network.blockExplorer],
              },
            ],
          });
          return true;
        } catch (addError) {
          setError(addError instanceof Error ? addError : new Error('Failed to add network'));
          return false;
        }
      }
      setError(err instanceof Error ? err : new Error('Failed to switch network'));
      return false;
    }
  }, []);

  // Detect wallet provider
  const detectWalletProvider = useCallback((): WalletProvider => {
    if (!window.ethereum) return WalletProvider.OTHER;
    
    if (window.ethereum.isMetaMask) return WalletProvider.METAMASK;
    if (window.ethereum.isCoinbaseWallet) return WalletProvider.COINBASE;
    if (window.ethereum.isWalletConnect) return WalletProvider.WALLET_CONNECT;
    
    return WalletProvider.INJECTED;
  }, []);

  // Check if the current network is supported
  const isSupportedNetwork = useCallback((chainId: number): boolean => {
    return Object.keys(SUPPORTED_NETWORKS).includes(chainId.toString());
  }, []);

  // Set up event listeners
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (wallet.status === WalletStatus.CONNECTED) {
        setWallet(prev => ({ ...prev, address: accounts[0] }));
      }
    };

    const handleChainChanged = (chainIdHex: string) => {
      const chainId = parseInt(chainIdHex, 16) as SupportedChainId;
      setWallet(prev => ({ ...prev, chainId }));
      
      // Refresh provider and signer
      if (provider) {
        const refreshProvider = async () => {
          const ethersSigner = await provider.getSigner();
          setSigner(ethersSigner);
        };
        refreshProvider();
      }
    };

    const handleDisconnect = () => {
      disconnect();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);
    window.ethereum.on('disconnect', handleDisconnect);

    // Auto-initialize on mount
    initialize();

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
      window.ethereum.removeListener('disconnect', handleDisconnect);
    };
  }, [disconnect, initialize, provider, wallet.status]);

  return {
    wallet,
    provider,
    signer,
    error,
    connect,
    disconnect,
    switchNetwork,
    isSupportedNetwork,
    initialize,
  };
}