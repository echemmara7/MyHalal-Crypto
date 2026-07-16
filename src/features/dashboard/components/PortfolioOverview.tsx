import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { useTokenContext } from '../../../contexts/TokenContext';
import { useWalletContext } from '../../../contexts/WalletContext';
import { Skeleton } from '../../../components/ui/skeleton';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

export function PortfolioOverview() {
  const { userTokens, isLoading } = useTokenContext();
  const { wallet } = useWalletContext();
  
  // Calculate total portfolio value
  const totalValue = userTokens.reduce((sum, token) => {
    return sum + (parseFloat(token.balanceUsd || '0'));
  }, 0);
  
  // Mock data for portfolio change (in a real app, this would come from an API)
  const portfolioChange = {
    percentage: 5.23,
    value: totalValue * 0.0523,
    isPositive: true,
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>Your crypto asset summary</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Total Value */}
          <div>
            <p className="text-sm text-muted-foreground">Total Value</p>
            {isLoading ? (
              <Skeleton className="h-10 w-40 mt-1" />
            ) : (
              <div className="flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight">
                  ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
                <div className={`flex items-center text-sm ${portfolioChange.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {portfolioChange.isPositive ? (
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 mr-1" />
                  )}
                  <span>{portfolioChange.percentage.toFixed(2)}%</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Wallet Info */}
          <div className="flex items-center gap-2 text-sm">
            <Wallet className="h-4 w-4" />
            <span className="text-muted-foreground">Connected Wallet:</span>
            <span className="font-mono">
              {wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'Not connected'}
            </span>
          </div>
          
          {/* Assets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isLoading ? (
              <>
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </>
            ) : userTokens.length > 0 ? (
              userTokens.map((tokenBalance) => (
                <div 
                  key={tokenBalance.token.address} 
                  className="bg-secondary/50 rounded-lg p-4 flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    {tokenBalance.token.logoURI ? (
                      <img 
                        src={tokenBalance.token.logoURI} 
                        alt={tokenBalance.token.symbol} 
                        className="h-10 w-10 rounded-full"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                        {tokenBalance.token.symbol.slice(0, 2)}
                      </div>
                    )}
                    <div>
                      <p className="font-medium">{tokenBalance.token.name}</p>
                      <p className="text-sm text-muted-foreground">{tokenBalance.token.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{parseFloat(tokenBalance.balance).toLocaleString()}</p>
                    {tokenBalance.balanceUsd && (
                      <p className="text-sm text-muted-foreground">
                        ${parseFloat(tokenBalance.balanceUsd).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 bg-secondary/50 rounded-lg p-6 text-center">
                <p>No tokens in your portfolio</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}