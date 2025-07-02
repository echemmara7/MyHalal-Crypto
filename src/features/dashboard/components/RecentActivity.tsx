import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { useWalletContext } from '../../../contexts/WalletContext';
import { Skeleton } from '../../../components/ui/skeleton';
import { formatDistanceToNow } from 'date-fns';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Repeat, 
  Lock, 
  Unlock, 
  Award, 
  ExternalLink 
} from 'lucide-react';
import { Transaction, TransactionStatus } from '../../../types';
import { SUPPORTED_NETWORKS } from '../../../config/networks';

export function RecentActivity() {
  const { transactions, wallet } = useWalletContext();
  const [isLoading, setIsLoading] = React.useState(false);

  // Sort transactions by timestamp (newest first)
  const sortedTransactions = [...transactions].sort((a, b) => b.timestamp - a.timestamp);
  
  // Take only the most recent 5 transactions
  const recentTransactions = sortedTransactions.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest transactions</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        ) : recentTransactions.length > 0 ? (
          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No recent transactions</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TransactionItem({ transaction }: { transaction: Transaction }) {
  const { type, status, timestamp, hash, chainId } = transaction;
  
  // Get explorer URL
  const explorerUrl = chainId && SUPPORTED_NETWORKS[chainId]
    ? `${SUPPORTED_NETWORKS[chainId].blockExplorer}/tx/${hash}`
    : '#';
  
  // Format time
  const timeAgo = formatDistanceToNow(new Date(timestamp * 1000), { addSuffix: true });
  
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ${getBackgroundColor(type)}`}>
          {getIcon(type)}
        </div>
        <div>
          <p className="font-medium">{getTransactionLabel(type)}</p>
          <p className="text-sm text-muted-foreground">{timeAgo}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className={getStatusColor(status)}>
          {status === TransactionStatus.PENDING ? 'Pending' : 
           status === TransactionStatus.CONFIRMED ? 'Confirmed' : 'Failed'}
        </span>
        <a 
          href={explorerUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

// Helper functions
function getIcon(type: string) {
  switch (type) {
    case 'transfer':
      return <ArrowUpRight className="h-4 w-4" />;
    case 'receive':
      return <ArrowDownLeft className="h-4 w-4" />;
    case 'swap':
      return <Repeat className="h-4 w-4" />;
    case 'stake':
      return <Lock className="h-4 w-4" />;
    case 'unstake':
      return <Unlock className="h-4 w-4" />;
    case 'claim':
      return <Award className="h-4 w-4" />;
    default:
      return <ArrowUpRight className="h-4 w-4" />;
  }
}

function getBackgroundColor(type: string) {
  switch (type) {
    case 'transfer':
      return 'bg-orange-100 dark:bg-orange-900/20';
    case 'receive':
      return 'bg-green-100 dark:bg-green-900/20';
    case 'swap':
      return 'bg-blue-100 dark:bg-blue-900/20';
    case 'stake':
      return 'bg-purple-100 dark:bg-purple-900/20';
    case 'unstake':
      return 'bg-yellow-100 dark:bg-yellow-900/20';
    case 'claim':
      return 'bg-pink-100 dark:bg-pink-900/20';
    default:
      return 'bg-gray-100 dark:bg-gray-800';
  }
}

function getTransactionLabel(type: string) {
  switch (type) {
    case 'transfer':
      return 'Sent Tokens';
    case 'receive':
      return 'Received Tokens';
    case 'swap':
      return 'Swapped Tokens';
    case 'stake':
      return 'Staked Tokens';
    case 'unstake':
      return 'Unstaked Tokens';
    case 'claim':
      return 'Claimed Rewards';
    case 'bridge':
      return 'Bridged Tokens';
    case 'approve':
      return 'Approved Tokens';
    default:
      return 'Transaction';
  }
}

function getStatusColor(status: TransactionStatus) {
  switch (status) {
    case TransactionStatus.PENDING:
      return 'text-yellow-500';
    case TransactionStatus.CONFIRMED:
      return 'text-green-500';
    case TransactionStatus.FAILED:
      return 'text-red-500';
    default:
      return 'text-muted-foreground';
  }
}