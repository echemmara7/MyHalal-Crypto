import { ethers } from 'ethers';

// ABI imports
import MyHalalTokenABI from '../contracts/MyHalalToken.json';
import HalalComplianceABI from '../contracts/HalalCompliance.json';
import HalalStakingABI from '../contracts/HalalStaking.json';
import CoinbaseConnectorABI from '../contracts/CoinbaseConnector.json';

// Contract addresses - these would be updated after deployment
const CONTRACT_ADDRESSES = {
  MyHalalToken: process.env.REACT_APP_TOKEN_ADDRESS || '',
  HalalCompliance: process.env.REACT_APP_COMPLIANCE_ADDRESS || '',
  HalalStaking: process.env.REACT_APP_STAKING_ADDRESS || '',
  CoinbaseConnector: process.env.REACT_APP_CONNECTOR_ADDRESS || ''
};

// Supported networks
const SUPPORTED_NETWORKS = {
  // Ethereum Mainnet
  1: {
    name: 'Ethereum Mainnet',
    rpcUrl: 'https://mainnet.infura.io/v3/your-infura-key',
    blockExplorer: 'https://etherscan.io'
  },
  // Base Mainnet
  8453: {
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org'
  },
  // Base Goerli Testnet
  84531: {
    name: 'Base Goerli',
    rpcUrl: 'https://goerli.base.org',
    blockExplorer: 'https://goerli.basescan.org'
  },
  // Sepolia Testnet
  11155111: {
    name: 'Sepolia',
    rpcUrl: 'https://sepolia.infura.io/v3/your-infura-key',
    blockExplorer: 'https://sepolia.etherscan.io'
  }
};

class Web3Service {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contracts = {};
    this.isConnected = false;
    this.chainId = null;
    this.account = null;
  }

  /**
   * Initialize the Web3 service
   */
  async init() {
    if (window.ethereum) {
      try {
        // Request account access
        this.provider = new ethers.BrowserProvider(window.ethereum);
        this.chainId = (await this.provider.getNetwork()).chainId;
        
        // Check if we're on a supported network
        if (!this.isSupportedNetwork(this.chainId)) {
          console.warn('Unsupported network. Please switch to a supported network.');
        }
        
        // Initialize contracts if we have addresses
        this.initContracts();
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length === 0) {
            this.disconnect();
          } else {
            this.account = accounts[0];
          }
        });
        
        // Listen for chain changes
        window.ethereum.on('chainChanged', (chainId) => {
          window.location.reload();
        });
        
        return true;
      } catch (error) {
        console.error('Error initializing Web3:', error);
        return false;
      }
    } else {
      console.warn('Please install MetaMask or another Web3 wallet');
      return false;
    }
  }

  /**
   * Connect to the wallet
   */
  async connect() {
    if (!this.provider) {
      await this.init();
    }
    
    try {
      const accounts = await this.provider.send('eth_requestAccounts', []);
      if (accounts.length > 0) {
        this.account = accounts[0];
        this.signer = await this.provider.getSigner();
        this.isConnected = true;
        
        // Re-initialize contracts with signer
        this.initContracts();
        
        return this.account;
      }
    } catch (error) {
      console.error('Error connecting to wallet:', error);
      throw error;
    }
  }

  /**
   * Disconnect from the wallet
   */
  disconnect() {
    this.account = null;
    this.signer = null;
    this.isConnected = false;
  }

  /**
   * Initialize contract instances
   */
  initContracts() {
    if (!this.provider) return;
    
    const connection = this.signer || this.provider;
    
    // Initialize token contract
    if (CONTRACT_ADDRESSES.MyHalalToken) {
      this.contracts.token = new ethers.Contract(
        CONTRACT_ADDRESSES.MyHalalToken,
        MyHalalTokenABI.abi,
        connection
      );
    }
    
    // Initialize compliance contract
    if (CONTRACT_ADDRESSES.HalalCompliance) {
      this.contracts.compliance = new ethers.Contract(
        CONTRACT_ADDRESSES.HalalCompliance,
        HalalComplianceABI.abi,
        connection
      );
    }
    
    // Initialize staking contract
    if (CONTRACT_ADDRESSES.HalalStaking) {
      this.contracts.staking = new ethers.Contract(
        CONTRACT_ADDRESSES.HalalStaking,
        HalalStakingABI.abi,
        connection
      );
    }
    
    // Initialize Coinbase connector contract
    if (CONTRACT_ADDRESSES.CoinbaseConnector) {
      this.contracts.connector = new ethers.Contract(
        CONTRACT_ADDRESSES.CoinbaseConnector,
        CoinbaseConnectorABI.abi,
        connection
      );
    }
  }

  /**
   * Check if the current network is supported
   */
  isSupportedNetwork(chainId) {
    return SUPPORTED_NETWORKS[chainId] !== undefined;
  }

  /**
   * Switch to a supported network
   */
  async switchNetwork(chainId) {
    if (!window.ethereum) return false;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }]
      });
      return true;
    } catch (error) {
      // If the chain hasn't been added to the user's wallet
      if (error.code === 4902 && SUPPORTED_NETWORKS[chainId]) {
        try {
          const network = SUPPORTED_NETWORKS[chainId];
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: `0x${chainId.toString(16)}`,
                chainName: network.name,
                nativeCurrency: {
                  name: chainId === 8453 || chainId === 84531 ? 'ETH' : 'ETH',
                  symbol: chainId === 8453 || chainId === 84531 ? 'ETH' : 'ETH',
                  decimals: 18
                },
                rpcUrls: [network.rpcUrl],
                blockExplorerUrls: [network.blockExplorer]
              }
            ]
          });
          return true;
        } catch (addError) {
          console.error('Error adding chain:', addError);
          return false;
        }
      }
      console.error('Error switching chain:', error);
      return false;
    }
  }

  /**
   * Get token balance for an address
   */
  async getTokenBalance(address = null) {
    if (!this.contracts.token) return '0';
    
    const targetAddress = address || this.account;
    if (!targetAddress) return '0';
    
    try {
      const balance = await this.contracts.token.balanceOf(targetAddress);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Error getting token balance:', error);
      return '0';
    }
  }

  /**
   * Get staking information for an address
   */
  async getStakingInfo(address = null) {
    if (!this.contracts.staking) return { staked: '0', rewards: '0' };
    
    const targetAddress = address || this.account;
    if (!targetAddress) return { staked: '0', rewards: '0' };
    
    try {
      const staked = await this.contracts.staking.balanceOf(targetAddress);
      const rewards = await this.contracts.staking.earned(targetAddress);
      
      return {
        staked: ethers.formatEther(staked),
        rewards: ethers.formatEther(rewards)
      };
    } catch (error) {
      console.error('Error getting staking info:', error);
      return { staked: '0', rewards: '0' };
    }
  }

  /**
   * Stake tokens
   */
  async stakeTokens(amount) {
    if (!this.contracts.token || !this.contracts.staking || !this.account) {
      throw new Error('Not connected or contracts not initialized');
    }
    
    const amountWei = ethers.parseEther(amount);
    
    try {
      // First approve the staking contract to spend tokens
      const approveTx = await this.contracts.token.approve(
        CONTRACT_ADDRESSES.HalalStaking,
        amountWei
      );
      await approveTx.wait();
      
      // Then stake the tokens
      const stakeTx = await this.contracts.staking.stake(amountWei);
      return await stakeTx.wait();
    } catch (error) {
      console.error('Error staking tokens:', error);
      throw error;
    }
  }

  /**
   * Withdraw staked tokens
   */
  async withdrawStakedTokens(amount) {
    if (!this.contracts.staking || !this.account) {
      throw new Error('Not connected or staking contract not initialized');
    }
    
    const amountWei = ethers.parseEther(amount);
    
    try {
      const withdrawTx = await this.contracts.staking.withdraw(amountWei);
      return await withdrawTx.wait();
    } catch (error) {
      console.error('Error withdrawing tokens:', error);
      throw error;
    }
  }

  /**
   * Claim staking rewards
   */
  async claimRewards() {
    if (!this.contracts.staking || !this.account) {
      throw new Error('Not connected or staking contract not initialized');
    }
    
    try {
      const claimTx = await this.contracts.staking.getReward();
      return await claimTx.wait();
    } catch (error) {
      console.error('Error claiming rewards:', error);
      throw error;
    }
  }

  /**
   * Bridge tokens to Coinbase Base network
   */
  async bridgeTokens(amount) {
    if (!this.contracts.token || !this.contracts.connector || !this.account) {
      throw new Error('Not connected or contracts not initialized');
    }
    
    const amountWei = ethers.parseEther(amount);
    
    try {
      // First approve the connector contract to spend tokens
      const approveTx = await this.contracts.token.approve(
        CONTRACT_ADDRESSES.CoinbaseConnector,
        amountWei
      );
      await approveTx.wait();
      
      // Then bridge the tokens
      const bridgeTx = await this.contracts.connector.bridgeTokens(
        CONTRACT_ADDRESSES.MyHalalToken,
        amountWei
      );
      return await bridgeTx.wait();
    } catch (error) {
      console.error('Error bridging tokens:', error);
      throw error;
    }
  }

  /**
   * Check if token is halal compliant
   */
  async checkHalalCompliance() {
    if (!this.contracts.token) return false;
    
    try {
      return await this.contracts.token.isHalalCompliant();
    } catch (error) {
      console.error('Error checking halal compliance:', error);
      return false;
    }
  }
}

// Create and export a singleton instance
const web3Service = new Web3Service();
export default web3Service;