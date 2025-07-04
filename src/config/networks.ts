// Network configuration for supported blockchains
export const SUPPORTED_NETWORKS = {
  // Ethereum Mainnet
  1: {
    name: 'Ethereum Mainnet',
    rpcUrl: `https://mainnet.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_KEY || ''}`,
    blockExplorer: 'https://etherscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    }
  },
  // Base Mainnet
  8453: {
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    }
  },
  // Base Goerli Testnet
  84531: {
    name: 'Base Goerli',
    rpcUrl: 'https://goerli.base.org',
    blockExplorer: 'https://goerli.basescan.org',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    }
  },
  // Sepolia Testnet
  11155111: {
    name: 'Sepolia',
    rpcUrl: `https://sepolia.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_KEY || ''}`,
    blockExplorer: 'https://sepolia.etherscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18
    }
  }
} as const;

export type SupportedChainId = keyof typeof SUPPORTED_NETWORKS;

// Default chain ID
export const DEFAULT_CHAIN_ID: SupportedChainId = 1;

// RPC URLs for each network
export const RPC_URLS: { [key in SupportedChainId]: string } = Object.entries(SUPPORTED_NETWORKS).reduce(
  (acc, [chainId, network]) => ({
    ...acc,
    [chainId]: network.rpcUrl
  }),
  {} as { [key in SupportedChainId]: string }
);

// Supported chains array for wallet switching
export const supportedChains = Object.entries(SUPPORTED_NETWORKS).map(([chainId, network]) => ({
  chainId: Number(chainId),
  name: network.name,
  nativeCurrency: network.nativeCurrency,
  rpcUrls: [network.rpcUrl],
  blockExplorerUrls: [network.blockExplorer]
}));