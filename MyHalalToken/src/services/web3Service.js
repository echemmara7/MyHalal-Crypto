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
  CoinbaseConnector: process.env.REACT_APP_CONNECTOR_ADDRESS || '',
  ZakatCalculator: process.env.REACT_APP_ZAKAT_ADDRESS || '',
  GovernanceToken: process.env.REACT_APP_GOVERNANCE_ADDRESS || ''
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
    
    // Initialize Zakat calculator contract
    if (CONTRACT_ADDRESSES.ZakatCalculator) {
      // Note: We'll need to create the ABI file for ZakatCalculator
      this.contracts.zakat = new ethers.Contract(
        CONTRACT_ADDRESSES.ZakatCalculator,
        [], // Will be populated when ABI is available
        connection
      );
    }
    
    // Initialize Governance token contract
    if (CONTRACT_ADDRESSES.GovernanceToken) {
      // Note: We'll need to create the ABI file for GovernanceToken
      this.contracts.governance = new ethers.Contract(
        CONTRACT_ADDRESSES.GovernanceToken,
        [], // Will be populated when ABI is available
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
   * Get enhanced staking information for an address
   */
  async getStakingInfo(address = null) {
    if (!this.contracts.staking) return { 
      staked: '0', 
      rewards: '0', 
      tier: 0, 
      timeUntilWithdraw: 0,
      totalRewardsClaimed: '0'
    };
    
    const targetAddress = address || this.account;
    if (!targetAddress) return { 
      staked: '0', 
      rewards: '0', 
      tier: 0, 
      timeUntilWithdraw: 0,
      totalRewardsClaimed: '0'
    };
    
    try {
      // Get comprehensive user stake info
      const userStakeInfo = await this.contracts.staking.getUserStakeInfo(targetAddress);
      
      return {
        staked: ethers.formatEther(userStakeInfo.amount),
        rewards: ethers.formatEther(userStakeInfo.pendingRewards),
        tier: userStakeInfo.tier,
        timeUntilWithdraw: userStakeInfo.timeUntilWithdraw.toString(),
        totalRewardsClaimed: ethers.formatEther(userStakeInfo.totalRewardsClaimed),
        isActive: userStakeInfo.isActive,
        stakingTimestamp: userStakeInfo.stakingTimestamp.toString(),
        lastRewardClaim: userStakeInfo.lastRewardClaim.toString()
      };
    } catch (error) {
      console.error('Error getting staking info:', error);
      return { 
        staked: '0', 
        rewards: '0', 
        tier: 0, 
        timeUntilWithdraw: 0,
        totalRewardsClaimed: '0'
      };
    }
  }

  /**
   * Get all staking tiers information
   */
  async getStakingTiers() {
    if (!this.contracts.staking) return [];
    
    try {
      const tiersInfo = await this.contracts.staking.getAllTiers();
      
      return tiersInfo.tierIds.map((id, index) => ({
        id: id,
        name: tiersInfo.names[index],
        minAmount: ethers.formatEther(tiersInfo.minAmounts[index]),
        multiplier: tiersInfo.multipliers[index].toString(),
        period: tiersInfo.periods[index].toString(),
        totalStaked: ethers.formatEther(tiersInfo.totalStaked[index])
      }));
    } catch (error) {
      console.error('Error getting staking tiers:', error);
      return [];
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

  // ===== ZAKAT CALCULATOR FUNCTIONS =====

  /**
   * Calculate zakat for user's holdings
   */
  async calculateZakat(tokenAddress = null) {
    if (!this.contracts.zakat || !this.account) {
      throw new Error('Zakat calculator not available or not connected');
    }
    
    const targetToken = tokenAddress || CONTRACT_ADDRESSES.MyHalalToken;
    
    try {
      const result = await this.contracts.zakat.calculateZakat(this.account, targetToken);
      return {
        zakatDue: ethers.formatEther(result.zakatDue),
        isEligible: result.isEligible
      };
    } catch (error) {
      console.error('Error calculating zakat:', error);
      throw error;
    }
  }

  /**
   * Register holdings for zakat calculation
   */
  async registerHoldings(tokenAddress, amount) {
    if (!this.contracts.zakat || !this.account) {
      throw new Error('Zakat calculator not available or not connected');
    }
    
    try {
      const amountWei = ethers.parseEther(amount);
      const tx = await this.contracts.zakat.registerHolding(tokenAddress, amountWei);
      return await tx.wait();
    } catch (error) {
      console.error('Error registering holdings:', error);
      throw error;
    }
  }

  /**
   * Pay zakat for a token
   */
  async payZakat(tokenAddress = null) {
    if (!this.contracts.zakat || !this.account) {
      throw new Error('Zakat calculator not available or not connected');
    }
    
    const targetToken = tokenAddress || CONTRACT_ADDRESSES.MyHalalToken;
    
    try {
      const tx = await this.contracts.zakat.payZakat(targetToken);
      return await tx.wait();
    } catch (error) {
      console.error('Error paying zakat:', error);
      throw error;
    }
  }

  /**
   * Get user's portfolio value in USD
   */
  async getPortfolioValueUSD(tokens = null) {
    if (!this.contracts.zakat || !this.account) return '0';
    
    const tokenList = tokens || [CONTRACT_ADDRESSES.MyHalalToken];
    
    try {
      const valueWei = await this.contracts.zakat.getPortfolioValueUSD(this.account, tokenList);
      return ethers.formatEther(valueWei);
    } catch (error) {
      console.error('Error getting portfolio value:', error);
      return '0';
    }
  }

  /**
   * Check if user meets nisab threshold
   */
  async checkNisabThreshold(tokens = null) {
    if (!this.contracts.zakat || !this.account) return false;
    
    const tokenList = tokens || [CONTRACT_ADDRESSES.MyHalalToken];
    
    try {
      return await this.contracts.zakat.checkNisabThreshold(this.account, tokenList);
    } catch (error) {
      console.error('Error checking nisab threshold:', error);
      return false;
    }
  }

  /**
   * Get zakat history for a token
   */
  async getZakatHistory(tokenAddress = null) {
    if (!this.contracts.zakat || !this.account) return null;
    
    const targetToken = tokenAddress || CONTRACT_ADDRESSES.MyHalalToken;
    
    try {
      const history = await this.contracts.zakat.getZakatHistory(this.account, targetToken);
      return {
        amount: ethers.formatEther(history.amount),
        lastPayment: history.lastPayment.toString(),
        totalPaid: ethers.formatEther(history.totalPaid),
        nextDue: history.nextDue.toString()
      };
    } catch (error) {
      console.error('Error getting zakat history:', error);
      return null;
    }
  }

  // ===== GOVERNANCE FUNCTIONS =====

  /**
   * Get voting power for current account
   */
  async getVotingPower() {
    if (!this.contracts.governance || !this.account) return '0';
    
    try {
      const power = await this.contracts.governance.getVotingPower(this.account);
      return ethers.formatEther(power);
    } catch (error) {
      console.error('Error getting voting power:', error);
      return '0';
    }
  }

  /**
   * Create a governance proposal
   */
  async createProposal(title, description, proposalType, executionData = '0x') {
    if (!this.contracts.governance || !this.account) {
      throw new Error('Governance contract not available or not connected');
    }
    
    try {
      const tx = await this.contracts.governance.createProposal(
        title,
        description,
        proposalType,
        executionData
      );
      return await tx.wait();
    } catch (error) {
      console.error('Error creating proposal:', error);
      throw error;
    }
  }

  /**
   * Cast vote on a proposal
   */
  async castVote(proposalId, voteType) {
    if (!this.contracts.governance || !this.account) {
      throw new Error('Governance contract not available or not connected');
    }
    
    try {
      const tx = await this.contracts.governance.castVote(proposalId, voteType);
      return await tx.wait();
    } catch (error) {
      console.error('Error casting vote:', error);
      throw error;
    }
  }

  /**
   * Get proposal details
   */
  async getProposal(proposalId) {
    if (!this.contracts.governance) return null;
    
    try {
      const proposal = await this.contracts.governance.getProposal(proposalId);
      return {
        id: proposal.id.toString(),
        proposer: proposal.proposer,
        title: proposal.title,
        description: proposal.description,
        startTime: proposal.startTime.toString(),
        endTime: proposal.endTime.toString(),
        forVotes: ethers.formatEther(proposal.forVotes),
        againstVotes: ethers.formatEther(proposal.againstVotes),
        abstainVotes: ethers.formatEther(proposal.abstainVotes),
        executed: proposal.executed,
        cancelled: proposal.cancelled,
        proposalType: proposal.proposalType
      };
    } catch (error) {
      console.error('Error getting proposal:', error);
      return null;
    }
  }

  /**
   * Check if proposal has passed
   */
  async hasProposalPassed(proposalId) {
    if (!this.contracts.governance) return false;
    
    try {
      return await this.contracts.governance.hasProposalPassed(proposalId);
    } catch (error) {
      console.error('Error checking proposal status:', error);
      return false;
    }
  }

  /**
   * Execute a passed proposal
   */
  async executeProposal(proposalId) {
    if (!this.contracts.governance || !this.account) {
      throw new Error('Governance contract not available or not connected');
    }
    
    try {
      const tx = await this.contracts.governance.executeProposal(proposalId);
      return await tx.wait();
    } catch (error) {
      console.error('Error executing proposal:', error);
      throw error;
    }
  }

  // ===== UTILITY FUNCTIONS =====

  /**
   * Get comprehensive user dashboard data
   */
  async getDashboardData() {
    if (!this.account) return null;
    
    try {
      const [
        tokenBalance,
        stakingInfo,
        portfolioValue,
        meetsNisab,
        votingPower
      ] = await Promise.all([
        this.getTokenBalance(),
        this.getStakingInfo(),
        this.getPortfolioValueUSD(),
        this.checkNisabThreshold(),
        this.getVotingPower()
      ]);

      return {
        account: this.account,
        tokenBalance,
        stakingInfo,
        portfolioValue,
        meetsNisab,
        votingPower,
        isConnected: this.isConnected,
        chainId: this.chainId
      };
    } catch (error) {
      console.error('Error getting dashboard data:', error);
      return null;
    }
  }

  /**
   * Format time duration in human readable format
   */
  formatDuration(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  }

  /**
   * Format large numbers with appropriate suffixes
   */
  formatNumber(value, decimals = 2) {
    const num = parseFloat(value);
    if (num >= 1e9) return (num / 1e9).toFixed(decimals) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(decimals) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(decimals) + 'K';
    return num.toFixed(decimals);
  }
}

// Create and export a singleton instance
const web3Service = new Web3Service();
export default web3Service;
