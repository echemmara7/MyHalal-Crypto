"use client";

// Mock data for demo mode
export const demoData = {
  // User data
  user: {
    username: 'demo_user',
    address: '0x1234...5678',
    balance: '3,245.67',
    chainId: 1, // Ethereum Mainnet
  },
  
  // Token data
  tokens: [
    {
      id: '1',
      name: 'MyHalal Token',
      symbol: 'MHT',
      price: 2.45,
      change24h: 5.67,
      volume24h: 1245000,
      marketCap: 24500000,
      balance: '1000.00',
      logo: 'https://placehold.co/32x32/4CAF50/FFFFFF.png?text=MHT',
      isHalal: true,
    },
    {
      id: '2',
      name: 'Ethereum',
      symbol: 'ETH',
      price: 3245.78,
      change24h: -1.23,
      volume24h: 12450000000,
      marketCap: 389500000000,
      balance: '0.75',
      logo: 'https://placehold.co/32x32/627EEA/FFFFFF.png?text=ETH',
      isHalal: true,
    },
    {
      id: '3',
      name: 'Cardano',
      symbol: 'ADA',
      price: 0.45,
      change24h: 2.34,
      volume24h: 345000000,
      marketCap: 15800000000,
      balance: '500.00',
      logo: 'https://placehold.co/32x32/0033AD/FFFFFF.png?text=ADA',
      isHalal: true,
    },
    {
      id: '4',
      name: 'Avalanche',
      symbol: 'AVAX',
      price: 28.75,
      change24h: 7.89,
      volume24h: 678000000,
      marketCap: 10200000000,
      balance: '10.00',
      logo: 'https://placehold.co/32x32/E84142/FFFFFF.png?text=AVAX',
      isHalal: true,
    },
    {
      id: '5',
      name: 'Polygon',
      symbol: 'MATIC',
      price: 0.65,
      change24h: 3.45,
      volume24h: 456000000,
      marketCap: 6500000000,
      balance: '1500.00',
      logo: 'https://placehold.co/32x32/8247E5/FFFFFF.png?text=MATIC',
      isHalal: true,
    }
  ],
  
  // Staking data
  staking: {
    totalStaked: '500.00',
    totalRewards: '25.45',
    stakingAPR: '12.5%',
    tiers: [
      {
        id: 1,
        name: 'Bronze',
        minAmount: '100',
        period: '30 days',
        apr: '5%',
        totalStaked: '100.00',
      },
      {
        id: 2,
        name: 'Silver',
        minAmount: '500',
        period: '90 days',
        apr: '10%',
        totalStaked: '400.00',
      },
      {
        id: 3,
        name: 'Gold',
        minAmount: '1000',
        period: '180 days',
        apr: '15%',
        totalStaked: '0.00',
      },
      {
        id: 4,
        name: 'Platinum',
        minAmount: '5000',
        period: '365 days',
        apr: '20%',
        totalStaked: '0.00',
      }
    ],
    userStakes: [
      {
        id: 1,
        amount: '100.00',
        tier: 1,
        startDate: '2023-01-15',
        endDate: '2023-02-14',
        rewards: '0.41',
        isActive: true,
      },
      {
        id: 2,
        amount: '400.00',
        tier: 2,
        startDate: '2023-02-01',
        endDate: '2023-05-02',
        rewards: '10.00',
        isActive: true,
      }
    ]
  },
  
  // NFT data
  nfts: [
    {
      id: '1',
      name: 'Halal Art #001',
      description: 'A beautiful Islamic calligraphy NFT certified as halal.',
      image: 'https://placehold.co/300x300/4CAF50/FFFFFF.png?text=Islamic+Art',
      price: '0.5 ETH',
      owner: '0x1234...5678',
      creator: '0xAbCd...EfGh',
      isHalal: true,
      certification: 'Certified by International Shariah Research Academy',
      rarity: 'Rare',
    },
    {
      id: '2',
      name: 'Mosque Architecture #005',
      description: 'A stunning digital representation of famous mosque architecture.',
      image: 'https://placehold.co/300x300/4CAF50/FFFFFF.png?text=Mosque',
      price: '0.75 ETH',
      owner: '0x1234...5678',
      creator: '0x7890...1234',
      isHalal: true,
      certification: 'Certified by Global Halal Foundation',
      rarity: 'Epic',
    },
    {
      id: '3',
      name: 'Islamic Patterns #023',
      description: 'Geometric patterns inspired by Islamic art and architecture.',
      image: 'https://placehold.co/300x300/4CAF50/FFFFFF.png?text=Patterns',
      price: '0.3 ETH',
      owner: '0xAbCd...EfGh',
      creator: '0xAbCd...EfGh',
      isHalal: true,
      certification: 'Certified by International Shariah Research Academy',
      rarity: 'Common',
    }
  ],
  
  // Fatwa data
  fatwas: [
    {
      id: '1',
      title: 'Ruling on Cryptocurrency Trading',
      summary: 'This fatwa discusses the permissibility of trading cryptocurrencies under Islamic law.',
      body: 'Cryptocurrencies that have real utility, transparent governance, and do not involve excessive uncertainty (gharar) or interest (riba) may be permissible for trading under Islamic finance principles.',
      scholar: 'Sheikh Abdullah bin Bayyah',
      date: '2022-05-15',
      tags: ['cryptocurrency', 'trading', 'halal'],
    },
    {
      id: '2',
      title: 'Staking in Proof-of-Stake Cryptocurrencies',
      summary: 'This fatwa examines whether staking in PoS cryptocurrencies is compliant with Shariah.',
      body: 'Staking in Proof-of-Stake cryptocurrencies may be permissible if the underlying cryptocurrency is halal and the staking mechanism does not involve riba (interest) or excessive gharar (uncertainty).',
      scholar: 'Dr. Mohd Daud Bakar',
      date: '2022-08-23',
      tags: ['staking', 'proof-of-stake', 'halal'],
    },
    {
      id: '3',
      title: 'NFTs and Islamic Finance',
      summary: 'This fatwa discusses the permissibility of creating, buying, and selling NFTs.',
      body: 'Non-Fungible Tokens (NFTs) that represent ownership of halal digital assets and do not contain prohibited content may be permissible to create, buy, and sell under Islamic finance principles.',
      scholar: 'Sheikh Haitham al-Haddad',
      date: '2023-01-10',
      tags: ['nft', 'digital assets', 'halal'],
    }
  ],
  
  // Transaction history
  transactions: [
    {
      id: '1',
      type: 'buy',
      token: 'MHT',
      amount: '500.00',
      price: '2.35',
      total: '1,175.00',
      date: '2023-01-05',
      status: 'completed',
    },
    {
      id: '2',
      type: 'stake',
      token: 'MHT',
      amount: '100.00',
      tier: 'Bronze',
      date: '2023-01-15',
      status: 'active',
    },
    {
      id: '3',
      type: 'buy',
      token: 'ETH',
      amount: '0.5',
      price: '3,100.00',
      total: '1,550.00',
      date: '2023-01-20',
      status: 'completed',
    },
    {
      id: '4',
      type: 'stake',
      token: 'MHT',
      amount: '400.00',
      tier: 'Silver',
      date: '2023-02-01',
      status: 'active',
    },
    {
      id: '5',
      type: 'swap',
      fromToken: 'ETH',
      fromAmount: '0.25',
      toToken: 'AVAX',
      toAmount: '10.00',
      date: '2023-02-15',
      status: 'completed',
    }
  ],
  
  // News feed
  news: [
    {
      id: '1',
      title: 'New Shariah-Compliant DeFi Protocol Launches',
      summary: 'A new decentralized finance protocol that adheres to Islamic finance principles has been launched, offering halal investment opportunities.',
      date: 'Today',
      source: 'Crypto Islamic Finance',
      imageUrl: 'https://placehold.co/64x64/4CAF50/FFFFFF.png?text=News',
      url: '#',
    },
    {
      id: '2',
      title: 'Fatwa Council Approves Three New Cryptocurrencies',
      summary: 'The International Shariah Fatwa Council has approved three new cryptocurrencies as halal for Muslim investors.',
      date: 'Yesterday',
      source: 'Islamic Finance News',
      imageUrl: 'https://placehold.co/64x64/4CAF50/FFFFFF.png?text=News',
      url: '#',
    },
    {
      id: '3',
      title: 'MyHalal Crypto Partners with Major Islamic Bank',
      summary: 'MyHalal Crypto has announced a strategic partnership with one of the largest Islamic banks to expand Shariah-compliant crypto services.',
      date: '2 days ago',
      source: 'Blockchain Times',
      imageUrl: 'https://placehold.co/64x64/4CAF50/FFFFFF.png?text=News',
      url: '#',
    }
  ]
};

// Demo service functions
export const demoService = {
  // Get user data
  getUserData: () => {
    return demoData.user;
  },
  
  // Get token data
  getTokens: () => {
    return demoData.tokens;
  },
  
  // Get token balance
  getTokenBalance: (tokenId: string) => {
    const token = demoData.tokens.find(t => t.id === tokenId);
    return token ? token.balance : '0';
  },
  
  // Get staking data
  getStakingData: () => {
    return demoData.staking;
  },
  
  // Get NFT data
  getNFTs: () => {
    return demoData.nfts;
  },
  
  // Get fatwa data
  getFatwas: () => {
    return demoData.fatwas;
  },
  
  // Get transaction history
  getTransactions: () => {
    return demoData.transactions;
  },
  
  // Get news feed
  getNews: () => {
    return demoData.news;
  },
  
  // Simulate a transaction (returns success but doesn't actually do anything)
  simulateTransaction: (type: string, params: any) => {
    return {
      success: true,
      message: 'Transaction simulated successfully in demo mode',
      txHash: '0x' + Math.random().toString(16).substring(2, 34)
    };
  }
};