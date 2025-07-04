// Application-wide configuration

// App metadata
export const APP_CONFIG = {
  name: 'MyHalal Crypto',
  description: 'Halal-compliant DeFi platform for Islamic finance',
  version: '2.0.0',
  url: 'https://myhalal.crypto',
  support: {
    email: 'support@myhalal.crypto',
    twitter: '@myhalalcrypto',
    discord: 'https://discord.gg/myhalal',
  },
  features: {
    staking: {
      enabled: true,
      minAmount: '10',
    },
    swap: {
      enabled: true,
      slippageTolerance: 0.5, // 0.5%
    },
    nft: {
      enabled: true,
      marketplaceEnabled: true,
    },
    governance: {
      enabled: true,
      proposalThreshold: '100000', // 100k tokens to create proposal
    },
    zakat: {
      enabled: true,
      nisabThreshold: '5000', // $5000 USD equivalent
    },
  },
  analytics: {
    enabled: true,
    provider: 'segment', // 'segment', 'google', etc.
    trackingId: process.env.NEXT_PUBLIC_ANALYTICS_ID || '',
  },
  auth: {
    providers: ['email', 'wallet'],
    clerkPublishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || '',
  },
};

// Feature flags
export const FEATURE_FLAGS = {
  MULTI_CHAIN_SUPPORT: true,
  DARK_MODE: true,
  ADVANCED_ANALYTICS: true,
  NFT_MARKETPLACE: true,
  GOVERNANCE_VOTING: true,
  ZAKAT_CALCULATOR: true,
  HALAL_COMPLIANCE_CHECK: true,
  STAKING_REWARDS: true,
  TOKEN_SWAPS: true,
  WALLET_CONNECT: true,
  REAL_TIME_PRICES: true,
  PUSH_NOTIFICATIONS: false, // Coming soon
  MOBILE_APP_LINKS: false, // Coming soon
  FIAT_ON_RAMP: false, // Coming soon
};

// API endpoints
export const API_ENDPOINTS = {
  prices: '/api/prices',
  tokens: '/api/tokens',
  user: '/api/user',
  transactions: '/api/transactions',
  compliance: '/api/compliance',
  staking: '/api/staking',
  nft: '/api/nft',
  governance: '/api/governance',
  zakat: '/api/zakat',
};