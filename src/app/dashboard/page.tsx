import React from 'react';
import { Metadata } from 'next';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PortfolioOverview } from '../../features/dashboard/components/PortfolioOverview';
import { AssetAllocation } from '../../features/dashboard/components/AssetAllocation';
import { RecentActivity } from '../../features/dashboard/components/RecentActivity';
import { StakingOverview } from '../../features/staking/components/StakingOverview';
import { MarketOverview } from '../../features/dashboard/components/MarketOverview';
import { ZakatSummary } from '../../features/zakat/components/ZakatSummary';

export const metadata: Metadata = {
  title: 'MyHalal Crypto | Dashboard',
  description: 'Your personal dashboard for managing halal crypto assets',
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <PortfolioOverview />
        </div>
        <div>
          <ZakatSummary />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <AssetAllocation />
        <StakingOverview />
      </div>
      
      <div className="mt-6">
        <MarketOverview />
      </div>
      
      <div className="mt-6">
        <RecentActivity />
      </div>
    </DashboardLayout>
  );
}