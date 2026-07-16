import { ethers } from 'ethers';
import { SupportedChainId, SUPPORTED_NETWORKS } from '../config/networks';
import { getContractAddress } from '../config/contracts';
import { WalletProvider, WalletStatus } from '../types';

// Import ABIs
import MyHalalTokenABI from '../abi/MyHalalToken.json';
import HalalComplianceABI from '../abi/HalalCompliance.json';
import HalalStakingABI from '../abi/HalalStaking.json';
import CoinbaseConnectorABI from '../abi/CoinbaseConnector.json';
import ZakatCalculatorABI from '../abi/ZakatCalculator.json';
import GovernanceTokenABI from '../abi/GovernanceToken.json';

class Web3Service {
  provider: ethers.BrowserProvider | null = null;
  signer: ethers.JsonRpcSigner | null = null;
  contracts: Record<string, ethers.Contract> = {};
  isConnected: boolean = false;
  chainId: SupportedChainId | null = null;
  account: string | null = null;
  walletProvider: WalletProvider = WalletProvider.OTHER;

  /**
   * Initialize the Web3 service
   */
  async init(): Promise<boolean> {
    if (!window.ethereum) {
      console.warn('Please install MetaMask or another Web3 wallet');
      return false;
    }

    try {
      // Request account access
      this.provider = new ethers.BrowserProvider(window.ethereum);
      const network = await this.provider.getNetwork();
      this.chainId = Number(network.chainId) as SupportedChainId;
      
      // Check if we're on a supported network
      if (!this.isSupportedNetwork(this.chainId)) {
        console.warn('Unsupported network. Please switch to a supported network.');
      }
      
      // Detect wallet provider
      this.detectWalletProvider();
      
      // Initialize contracts if we have addresses
      this.initContracts();
      
      // Listen for account changes
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length === 0) {
          this.disconnect();
        } else {
          this.account = accounts[0];
        }
      });
      
      // Listen for chain changes
      window.ethereum.on('chainChanged', (_chainId: string) => {
        window.location.reload();
      });
      
      return true;
    } catch (error) {
      console.error('Error initializing Web3:', error);
      return false;
    }
  }

  /**
   * Connect to the wallet
   */
  async connect(): Promise<string | null> {
    if (!this.provider) {
      await this.init();
    }
    
    if (!this.provider) {
      throw new Error('Provider not initialized');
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
      return null;
    } catch (error) {
      console.error('Error connecting to wallet:', error);
      throw error;
    }
  }

  /**
   * Disconnect from the wallet
   */
  disconnect(): void {
    this.account = null;
    this.signer = null;
    this.isConnected = false;
  }

  /**
   * Detect wallet provider
   */
  detectWalletProvider(): WalletProvider {
    if (!window.ethereum) return WalletProvider.OTHER;
    
    if (window.ethereum.isMetaMask) {
      this.walletProvider = WalletProvider.METAMASK;
      return WalletProvider.METAMASK;
    }
    
    if (window.ethereum.isCoinbaseWallet) {
      this.walletProvider = WalletProvider.COINBASE;
      return WalletProvider.COINBASE;
    }
    
    if (window.ethereum.isWalletConnect) {
      this.walletProvider = WalletProvider.WALLET_CONNECT;
      return WalletProvider.WALLET_CONNECT;
    }
    
    this.walletProvider = WalletProvider.INJECTED;
    return WalletProvider.INJECTED;
  }

  /**
   * Initialize contract instances
   */
  initContracts(): void {
    if (!this.provider || !this.chainId) return;
    
    const connection = this.signer || this.provider;
    
    // Initialize token contract
    const tokenAddress = getContractAddress('MyHalalToken', this.chainId);
    if (tokenAddress) {
      this.contracts.token = new ethers.Contract(
        tokenAddress,
        MyHalalTokenABI.abi,
        connection
      );
    }
    
    // Initialize compliance contract
    const complianceAddress = getContractAddress('HalalCompliance', this.chainId);
    if (complianceAddress) {
      this.contracts.compliance = new ethers.Contract(
        complianceAddress,
        HalalComplianceABI.abi,
        connection
      );
    }
    
    // Initialize staking contract
    const stakingAddress = getContractAddress('HalalStaking', this.chainId);
    if (stakingAddress) {
      this.contracts.staking = new ethers.Contract(
        stakingAddress,
        HalalStakingABI.abi,
        connection
      );
    }
    
    // Initialize Coinbase connector contract
    const connectorAddress = getContractAddress('CoinbaseConnector', this.chainId);
    if (connectorAddress) {
      this.contracts.connector = new ethers.Contract(
        connectorAddress,
        CoinbaseConnectorABI.abi,
        connection
      );
    }
    
    // Initialize Zakat calculator contract
    const zakatAddress = getContractAddress('ZakatCalculator', this.chainId);
    if (zakatAddress) {
      this.contracts.zakat = new ethers.Contract(
        zakatAddress,
        ZakatCalculatorABI.abi,
        connection
      );
    }
    
    // Initialize Governance token contract
    const governanceAddress = getContractAddress('GovernanceToken', this.chainId);
    if (governanceAddress) {
      this.contracts.governance = new ethers.Contract(
        governanceAddress,
        GovernanceTokenABI.abi,
        connection
      );
    }
  }

  /**
   * Check if the current network is supported
   */
  isSupportedNetwork(chainId: number): boolean {
    return Object.keys(SUPPORTED_NETWORKS).includes(chainId.toString());
  }

  /**
   * Switch to a supported network
   */
  async switchNetwork(chainId: SupportedChainId): Promise<boolean> {
    if (!window.ethereum) return false;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }]
      });
      return true;
    } catch (error: any) {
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
                nativeCurrency: network.nativeCurrency,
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
   * Get wallet info
   */
  getWalletInfo() {
    return {
      address: this.account,
      chainId: this.chainId,
      provider: this.walletProvider,
      status: this.isConnected ? WalletStatus.CONNECTED : WalletStatus.DISCONNECTED,
    };
  }

  /**
   * Get token balance for an address
   */
  async getTokenBalance(address: string | null = null): Promise<string> {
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
  async getStakingInfo(address: string | null = null) {
    if (!this.contracts.staking) {
      return { 
        staked: '0', 
        rewards: '0', 
        tier: 0, 
        timeUntilWithdraw: 0,
        totalRewardsClaimed: '0'
      };
    }
    
    const targetAddress = address || this.account;
    if (!targetAddress) {
      return { 
        staked: '0', 
        rewards: '0', 
        tier: 0, 
        timeUntilWithdraw: 0,
        totalRewardsClaimed: '0'
      };
    }
    
    try {
      // Get comprehensive user stake info
      const userStakeInfo = await this.contracts.staking.getUserStakeInfo(targetAddress);
      
      return {
        staked: ethers.formatEther(userStakeInfo.amount),
        rewards: ethers.formatEther(userStakeInfo.pendingRewards),
        tier: Number(userStakeInfo.tier),
        timeUntilWithdraw: Number(userStakeInfo.timeUntilWithdraw),
        totalRewardsClaimed: ethers.formatEther(userStakeInfo.totalRewardsClaimed),
        isActive: userStakeInfo.isActive,
        stakingTimestamp: Number(userStakeInfo.stakingTimestamp),
        lastRewardClaim: Number(userStakeInfo.lastRewardClaim)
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
      
      return tiersInfo.tierIds.map((id: any, index: number) => ({
        id: Number(id),
        name: tiersInfo.names[index],
        minAmount: ethers.formatEther(tiersInfo.minAmounts[index]),
        multiplier: (Number(tiersInfo.multipliers[index]) / 10000).toString(),
        period: Number(tiersInfo.periods[index]).toString(),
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
  async stakeTokens(amount: string) {
    if (!this.contracts.token || !this.contracts.staking || !this.account) {
      throw new Error('Not connected or contracts not initialized');
    }
    
    const amountWei = ethers.parseEther(amount);
    
    try {
      // First approve the staking contract to spend tokens
      const stakingAddress = await this.contracts.staking.getAddress();
      const approveTx = await this.contracts.token.approve(
        stakingAddress,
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
  async withdrawStakedTokens(amount: string) {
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

  /**
   * Calculate zakat for user's holdings
   */
  async calculateZakat(tokenAddress: string | null = null) {
    if (!this.contracts.zakat || !this.account) {
      throw new Error('Zakat calculator not available or not connected');
    }
    
    const targetToken = tokenAddress || getContractAddress('MyHalalToken', this.chainId!);
    if (!targetToken) {
      throw new Error('Token address not found');
    }
    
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
   * Get user's portfolio value in USD
   */
  async getPortfolioValueUSD(tokens: string[] | null = null) {
    if (!this.contracts.zakat || !this.account) return '0';
    
    const tokenList = tokens || [getContractAddress('MyHalalToken', this.chainId!)].filter(Boolean) as string[];
    if (tokenList.length === 0) return '0';
    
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
  async checkNisabThreshold(tokens: string[] | null = null) {
    if (!this.contracts.zakat || !this.account) return false;
    
    const tokenList = tokens || [getContractAddress('MyHalalToken', this.chainId!)].filter(Boolean) as string[];
    if (tokenList.length === 0) return false;
    
    try {
      return await this.contracts.zakat.checkNisabThreshold(this.account, tokenList);
    } catch (error) {
      console.error('Error checking nisab threshold:', error);
      return false;
    }
  }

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
   * Format time duration in human readable format
   */
  formatDuration(seconds: number) {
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
  formatNumber(value: string | number, decimals = 2) {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (num >= 1e9) return (num / 1e9).toFixed(decimals) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(decimals) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(decimals) + 'K';
    return num.toFixed(decimals);
  }
}

// Create and export a singleton instance
const web3Service = new Web3Service();
export default web3Service;