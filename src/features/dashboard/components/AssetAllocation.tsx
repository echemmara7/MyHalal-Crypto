import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { useTokenContext } from '../../../contexts/TokenContext';
import { Skeleton } from '../../../components/ui/skeleton';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export function AssetAllocation() {
  const { userTokens, isLoading } = useTokenContext();
  
  // Calculate total value
  const totalValue = userTokens.reduce((sum, token) => {
    return sum + (parseFloat(token.balanceUsd || '0'));
  }, 0);
  
  // Prepare data for pie chart
  const chartData = userTokens.map(token => ({
    name: token.token.symbol,
    value: parseFloat(token.balanceUsd || '0'),
    color: getTokenColor(token.token.symbol),
  }));
  
  // If no tokens or total value is 0, add placeholder
  if (chartData.length === 0 || totalValue === 0) {
    chartData.push({
      name: 'No Assets',
      value: 1,
      color: '#64748b',
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Asset Allocation</CardTitle>
        <CardDescription>Distribution of your portfolio</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                  labelFormatter={(name) => `${name}`}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
        
        {/* Asset List */}
        <div className="mt-4 space-y-2">
          {userTokens.map(token => (
            <div key={token.token.address} className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: getTokenColor(token.token.symbol) }}
                />
                <span>{token.token.symbol}</span>
              </div>
              <div className="text-right">
                <span>
                  {token.balanceUsd 
                    ? `$${parseFloat(token.balanceUsd).toLocaleString()}`
                    : `${parseFloat(token.balance).toLocaleString()} ${token.token.symbol}`
                  }
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Helper function to get a color based on token symbol
function getTokenColor(symbol: string): string {
  const colors = [
    '#3b82f6', // blue
    '#10b981', // green
    '#f59e0b', // amber
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#06b6d4', // cyan
    '#f43f5e', // rose
    '#84cc16', // lime
    '#6366f1', // indigo
    '#14b8a6', // teal
  ];
  
  // Simple hash function to get consistent colors for the same symbol
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) {
    hash = symbol.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
}