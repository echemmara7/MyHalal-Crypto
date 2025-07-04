"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  logo: string;
  isHalal: boolean;
}

interface TokenListProps {
  tokens: Token[];
}

export function TokenList({ tokens }: TokenListProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-6 pb-3">
        <h3 className="text-lg font-medium">Halal-Approved Tokens</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Shariah-compliant cryptocurrencies</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
              <th className="px-6 py-3 text-left">Token</th>
              <th className="px-6 py-3 text-right">Price</th>
              <th className="px-6 py-3 text-right">24h Change</th>
              <th className="px-6 py-3 text-right hidden md:table-cell">Market Cap</th>
              <th className="px-6 py-3 text-right hidden lg:table-cell">Volume (24h)</th>
              <th className="px-6 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token) => (
              <tr key={token.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-700 mr-3 flex-shrink-0">
                      <Image src={token.logo} alt={token.name} width={32} height={32} />
                    </div>
                    <div>
                      <div className="font-medium">{token.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{token.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-medium">
                  ${token.price.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={`flex items-center justify-end ${token.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {token.change24h >= 0 ? (
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 mr-1" />
                    )}
                    {Math.abs(token.change24h).toFixed(2)}%
                  </div>
                </td>
                <td className="px-6 py-4 text-right hidden md:table-cell">
                  ${token.marketCap.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-right hidden lg:table-cell">
                  ${token.volume24h.toLocaleString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center">
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs px-2 py-1 rounded-full">
                      Halal
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}