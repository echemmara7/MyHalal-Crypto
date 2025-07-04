# MyHalal Crypto - DeFi Platform

A Shariah-compliant cryptocurrency platform for Islamic finance.

## Project Structure

The project follows a modern, scalable architecture for DeFi applications:

```
/src
├── /app                # App entry and routing (Next.js)
│   ├── /dashboard      # Dashboard page
│   ├── /staking        # Staking page
│   ├── /swap           # Swap page
│   ├── /nft            # NFT marketplace page
│   ├── /zakat          # Zakat calculator page
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── /components         # Reusable UI components
│   ├── /layout         # Layout components (Navbar, Sidebar, Footer)
│   ├── /ui             # UI components (buttons, cards, etc.)
│   ├── /auth           # Authentication components
│   └── /shared         # Shared components
├── /features           # Feature-based modules
│   ├── /staking        # Staking feature
│   │   ├── /components # Staking-specific components
│   │   └── /hooks      # Staking-specific hooks
│   ├── /swap           # Swap feature
│   ├── /nft            # NFT marketplace feature
│   ├── /wallet         # Wallet feature
│   ├── /analytics      # Analytics feature
│   ├── /dashboard      # Dashboard feature
│   ├── /governance     # Governance feature
│   ├── /zakat          # Zakat calculator feature
│   └── /compliance     # Compliance feature
├── /hooks              # Custom React hooks
├── /lib                # Core utilities
├── /services           # External services & APIs
├── /styles             # Global styles
├── /constants          # Constants and configuration
├── /contexts           # React contexts
├── /store              # Global state management
├── /types              # TypeScript types/interfaces
├── /abi                # Smart contract ABIs
├── /assets             # Static assets
└── /config             # Configuration files
```

## Features

- **Wallet Integration**: Connect with MetaMask, WalletConnect, and Coinbase Wallet
- **Multi-Chain Support**: Ethereum, Base, and testnets
- **Staking**: Tiered staking system with rewards
- **Token Swapping**: Halal-compliant token exchange
- **NFT Marketplace**: Buy, sell, and collect halal NFTs
- **Zakat Calculator**: Calculate and pay Zakat on crypto assets
- **Governance**: Participate in platform governance
- **Compliance**: Halal compliance verification for assets

## Smart Contracts

- `MyHalalToken.sol`: ERC20 token with halal compliance features
- `HalalStaking.sol`: Tiered staking with halal-compliant rewards
- `HalalCompliance.sol`: Compliance verification system
- `ZakatCalculator.sol`: Islamic Zakat calculation for crypto
- `GovernanceToken.sol`: Governance and voting system
- `CoinbaseConnector.sol`: Bridge to Coinbase Base network

## Technology Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Blockchain**: Ethers.js, Wagmi
- **Authentication**: Clerk
- **State Management**: React Context, Zustand
- **UI Components**: Radix UI, Shadcn UI
- **Data Visualization**: Recharts
- **Testing**: Jest, React Testing Library

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables (copy `.env.example` to `.env.local`)
4. Start the development server:
   ```bash
   npm run dev
   ```

## Development

- **Smart Contracts**: Use Hardhat for development and testing
- **Frontend**: Follow the feature-based architecture
- **Testing**: Write tests for components and hooks

## Deployment

- **Smart Contracts**: Deploy using Hardhat scripts
- **Frontend**: Deploy to Vercel

### Automated Deployment

#### One-Command Deployment (Recommended)

```bash
# Ultra-minimal one-command deployment
npm run deploy:now
```

#### Standard Deployment Options

```bash
# Standard deployment with options
npm run deploy

# Quick deployment with minimal output
npm run deploy:quick

# Deploy with custom commit message
node deploy.js --message "Your custom commit message"

# Deploy with specific version tag
node deploy.js --version "v2.1.0"

# Skip specific steps
node deploy.js --skip-build --skip-tag

# Show all options
node deploy.js --help
```

#### Alternative Deployment Scripts

```bash
# Quick deployment with custom message
./quick-deploy.sh "Optional commit message"

# CI/CD deployment
npm run ci-deploy

# Legacy deployment script
npm run deploy:legacy
```

The script will:
1. Commit all changes with the provided message (or default message)
2. Create a new tag (auto-incremented or specified)
3. Push changes and tags to the repository
4. Deploy to Vercel production environment

## License

MIT