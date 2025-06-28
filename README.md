# MyHalal Crypto Platform 🌙

A comprehensive Islamic-compliant DeFi platform featuring halal token management, automated zakat calculation, tiered staking, and decentralized governance.

## 🌟 Features

### Core Token (MyHalalToken)
- **ERC-20 Compatible**: Standard token functionality with Islamic compliance
- **Halal Compliance**: Built-in Sharia compliance verification
- **Mintable & Burnable**: Controlled token supply management
- **Pausable**: Emergency controls for security

### Zakat Calculator
- **Automated Calculation**: Calculate zakat obligations based on token holdings
- **Nisab Threshold**: Automatic eligibility checking ($5,000 USD threshold)
- **Multi-Token Support**: Support for various halal tokens
- **Payment Integration**: Direct zakat payment through smart contracts
- **Historical Tracking**: Complete zakat payment history

### Tiered Staking System
- **Multiple Tiers**: Bronze, Silver, Gold tiers with different benefits
- **Lock Periods**: Tier-based lock periods (30-180 days)
- **Reward Multipliers**: Higher tiers earn more rewards (1x - 2x)
- **Flexible Staking**: Add/remove stakes with tier adjustments
- **Emergency Withdrawal**: Safety mechanism during emergencies

### Governance Token & DAO
- **Voting Power**: Token-based voting system
- **Proposal Creation**: Community-driven proposals
- **Multiple Proposal Types**: General, Compliance, Fee Changes, Emergency
- **Execution System**: Automatic proposal execution after voting
- **Delegation**: Vote delegation to trusted community members

### Coinbase Integration
- **Cross-Chain Bridge**: Bridge tokens to Coinbase Base network
- **Fee Management**: Configurable bridging fees
- **Multi-Token Support**: Bridge various supported tokens
- **Security Features**: Pausable and access-controlled

## 🏗️ Architecture

```mermaid
flowchart TD
    A["MyHalal Platform"]
    
    A --> B["Core Contracts"]
    B --> B1["MyHalalToken.sol\n(Main ERC-20 token)"]
    B --> B2["HalalCompliance.sol\n(Sharia compliance verification)"]
    B --> B3["CoinbaseConnector.sol\n(Cross-chain bridging)"]

    A --> C["DeFi Features"]
    C --> C1["HalalStaking.sol\n(Tiered staking system)"]
    C --> C2["ZakatCalculator.sol\n(Automated zakat calculation)"]

    A --> D["Governance"]
    D --> D1["GovernanceToken.sol\n(DAO governance system)"]

    A --> E["Frontend"]
    E --> E1["React Application\n(User interface)"]
    E --> E2["Web3 Integration\n(Blockchain connectivity)"]
    E --> E3["Responsive Design\n(Mobile-friendly UI)"]
```

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- npm or yarn
- MetaMask or compatible Web3 wallet
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/MyHalal-Crypto.git
cd MyHalal-Crypto
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Compile contracts**
```bash
npx hardhat compile
```

5. **Run tests**
```bash
npx hardhat test
```

6. **Deploy contracts**
```bash
npx hardhat run scripts/deploy.js --network <network-name>
```

7. **Start frontend**
```bash
cd MyHalalToken
npm install
npm start
```

## 📋 Smart Contract Details

### MyHalalToken
- **Symbol**: MHT
- **Decimals**: 18
- **Features**: Mintable, Burnable, Pausable, Halal Compliant

### ZakatCalculator
- **Zakat Rate**: 2.5%
- **Nisab Threshold**: $5,000 USD
- **Holding Period**: 1 Islamic year (354 days)
- **Supported Tokens**: Configurable list

### HalalStaking Tiers
| Tier | Min Amount | Multiplier | Lock Period |
|------|------------|------------|-------------|
| Bronze | 1,000 MHT | 1.0x | 30 days |
| Silver | 5,000 MHT | 1.5x | 90 days |
| Gold | 10,000 MHT | 2.0x | 180 days |

### GovernanceToken
- **Symbol**: MHG
- **Voting Delay**: 1 block
- **Voting Period**: 1 week
- **Proposal Threshold**: 100,000 MHG
- **Quorum**: 4% of total supply

## 🧪 Testing

The platform includes comprehensive test suites:

```bash
# Run all tests
npx hardhat test

# Run specific test files
npx hardhat test test/ZakatCalculator.test.js
npx hardhat test test/GovernanceToken.test.js
npx hardhat test test/HalalStaking.test.js

# Run with coverage
npx hardhat coverage
```

## 🌐 Supported Networks

- **Ethereum Mainnet**: Full functionality
- **Base Network**: Optimized for low fees
- **Sepolia Testnet**: Development and testing
- **Base Goerli**: Base network testing

## 📱 Frontend Features

### Dashboard
- Portfolio overview
- Staking statistics
- Zakat calculations
- Governance participation

### Zakat Calculator
- Automatic portfolio valuation
- Nisab threshold checking
- Payment processing
- Historical records

### Staking Interface
- Tier selection
- Reward tracking
- Lock period management
- Emergency controls

### Governance Portal
- Proposal browsing
- Voting interface
- Delegation management
- Execution tracking

## 🔒 Security Features

- **Multi-signature**: Critical functions require multiple approvals
- **Pausable Contracts**: Emergency stop functionality
- **Access Control**: Role-based permissions
- **Reentrancy Protection**: Prevents common attack vectors
- **Comprehensive Testing**: 95%+ test coverage

## 🕌 Islamic Compliance

### Sharia Principles
- **No Interest (Riba)**: All rewards are profit-sharing based
- **Asset-Backed**: Tokens represent real value
- **Transparent**: All transactions are publicly verifiable
- **Zakat Integration**: Automated religious obligation fulfillment

### Compliance Verification
- Sharia board oversight
- Regular audits
- Community governance
- Transparent operations

## 🤝 Contributing

We welcome contributions from the community!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Development Guidelines
- Follow Solidity best practices
- Maintain test coverage above 90%
- Document all functions
- Use semantic versioning

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.myhalal.crypto](https://docs.myhalal.crypto)
- **Discord**: [Join our community](https://discord.gg/myhalal)
- **Email**: support@myhalal.crypto
- **GitHub Issues**: Report bugs and request features

## 🗺️ Roadmap

```mermaid
timeline
    title 🗺️ MyHalal Platform Roadmap (2024)

    section Phase 1 (Q1 2025)
      ✅ Core token functionality
      ✅ Zakat calculator
      ✅ Tiered staking
      ✅ Basic governance

    section Phase 2 (Q2 2025 Current)
      🔄 Advanced governance features
      🔄 Mobile application
      🔄 Additional DeFi integrations
      🔄 Multi-language support

    section Phase 3 (Q3 2025)
      📋 NFT marketplace
      📋 Lending protocols
      📋 Insurance products
      📋 Cross-chain expansion

    section Phase 4 (Q4 2025)
      📋 Institutional features
      📋 Regulatory compliance
      📋 Global partnerships
      📋 Educational platform
```

## 📊 Statistics

- **Total Value Locked**: $0 (Launch pending)
- **Active Stakers**: 0
- **Zakat Distributed**: 0 MHT
- **Governance Proposals**: 0

## 🏆 Acknowledgments

- Islamic scholars for Sharia compliance guidance
- OpenZeppelin for secure contract templates
- Hardhat team for development tools
- React community for frontend frameworks
- Our amazing community of contributors

---

**Built with ❤️ for the ASEAN Muslim community & worldwide**
| Surah             | Focus                      | Verse                                       | Message                                            |
| ----------------- | -------------------------- | ------------------------------------------- | -------------------------------------------------- |
| Al-Baqarah 2:110  | Ritual + deeds             | “Establish prayer… give zakat…”             | Whatever good you do, you’ll find it with Allah    |
| Ar-Rahman 55:60   | Moral + divine reciprocity | “Is the reward for good anything but good?” | Good is always met with good                       |
| Al-Insaan 76:9–11 | Sincerity + reward         | “We feed you for Allah’s face…”             | True good is selfless and will be honored by Allah |



*"And establish prayer and give zakat, and whatever good you put forward for yourselves - you will find it with Allah." - Quran 2:110*
