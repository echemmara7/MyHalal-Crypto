import React, { useState, useEffect } from 'react';
import web3Service from '../services/web3Service';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth, useUser, SignedIn, SignedOut } from '@clerk/clerk-react';
import ProtectedSection from '../components/auth/ProtectedSection';
import UserContent from '../components/auth/UserContent';
import '../styles/dashboard.css';

// Components
import Logo from '../components/ui/logo';
import HalalBadge from '../components/ui/halal-badge';
import CryptoCard from '../components/ui/crypto-card';
import NewsTicker from '../components/ui/news-ticker';
import ThemeToggle from '../components/ui/theme-toggle';

// Icons
import { 
  Home, 
  BarChart2, 
  Book, 
  Calculator, 
  Settings, 
  ChevronRight, 
  Bell,
  Search,
  Menu,
  X,
  Check,
  AlertTriangle
} from 'lucide-react';

const ModernDashboardPage = () => {
  const navigate = useNavigate();
  const { isLoaded: authLoaded, userId } = useAuth();
  const { isLoaded: userLoaded, user } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tokenCheckModalOpen, setTokenCheckModalOpen] = useState(false);
  const [tokenAddress, setTokenAddress] = useState('');
  const [tokenCheckResult, setTokenCheckResult] = useState(null);
  const [cryptoData, setCryptoData] = useState([
    { 
      name: 'Bitcoin', 
      symbol: 'BTC', 
      price: '$67,245.32', 
      change: '+2.4%', 
      isHalal: true,
      reason: 'Passes Shariah screening criteria'
    },
    { 
      name: 'Ethereum', 
      symbol: 'ETH', 
      price: '$3,456.78', 
      change: '+1.2%', 
      isHalal: true,
      reason: 'Passes Shariah screening criteria'
    },
    { 
      name: 'Cardano', 
      symbol: 'ADA', 
      price: '$0.45', 
      change: '-0.8%', 
      isHalal: true,
      reason: 'Passes Shariah screening criteria'
    },
    { 
      name: 'Dogecoin', 
      symbol: 'DOGE', 
      price: '$0.12', 
      change: '+5.6%', 
      isHalal: false,
      reason: 'High speculation, gambling concerns'
    }
  ]);
  
  const [portfolioData, setPortfolioData] = useState(null);
  const [isLoadingPortfolio, setIsLoadingPortfolio] = useState(false);

  const [newsItems, setNewsItems] = useState([
    "New Shariah-compliant crypto exchange launches in Malaysia",
    "Islamic scholars approve Bitcoin as halal investment",
    "MyHalal Crypto partners with major Islamic banks",
    "Zakat calculation on crypto assets simplified with new tool"
  ]);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  // Check token halal status with blockchain integration
  const checkTokenStatus = async () => {
    try {
      // In a real implementation, we would call something like:
      // const result = await web3Service.checkTokenCompliance(tokenAddress);
      // setTokenCheckResult(result);
      
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (tokenAddress.toLowerCase().includes('haram') || tokenAddress.toLowerCase().includes('doge')) {
        setTokenCheckResult({
          isHalal: false,
          reason: 'High speculation risk and potential gambling concerns',
          details: 'This token has characteristics that may not comply with Shariah principles.'
        });
      } else {
        setTokenCheckResult({
          isHalal: true,
          reason: 'Passes Shariah screening criteria',
          details: 'This token meets our Shariah compliance standards for investment.'
        });
      }
    } catch (error) {
      toast({
        title: "Check Failed",
        description: error.message || "Failed to check token compliance",
        variant: "destructive",
      });
    }
  };
  
  // Fetch dashboard data from blockchain
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (web3Service.isConnected) {
        setIsLoadingPortfolio(true);
        try {
          const dashboardData = await web3Service.getDashboardData();
          setPortfolioData(dashboardData);
          
          // We could also fetch market data for supported tokens
          // const marketData = await web3Service.getMarketData();
          // setCryptoData(marketData);
        } catch (error) {
          console.error("Failed to fetch dashboard data:", error);
        } finally {
          setIsLoadingPortfolio(false);
        }
      }
    };
    
    fetchDashboardData();
  }, [web3Service.isConnected, web3Service.account]);
  
  // Reset token check
  const resetTokenCheck = () => {
    setTokenAddress('');
    setTokenCheckResult(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-200">
      {/* Header */}
      <header className="bg-[var(--card-bg)] border-b border-[var(--border-color)] sticky top-0 z-30 transition-colors duration-200">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Logo size="default" />
          
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
              <Search size={20} />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 bg-red-500 rounded-full w-2 h-2"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-[#00a651] text-white flex items-center justify-center">
              <span className="font-semibold">MH</span>
            </div>
          </div>
          
          <button className="md:hidden" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div className="prayer-time-indicator w-full"></div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-64 bg-[var(--card-bg)] border-r border-[var(--border-color)] p-4 transition-colors duration-200">
          <nav className="space-y-1">
            <button 
              onClick={() => navigate('/dashboard')} 
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg bg-[#e6f7ef] text-[#00a651] dark:bg-[#004d25] dark:text-white"
            >
              <Home size={20} />
              <span className="font-medium">Dashboard</span>
            </button>
            <button 
              onClick={() => navigate('/trade')} 
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <BarChart2 size={20} />
              <span className="font-medium">Market</span>
            </button>
            <button 
              onClick={() => navigate('/fatwa')} 
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Book size={20} />
              <span className="font-medium">Fatwa Centre</span>
            </button>
            <button 
              onClick={() => navigate('/zakat')} 
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Calculator size={20} />
              <span className="font-medium">Zakat Calculator</span>
            </button>
            <button 
              onClick={() => navigate('/settings')} 
              className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </button>
          </nav>
          
          <div className="mt-8 p-4 bg-[#f0f8ff] rounded-lg border border-[#d4e6f1]">
            <h3 className="font-medium text-sm text-gray-600">Need Help?</h3>
            <p className="text-xs text-gray-500 mt-1">Contact our Shariah advisors for guidance on halal investments.</p>
            <button className="mt-3 text-xs font-medium text-[#00a651] hover:underline">
              Get Support
            </button>
          </div>
        </aside>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black bg-opacity-50" onClick={toggleMobileMenu}>
            <motion.div 
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              className="absolute top-0 left-0 h-full w-64 bg-white p-4"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <Logo size="small" />
                <button onClick={toggleMobileMenu}>
                  <X size={24} />
                </button>
              </div>
              
              <nav className="space-y-1">
                <button 
                  onClick={() => {
                    navigate('/dashboard');
                    setMobileMenuOpen(false);
                  }} 
                  className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg bg-[#e6f7ef] text-[#00a651] dark:bg-[#004d25] dark:text-white"
                >
                  <Home size={20} />
                  <span className="font-medium">Dashboard</span>
                </button>
                <button 
                  onClick={() => {
                    navigate('/trade');
                    setMobileMenuOpen(false);
                  }} 
                  className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <BarChart2 size={20} />
                  <span className="font-medium">Market</span>
                </button>
                <button 
                  onClick={() => {
                    navigate('/fatwa');
                    setMobileMenuOpen(false);
                  }} 
                  className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Book size={20} />
                  <span className="font-medium">Fatwa Centre</span>
                </button>
                <button 
                  onClick={() => {
                    navigate('/zakat');
                    setMobileMenuOpen(false);
                  }} 
                  className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Calculator size={20} />
                  <span className="font-medium">Zakat Calculator</span>
                </button>
                <button 
                  onClick={() => {
                    navigate('/settings');
                    setMobileMenuOpen(false);
                  }} 
                  className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Settings size={20} />
                  <span className="font-medium">Settings</span>
                </button>
              </nav>
            </motion.div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {/* Welcome Section */}
          <section className="mb-6">
            <div className="bg-gradient-to-r from-[#00a651] to-[#008a44] rounded-xl p-6 text-white shadow-md islamic-pattern relative overflow-hidden">
              <div className="relative z-10">
                <UserContent
                  authenticatedContent={(user) => (
                    <>
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">Assalamu Alaikum, {user.firstName || 'Brother'}</h1>
                      <p className="opacity-90 mb-4">Welcome back to your Shariah-compliant crypto dashboard</p>
                      <div className="flex flex-wrap gap-3">
                        <button 
                          onClick={() => navigate('/portfolio')}
                          className="inline-block px-6 py-2.5 bg-white text-[#00a651] font-medium rounded-lg shadow-sm hover:shadow-md transition-all islamic-button"
                        >
                          View Portfolio
                        </button>
                        <button 
                          onClick={() => navigate('/trade')}
                          className="inline-block px-6 py-2.5 bg-[#d4af37] text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-all gold-button"
                        >
                          Trade Now
                        </button>
                      </div>
                    </>
                  )}
                  unauthenticatedContent={
                    <>
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">Assalamu Alaikum, Brother</h1>
                      <p className="opacity-90 mb-4">Welcome to your Shariah-compliant crypto dashboard</p>
                      <div className="flex flex-wrap gap-3">
                        <button 
                          onClick={() => navigate('/login')}
                          className="inline-block px-6 py-2.5 bg-white text-[#00a651] font-medium rounded-lg shadow-sm hover:shadow-md transition-all islamic-button"
                        >
                          Sign In
                        </button>
                        <button 
                          onClick={() => navigate('/signup')}
                          className="inline-block px-6 py-2.5 bg-[#d4af37] text-white font-medium rounded-lg shadow-sm hover:shadow-md transition-all gold-button"
                        >
                          Sign Up
                        </button>
                      </div>
                    </>
                  }
                  loadingContent={
                    <>
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">Assalamu Alaikum</h1>
                      <p className="opacity-90 mb-4">Loading your dashboard...</p>
                    </>
                  }
                />
              </div>
              <div className="absolute top-0 right-0 h-full w-1/3 flex items-center justify-center opacity-10">
                <div className="w-32 h-32 rounded-full border-4 border-white flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* News Ticker */}
          <section className="mb-6">
            <NewsTicker items={newsItems} />
          </section>

          {/* Halal Crypto Price Index */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Halal Crypto Price Index</h2>
              <button 
                onClick={() => navigate('/trade')} 
                className="text-sm text-[#00a651] hover:underline flex items-center"
              >
                View All <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cryptoData.map((crypto, index) => (
                <CryptoCard key={index} crypto={crypto} />
              ))}
            </div>
          </section>

          {/* Halal Check Section */}
          <section className="mb-6">
            <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] relative overflow-hidden transition-colors duration-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between relative z-10">
                <div className="mb-4 md:mb-0">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">Is your crypto halal?</h2>
                  <p className="text-gray-600">Check if your token meets Shariah compliance standards</p>
                </div>
                <button 
                  onClick={() => setTokenCheckModalOpen(true)}
                  className="islamic-button px-6 py-3 rounded-lg shadow-sm"
                >
                  Check Token Status
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#00a651" d="M100,15 L120,52.5 L160,60 L130,90 L140,130 L100,110 L60,130 L70,90 L40,60 L80,52.5 Z" />
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 w-24 h-24 -ml-6 -mb-6 opacity-5">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#d4af37" d="M100,15 L120,52.5 L160,60 L130,90 L140,130 L100,110 L60,130 L70,90 L40,60 L80,52.5 Z" />
                </svg>
              </div>
            </div>
            
            {/* Token Check Modal */}
            {tokenCheckModalOpen && (
              <div 
                className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                role="dialog"
                aria-modal="true"
                aria-labelledby="token-check-title"
              >
                <div 
                  className="bg-[var(--card-bg)] rounded-xl p-6 shadow-lg max-w-md w-full mx-4 relative"
                  onClick={e => e.stopPropagation()}
                >
                  <button 
                    aria-label="Close dialog"
                    onClick={() => {
                      setTokenCheckModalOpen(false);
                      resetTokenCheck();
                    }}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                  >
                    <X size={20} />
                  </button>
                  
                  <h2 id="token-check-title" className="text-xl font-semibold mb-4">Check Token Halal Status</h2>
                  
                  {!tokenCheckResult ? (
                    <div>
                      <p className="text-sm text-gray-600 mb-4">
                        Enter a token address or name to check if it complies with Shariah principles
                      </p>
                      <input
                        type="text"
                        value={tokenAddress}
                        onChange={(e) => setTokenAddress(e.target.value)}
                        placeholder="Token address or name"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md mb-4"
                      />
                      <button
                        onClick={checkTokenStatus}
                        disabled={!tokenAddress.trim()}
                        className="w-full islamic-button px-4 py-2 rounded-md disabled:opacity-50"
                      >
                        Check Status
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center mb-4">
                        <div className={`p-3 rounded-full ${tokenCheckResult.isHalal ? 'bg-[#e6f7ef]' : 'bg-[#fff5f5]'} mr-3`}>
                          {tokenCheckResult.isHalal ? (
                            <Check size={24} className="text-[#00a651]" />
                          ) : (
                            <AlertTriangle size={24} className="text-[#e53e3e]" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{tokenCheckResult.isHalal ? 'Halal' : 'Caution'}</h3>
                          <p className="text-sm text-gray-600">{tokenCheckResult.reason}</p>
                        </div>
                      </div>
                      
                      <div className="bg-[var(--bg-color)] p-4 rounded-md mb-4">
                        <h4 className="font-medium mb-2">Details:</h4>
                        <p className="text-sm">{tokenCheckResult.details}</p>
                      </div>
                      
                      <div className="flex justify-between">
                        <button
                          onClick={resetTokenCheck}
                          className="px-4 py-2 border border-[var(--border-color)] rounded-md"
                        >
                          Check Another
                        </button>
                        <button
                          onClick={() => setTokenCheckModalOpen(false)}
                          className="islamic-button px-4 py-2 rounded-md"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Portfolio Section - Protected */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Your Portfolio</h2>
              <button 
                onClick={() => navigate('/portfolio')}
                className="text-sm text-[#00a651] hover:underline flex items-center"
              >
                View Details <ChevronRight size={16} />
              </button>
            </div>
            
            <ProtectedSection
              fallback={
                <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] transition-colors duration-200 text-center">
                  <h3 className="text-lg font-medium mb-2">Track Your Halal Investments</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Sign in to view and manage your Shariah-compliant portfolio
                  </p>
                  <div className="flex justify-center gap-3">
                    <button 
                      onClick={() => navigate('/login')}
                      className="px-4 py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
                    >
                      Sign In
                    </button>
                    <button 
                      onClick={() => navigate('/signup')}
                      className="px-4 py-2 bg-[#d4af37] text-white rounded-md hover:bg-[#b8860b] transition-colors"
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
              }
            >
              <div className="bg-[var(--card-bg)] rounded-xl p-4 shadow-sm border border-[var(--border-color)] transition-colors duration-200">
                {isLoadingPortfolio ? (
                  <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : portfolioData ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Total Balance</h3>
                      <p className="text-2xl font-bold mt-1">${portfolioData.portfolioValue}</p>
                      <span className="text-xs text-green-500">{portfolioData.tokenBalance} HLC</span>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Staking</h3>
                      <p className="text-2xl font-bold mt-1">{portfolioData.stakingInfo?.staked || '0'} HLC</p>
                      <span className="text-xs text-[#00a651]">{portfolioData.stakingInfo?.rewards || '0'} HLC rewards</span>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Zakat Status</h3>
                      <p className="text-2xl font-bold mt-1">{portfolioData.meetsNisab ? 'Eligible' : 'Not Eligible'}</p>
                      <span className="text-xs text-[#d4af37]">{portfolioData.meetsNisab ? 'Zakat calculation available' : 'Below Nisab threshold'}</span>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Total Balance</h3>
                      <p className="text-2xl font-bold mt-1">$0.00</p>
                      <span className="text-xs text-muted-foreground">Connect wallet to view</span>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Halal Assets</h3>
                      <p className="text-2xl font-bold mt-1">0</p>
                      <span className="text-xs text-[#00a651]">No assets found</span>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-500">Zakat Due</h3>
                      <p className="text-2xl font-bold mt-1">$0.00</p>
                      <span className="text-xs text-[#d4af37]">Not applicable</span>
                    </div>
                  </div>
                )}
              </div>
            </ProtectedSection>
          </section>
          
          {/* Recent Fatwas */}
          <section className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Recent Fatwas</h2>
              <button 
                onClick={() => navigate('/fatwa')}
                className="text-sm text-[#00a651] hover:underline flex items-center"
              >
                View All <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="bg-[var(--card-bg)] rounded-xl p-4 shadow-sm border border-[var(--border-color)] transition-colors duration-200">
              <div className="space-y-4">
                <div className="p-3 border-b border-gray-100">
                  <h3 className="font-medium mb-1">Bitcoin as an Investment</h3>
                  <p className="text-sm text-gray-600 mb-2">Bitcoin is permissible as an investment vehicle as long as it's not used for speculation or gambling purposes.</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Mufti Abdullah • 2 days ago</span>
                    <button 
                      onClick={() => navigate('/fatwa/bitcoin-investment')}
                      className="text-[#00a651] hover:underline"
                    >
                      Read More
                    </button>
                  </div>
                </div>
                
                <div className="p-3">
                  <h3 className="font-medium mb-1">Staking in Proof-of-Stake Cryptocurrencies</h3>
                  <p className="text-sm text-gray-600 mb-2">Staking in PoS cryptocurrencies is generally permissible as it represents a form of partnership rather than interest.</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Mufti Faraz Adam • 1 week ago</span>
                    <button 
                      onClick={() => navigate('/fatwa/staking-pos')}
                      className="text-[#00a651] hover:underline"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ModernDashboardPage;