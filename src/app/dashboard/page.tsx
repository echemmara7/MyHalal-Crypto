"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';
import { useDemoContext } from '../../contexts/DemoContext';
import { DashboardOverview } from '../../features/dashboard/components/DashboardOverview';
import { TokenList } from '../../features/dashboard/components/TokenList';
import { NewsFeed } from '../../features/dashboard/components/NewsFeed';

// Mock data for the dashboard
const mockTokens = [
  {
    id: '1',
    name: 'MyHalal Token',
    symbol: 'MHT',
    price: 2.45,
    change24h: 5.67,
    volume24h: 1245000,
    marketCap: 24500000,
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
    logo: 'https://placehold.co/32x32/8247E5/FFFFFF.png?text=MATIC',
    isHalal: true,
  }
];

const mockNews = [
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
];

export default function Dashboard() {
  const router = useRouter();
  const { isConnected, account, isDemoMode } = useDemoWalletContext();
  const { startWalkthrough } = useDemoContext();

  useEffect(() => {
    if (!isConnected) {
      router.push('/');
    }
    
    // Show walkthrough on first login for demo users
    if (isDemoMode) {
      const hasSeenWalkthrough = localStorage.getItem('myhalal_seen_walkthrough');
      if (!hasSeenWalkthrough) {
        // Short delay to ensure components are mounted
        const timer = setTimeout(() => {
          startWalkthrough('dashboard');
          localStorage.setItem('myhalal_seen_walkthrough', 'true');
        }, 1000);
        
        return () => clearTimeout(timer);
      }
    }
  }, [isConnected, router, isDemoMode, startWalkthrough]);

  if (!isConnected || !account) {
    return null;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Welcome to MyHalal Crypto</h1>
      
      {/* Dashboard Overview */}
      <div className="dashboard-overview">
        <DashboardOverview 
          portfolioBalance="3,245.67" 
          portfolioChange="5.23" 
          changeIsPositive={true} 
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Token List - Takes 2/3 of the space on large screens */}
        <div className="lg:col-span-2 token-list">
          <TokenList tokens={mockTokens} />
        </div>
        
        {/* News Feed - Takes 1/3 of the space on large screens */}
        <div className="news-feed">
          <NewsFeed news={mockNews} />
        </div>
      </div>
    </div>
  );
}