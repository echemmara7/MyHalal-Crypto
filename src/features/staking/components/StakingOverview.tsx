import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Progress } from '../../../components/ui/progress';
import { useStakingContext } from '../../../contexts/StakingContext';
import { formatDistanceToNow } from 'date-fns';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export function StakingOverview() {
  const { userStake, stakingTiers, isLoading } = useStakingContext();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Staking</CardTitle>
          <CardDescription>Your staking positions</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  if (!userStake || !userStake.isActive) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Staking</CardTitle>
          <CardDescription>Start earning rewards by staking your tokens</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <p className="mb-4">You don't have any active staking positions</p>
          <Button asChild>
            <Link href="/staking">Start Staking</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Find the current tier
  const currentTier = stakingTiers.find(tier => tier.id === userStake.tier);
  
  // Calculate time until unlock
  const unlockDate = userStake.unlockDate;
  const unlockTimeFormatted = unlockDate 
    ? formatDistanceToNow(unlockDate, { addSuffix: true })
    : 'Unknown';
  
  // Calculate progress to unlock
  const totalLockTime = parseInt(currentTier?.period || '0');
  const elapsedTime = Math.max(0, Date.now() / 1000 - userStake.stakingTimestamp);
  const unlockProgress = Math.min(100, (elapsedTime / totalLockTime) * 100);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Staking</CardTitle>
        <CardDescription>Your active staking position</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Staked Amount</span>
            <span className="font-medium">{parseFloat(userStake.amount).toLocaleString()} MHT</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tier</span>
            <span className="font-medium">{currentTier?.name || `Tier ${userStake.tier}`}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">APY</span>
            <span className="font-medium">{currentTier?.apy || '0'}%</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pending Rewards</span>
            <span className="font-medium text-green-500">{parseFloat(userStake.pendingRewards).toLocaleString()} MHT</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Unlock {unlockTimeFormatted}</span>
              <span>{Math.round(unlockProgress)}%</span>
            </div>
            <Progress value={unlockProgress} />
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" asChild>
          <Link href="/staking">Manage</Link>
        </Button>
        <Button disabled={parseFloat(userStake.pendingRewards) <= 0}>
          Claim Rewards
        </Button>
      </CardFooter>
    </Card>
  );
}