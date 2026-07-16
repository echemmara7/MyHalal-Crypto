"use client";

import React from 'react';
import { Wallet, TrendingUp, Coins, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface DashboardOverviewProps {
  portfolioBalance: string;
  portfolioChange: string;
  changeIsPositive: boolean;
}

export function DashboardOverview({ 
  portfolioBalance, 
  portfolioChange, 
  changeIsPositive 
}: DashboardOverviewProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Portfolio Balance Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Portfolio Balance</h3>
          <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2 py-1 rounded-full">
            Halal
          </span>
        </div>
        <div className="mb-2">
          <span className="text-3xl font-bold">${portfolioBalance}</span>
        </div>
        <div className={`flex items-center text-sm ${changeIsPositive ? 'text-green-500' : 'text-red-500'}`}>
          <span>{changeIsPositive ? '↑' : '↓'} {portfolioChange}% (24h)</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-2">
          <Link href="/swap" className="flex flex-col items-center justify-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
            <Coins className="h-6 w-6 text-green-600 dark:text-green-400 mb-1" />
            <span className="text-xs font-medium">Swap</span>
          </Link>
          <Link href="/staking" className="flex flex-col items-center justify-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
            <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400 mb-1" />
            <span className="text-xs font-medium">Stake</span>
          </Link>
          <Link href="/zakat" className="flex flex-col items-center justify-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
            <Wallet className="h-6 w-6 text-green-600 dark:text-green-400 mb-1" />
            <span className="text-xs font-medium">Zakat</span>
          </Link>
        </div>
      </div>

      {/* Halal Compliance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">Halal Compliance</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">Your portfolio is 100% Shariah-compliant</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Last verified: Today</p>
          </div>
          <Link href="/compliance" className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300">
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}