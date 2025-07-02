import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Skeleton } from '../../../components/ui/skeleton';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

// Mock market data (in a real app, this would come from an API)
const marketData = [
  {
    id: 'myhalal',
    name: 'MyHalal',
    symbol: 'MHT',
    price: 2.45,
    change24h: 5.67,
    volume24h: 1250000,
    marketCap: 24500000,
    isHalal: true,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3245.78,
    change24h: -1.23,
    volume24h: 15000000000,
    marketCap: 390000000000,
    isHalal: true,
  },
  {
    id: 'base',
    name: 'Base',
    symbol: 'BASE',
    price: 1.12,
    change24h: 12.34,
    volume24h: 450000000,
    marketCap: 1120000000,
    isHalal: true,
  },
  {
    id: 'halaldefi',
    name: 'HalalDeFi',
    symbol: 'HALAL',
    price: 0.85,
    change24h: 3.45,
    volume24h: 750000,
    marketCap: 8500000,
    isHalal: true,
  },
  {
    id: 'islamicoin',
    name: 'IslamiCoin',
    symbol: 'ISLAMI',
    price: 0.12,
    change24h: -0.56,
    volume24h: 250000,
    marketCap: 1200000,
    isHalal: true,
  },
];

export function MarketOverview() {
  const [isLoading, setIsLoading] = React.useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Overview</CardTitle>
        <CardDescription>Halal-compliant tokens market data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-right py-3 px-4">Price</th>
                <th className="text-right py-3 px-4">24h Change</th>
                <th className="text-right py-3 px-4 hidden md:table-cell">24h Volume</th>
                <th className="text-right py-3 px-4 hidden md:table-cell">Market Cap</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array(5).fill(0).map((_, index) => (
                  <tr key={index} className="border-b">
                    <td className="py-3 px-4"><Skeleton className="h-6 w-24" /></td>
                    <td className="py-3 px-4"><Skeleton className="h-6 w-16 ml-auto" /></td>
                    <td className="py-3 px-4"><Skeleton className="h-6 w-16 ml-auto" /></td>
                    <td className="py-3 px-4 hidden md:table-cell"><Skeleton className="h-6 w-24 ml-auto" /></td>
                    <td className="py-3 px-4 hidden md:table-cell"><Skeleton className="h-6 w-24 ml-auto" /></td>
                  </tr>
                ))
              ) : (
                marketData.map((token) => (
                  <tr key={token.id} className="border-b">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs">
                          {token.symbol.slice(0, 1)}
                        </div>
                        <div>
                          <div className="font-medium">{token.name}</div>
                          <div className="text-xs text-muted-foreground">{token.symbol}</div>
                        </div>
                        {token.isHalal && (
                          <span className="ml-2 px-1.5 py-0.5 text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded">
                            Halal
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      ${token.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className={`flex items-center justify-end ${token.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {token.change24h >= 0 ? (
                          <ArrowUpRight className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(token.change24h).toFixed(2)}%
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right hidden md:table-cell">
                      ${formatLargeNumber(token.volume24h)}
                    </td>
                    <td className="py-3 px-4 text-right hidden md:table-cell">
                      ${formatLargeNumber(token.marketCap)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper function to format large numbers
function formatLargeNumber(num: number): string {
  if (num >= 1e9) {
    return (num / 1e9).toFixed(2) + 'B';
  }
  if (num >= 1e6) {
    return (num / 1e6).toFixed(2) + 'M';
  }
  if (num >= 1e3) {
    return (num / 1e3).toFixed(2) + 'K';
  }
  return num.toString();
}