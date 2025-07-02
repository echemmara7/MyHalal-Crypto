import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { useWalletContext } from '../../../contexts/WalletContext';
import { useNamedContract } from '../../../hooks/useContract';
import { ethers } from 'ethers';
import { Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export function ZakatSummary() {
  const { wallet, isConnected } = useWalletContext();
  const [zakatData, setZakatData] = useState<{
    zakatDue: string;
    isEligible: boolean;
    nextDueDate?: Date;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get zakat calculator contract
  const zakatContract = useNamedContract(
    'ZakatCalculator',
    wallet.chainId,
    null
  );

  // Fetch zakat data
  useEffect(() => {
    const fetchZakatData = async () => {
      if (!isConnected || !wallet.address || !zakatContract) {
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        // Calculate zakat
        const result = await zakatContract.calculateZakat(wallet.address, null);
        
        // Get zakat history to determine next due date
        const history = await zakatContract.getZakatHistory(wallet.address, null);
        
        // Format data
        setZakatData({
          zakatDue: ethers.formatEther(result.zakatDue),
          isEligible: result.isEligible,
          nextDueDate: history.nextDue > 0 ? new Date(Number(history.nextDue) * 1000) : undefined,
        });
      } catch (err) {
        console.error('Error fetching zakat data:', err);
        setError('Failed to calculate Zakat. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchZakatData();
  }, [isConnected, wallet.address, zakatContract]);

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Zakat Calculator</CardTitle>
          <CardDescription>Calculate your Islamic obligation on crypto assets</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-6">
          <p>Connect your wallet to calculate Zakat</p>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Zakat Calculator</CardTitle>
          <CardDescription>Calculating your Zakat obligation</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Zakat Calculator</CardTitle>
          <CardDescription>Error calculating Zakat</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-6 text-center">
          <AlertCircle className="h-8 w-8 text-destructive mb-2" />
          <p>{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Zakat Calculator</CardTitle>
        <CardDescription>Your Islamic obligation on crypto assets</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {zakatData?.isEligible ? (
            <>
              <div className="text-center py-2">
                <p className="text-sm text-muted-foreground">Zakat Due</p>
                <p className="text-3xl font-bold">
                  {parseFloat(zakatData.zakatDue).toLocaleString()} MHT
                </p>
                {zakatData.nextDueDate && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Due by {zakatData.nextDueDate.toLocaleDateString()}
                  </p>
                )}
              </div>
              
              <div className="bg-secondary/50 rounded-lg p-3 text-sm">
                <p>
                  Zakat is calculated at 2.5% of your eligible assets that exceed the nisab threshold
                  and have been in your possession for a full lunar year.
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <p>You are not eligible for Zakat at this time</p>
              <p className="text-sm text-muted-foreground mt-2">
                Your assets do not exceed the nisab threshold or have not been held for a full lunar year.
              </p>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" asChild>
          <Link href="/zakat">
            {zakatData?.isEligible ? 'Pay Zakat' : 'View Details'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}