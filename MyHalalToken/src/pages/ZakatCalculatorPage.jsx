import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Info, ArrowRight, Download, Share2 } from 'lucide-react';
import ProtectedSection from '../components/auth/ProtectedSection';
import UserContent from '../components/auth/UserContent';

const ZakatCalculatorPage = () => {
  const navigate = useNavigate();
  const [assets, setAssets] = useState({
    cash: '',
    gold: '',
    silver: '',
    stocks: '',
    crypto: '',
    realEstate: '',
    business: '',
    other: ''
  });
  
  const [liabilities, setLiabilities] = useState({
    debts: '',
    expenses: '',
    other: ''
  });
  
  const [nisab, setNisab] = useState({
    gold: 4500, // USD value of 87.48g of gold
    silver: 500 // USD value of 612.36g of silver
  });
  
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);
  
  const handleAssetChange = (field, value) => {
    setAssets(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleLiabilityChange = (field, value) => {
    setLiabilities(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const calculateZakat = () => {
    // Convert all values to numbers
    const assetValues = Object.entries(assets).map(([key, value]) => 
      parseFloat(value) || 0
    );
    
    const liabilityValues = Object.entries(liabilities).map(([key, value]) => 
      parseFloat(value) || 0
    );
    
    const totalAssets = assetValues.reduce((sum, value) => sum + value, 0);
    const totalLiabilities = liabilityValues.reduce((sum, value) => sum + value, 0);
    const netWorth = totalAssets - totalLiabilities;
    
    // Check if net worth exceeds nisab threshold
    const exceedsNisab = netWorth > Math.min(nisab.gold, nisab.silver);
    const zakatPayable = exceedsNisab ? netWorth * 0.025 : 0;
    
    setResults({
      totalAssets,
      totalLiabilities,
      netWorth,
      exceedsNisab,
      zakatPayable,
      calculationDate: new Date().toISOString()
    });
    
    setShowResults(true);
  };
  
  const resetCalculator = () => {
    setAssets({
      cash: '',
      gold: '',
      silver: '',
      stocks: '',
      crypto: '',
      realEstate: '',
      business: '',
      other: ''
    });
    
    setLiabilities({
      debts: '',
      expenses: '',
      other: ''
    });
    
    setResults(null);
    setShowResults(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Zakat Calculator</h1>
        <p className="text-gray-600">Calculate your Zakat on crypto and traditional assets according to Islamic principles</p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left column - Calculator */}
        <div className="w-full lg:w-2/3">
          <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] mb-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center">
              <Calculator className="mr-2" size={24} />
              Zakat Calculator
            </h2>
            
            {!showResults ? (
              <div>
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-4">Assets</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Cash (USD)</label>
                      <input
                        type="number"
                        value={assets.cash}
                        onChange={(e) => handleAssetChange('cash', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Gold (USD)</label>
                      <input
                        type="number"
                        value={assets.gold}
                        onChange={(e) => handleAssetChange('gold', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Silver (USD)</label>
                      <input
                        type="number"
                        value={assets.silver}
                        onChange={(e) => handleAssetChange('silver', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Stocks & Investments (USD)</label>
                      <input
                        type="number"
                        value={assets.stocks}
                        onChange={(e) => handleAssetChange('stocks', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Cryptocurrencies (USD)</label>
                      <input
                        type="number"
                        value={assets.crypto}
                        onChange={(e) => handleAssetChange('crypto', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Business Assets (USD)</label>
                      <input
                        type="number"
                        value={assets.business}
                        onChange={(e) => handleAssetChange('business', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Real Estate for Trade (USD)</label>
                      <input
                        type="number"
                        value={assets.realEstate}
                        onChange={(e) => handleAssetChange('realEstate', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Other Assets (USD)</label>
                      <input
                        type="number"
                        value={assets.other}
                        onChange={(e) => handleAssetChange('other', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-lg font-medium mb-4">Liabilities</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Debts (USD)</label>
                      <input
                        type="number"
                        value={liabilities.debts}
                        onChange={(e) => handleLiabilityChange('debts', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Immediate Expenses (USD)</label>
                      <input
                        type="number"
                        value={liabilities.expenses}
                        onChange={(e) => handleLiabilityChange('expenses', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Other Liabilities (USD)</label>
                      <input
                        type="number"
                        value={liabilities.other}
                        onChange={(e) => handleLiabilityChange('other', e.target.value)}
                        placeholder="0.00"
                        className="w-full p-3 border border-[var(--border-color)] rounded-md"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <button
                    onClick={calculateZakat}
                    className="px-6 py-3 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
                  >
                    Calculate Zakat
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-medium mb-4">Zakat Calculation Results</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">Total Assets</div>
                      <div className="text-2xl font-bold">${results.totalAssets.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">Total Liabilities</div>
                      <div className="text-2xl font-bold">${results.totalLiabilities.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">Net Worth</div>
                      <div className="text-2xl font-bold">${results.netWorth.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                    <div className="p-4 border border-[var(--border-color)] rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">Nisab Threshold</div>
                      <div className="text-2xl font-bold">${Math.min(nisab.gold, nisab.silver).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-[#e6f7ef] rounded-lg mb-6">
                    <h4 className="text-xl font-bold text-[#00a651] mb-2">Zakat Payable</h4>
                    <div className="text-3xl font-bold">${results.zakatPayable.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    {!results.exceedsNisab && (
                      <div className="mt-2 text-sm">
                        <span className="font-medium">Note:</span> Your net worth does not exceed the nisab threshold. Zakat is not obligatory.
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-3 justify-center">
                    <button
                      onClick={resetCalculator}
                      className="px-4 py-2 border border-[var(--border-color)] rounded-md"
                    >
                      Recalculate
                    </button>
                    <button
                      className="px-4 py-2 flex items-center bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
                    >
                      <Download size={16} className="mr-2" /> Save Results
                    </button>
                    <button
                      className="px-4 py-2 flex items-center bg-[#d4af37] text-white rounded-md hover:bg-[#b8860b] transition-colors"
                    >
                      <Share2 size={16} className="mr-2" /> Share Results
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Right column - Info */}
        <div className="w-full lg:w-1/3">
          <div className="bg-[var(--card-bg)] rounded-xl p-6 shadow-sm border border-[var(--border-color)] sticky top-20">
            <h2 className="text-xl font-semibold mb-4">About Zakat</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <div className="bg-[#e6f7ef] p-2 rounded-full mr-3 shrink-0">
                  <Info size={16} className="text-[#00a651]" />
                </div>
                <div>
                  <h3 className="font-medium">What is Zakat?</h3>
                  <p className="text-sm text-gray-600">Zakat is one of the five pillars of Islam. It's a form of obligatory charity that serves to purify wealth.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#e6f7ef] p-2 rounded-full mr-3 shrink-0">
                  <Info size={16} className="text-[#00a651]" />
                </div>
                <div>
                  <h3 className="font-medium">Who must pay Zakat?</h3>
                  <p className="text-sm text-gray-600">Muslims whose wealth exceeds the nisab threshold and has been in their possession for one lunar year.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-[#e6f7ef] p-2 rounded-full mr-3 shrink-0">
                  <Info size={16} className="text-[#00a651]" />
                </div>
                <div>
                  <h3 className="font-medium">Zakat on Cryptocurrencies</h3>
                  <p className="text-sm text-gray-600">Cryptocurrencies are considered zakatable assets if held for investment. The rate is 2.5% of their value.</p>
                </div>
              </div>
            </div>
            
            <ProtectedSection
              fallback={
                <div className="text-center p-4 border border-dashed border-[var(--border-color)] rounded-lg mb-4">
                  <h3 className="font-medium mb-2">Save Your Calculations</h3>
                  <p className="text-sm text-gray-500 mb-3">Sign in to save your Zakat calculations and get reminders</p>
                  <div className="flex justify-center gap-2">
                    <button 
                      onClick={() => navigate('/login')}
                      className="px-4 py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors"
                    >
                      Sign In
                    </button>
                  </div>
                </div>
              }
            >
              <div className="border border-[var(--border-color)] rounded-lg p-4 mb-4">
                <h3 className="font-medium mb-2">Your Zakat History</h3>
                <p className="text-sm text-gray-600 mb-3">Track your Zakat payments over time</p>
                <button 
                  className="w-full py-2 bg-[#00a651] text-white rounded-md hover:bg-[#008a44] transition-colors flex items-center justify-center"
                >
                  View History <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            </ProtectedSection>
            
            <div className="p-4 bg-[var(--bg-color)] rounded-lg">
              <h3 className="font-medium mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">
                For questions about Zakat calculation, consult with our Shariah advisors.
              </p>
              <button 
                onClick={() => navigate('/fatwa')}
                className="text-sm text-[#00a651] hover:underline"
              >
                Visit Fatwa Centre
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZakatCalculatorPage;