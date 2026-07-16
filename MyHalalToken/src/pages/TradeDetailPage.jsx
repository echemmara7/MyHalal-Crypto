import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Clock, Info, AlertTriangle } from 'lucide-react';
import ProtectedSection from '../components/auth/ProtectedSection';
import UserContent from '../components/auth/UserContent';

const TradeDetailPage = () => {
  const navigate = useNavigate();
  const { symbol } = useParams();
  const [amount, setAmount] = useState('');
  const [tradeType, setTradeType] = useState('buy');
  
  // Mock data
  const tokenData = {
    name: symbol || 'Bitcoin',
    symbol: symbol || 'BTC',
    price: '$67,245.32',
    change: '+2.4%',
    isPositive: true,
    isHalal: true,
    volume: '$1.2B',
    marketCap: '$1.3T',
    description: 'Bitcoin is a decentralized digital currency that can be transferred on the peer-to-peer bitcoin network.',
    chart: 'https://via.placeholder.com/800x400?text=Price+Chart',
  };

  const handleTrade = () => {
    alert(`${tradeType.toUpperCase()} order for ${amount} ${tokenData.symbol} submitted!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={() => navigate('/trade')}
        className="flex items-center text-sm text-[#00a651] mb-6"
      >
        <ArrowLeft size={16} className="mr-1" /> Back to Market
      </button>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left column - Token info */}
        <div className="w-full lg:w-2/3">
          <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold">{tokenData.name}</h1>
                <span className="text-gray-500">{tokenData.symbol}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-2xl font-bold">{tokenData.price}</span>
                <span className={`flex items-center ${tokenData.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {tokenData.isPositive ? <TrendingUp size={16} className="mr-1" /> : <TrendingDown size={16} className="mr-1" />}
                  {tokenData.change}
                </span>
              </div>
            </div>
            
            <div className="mb-6">
              <img src={tokenData.chart} alt="Price chart" className="w-full rounded-lg" />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-3 bg-[var(--bg-color)] rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Volume (24h)</div>
                <div className="font-semibold">{tokenData.volume}</div>
              </div>
              <div className="p-3 bg-[var(--bg-color)] rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Market Cap</div>
                <div className="font-semibold">{tokenData.marketCap}</div>
              </div>
              <div className="p-3 bg-[var(--bg-color)] rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Halal Status</div>
                <div className="font-semibold text-[#00a651]">{tokenData.isHalal ? 'Halal' : 'Caution'}</div>
              </div>
              <div className="p-3 bg-[var(--bg-color)] rounded-lg">
                <div className="text-sm text-gray-500 mb-1">Last Updated</div>
                <div className="font-semibold">Just now</div>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold mb-2">About {tokenData.name}</h2>
              <p className="text-gray-600">{tokenData.description}</p>
            </div>
          </div>
          
          <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)]">
            <h2 className="text-lg font-semibold mb-4">Shariah Compliance Analysis</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-[#e6f7ef] p-2 rounded-full mr-3">
                  <Info size={16} className="text-[#00a651]" />
                </div>
                <div>
                  <h3 className="font-medium">Business Activity</h3>
                  <p className="text-sm text-gray-600">The token's underlying business activities are permissible under Shariah law.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#e6f7ef] p-2 rounded-full mr-3">
                  <Info size={16} className="text-[#00a651]" />
                </div>
                <div>
                  <h3 className="font-medium">Financial Ratios</h3>
                  <p className="text-sm text-gray-600">The project maintains acceptable debt and interest-bearing securities ratios.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#fff5f5] p-2 rounded-full mr-3">
                  <AlertTriangle size={16} className="text-[#e53e3e]" />
                </div>
                <div>
                  <h3 className="font-medium">Volatility Concerns</h3>
                  <p className="text-sm text-gray-600">High price volatility may raise concerns about speculation (maysir). Exercise caution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right column - Trade form */}
        <div className="w-full lg:w-1/3">
          <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] sticky top-20">
            <h2 className="text-lg font-semibold mb-4">Trade {tokenData.symbol}</h2>
            
            <ProtectedSection
              fallback={
                <div className="text-center p-4 border border-dashed border-[var(--border-color)] rounded-lg mb-4">
                  <p className="text-sm text-gray-500 mb-3">Sign in to trade {tokenData.symbol}</p>
                  <div className="flex justify-center gap-2">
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
              <div className="mb-4">
                <div className="flex border border-[var(--border-color)] rounded-lg overflow-hidden mb-4">
                  <button 
                    className={`flex-1 py-2 text-center ${tradeType === 'buy' ? 'bg-[#00a651] text-white' : 'bg-[var(--bg-color)]'}`}
                    onClick={() => setTradeType('buy')}
                  >
                    Buy
                  </button>
                  <button 
                    className={`flex-1 py-2 text-center ${tradeType === 'sell' ? 'bg-[#e53e3e] text-white' : 'bg-[var(--bg-color)]'}`}
                    onClick={() => setTradeType('sell')}
                  >
                    Sell
                  </button>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Amount</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full p-3 border border-[var(--border-color)] rounded-md pl-10"
                    />
                    <DollarSign size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Estimated {tradeType === 'buy' ? 'Cost' : 'Receive'}</label>
                  <div className="p-3 bg-[var(--bg-color)] rounded-md">
                    {amount ? `$${(parseFloat(amount) * 67245.32).toLocaleString('en-US', { maximumFractionDigits: 2 })}` : '$0.00'}
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-500 mb-1">
                    <span>Transaction Fee</span>
                    <span>0.1%</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Processing Time</span>
                    <span className="flex items-center">
                      <Clock size={14} className="mr-1" /> ~2 minutes
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={handleTrade}
                  disabled={!amount}
                  className={`w-full py-3 rounded-md font-medium ${
                    tradeType === 'buy' 
                      ? 'bg-[#00a651] hover:bg-[#008a44] text-white' 
                      : 'bg-[#e53e3e] hover:bg-[#c53030] text-white'
                  } disabled:opacity-50`}
                >
                  {tradeType === 'buy' ? 'Buy' : 'Sell'} {tokenData.symbol}
                </button>
              </div>
            </ProtectedSection>
            
            <div className="p-4 bg-[var(--bg-color)] rounded-lg">
              <h3 className="font-medium mb-2">Shariah Notice</h3>
              <p className="text-sm text-gray-600">
                Trading cryptocurrencies should be for investment purposes, not for speculation or gambling. 
                Always conduct proper research and invest responsibly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradeDetailPage;