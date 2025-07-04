import React from 'react';
import { Button } from './button';
import { useWalletContext } from '../../contexts/WalletContext';
import { WalletStatus } from '../../types';
import { Loader2, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { SUPPORTED_NETWORKS } from '../../config/networks';

export function WalletConnect() {
  const { account, chainId, isConnecting, isConnected, connectWallet, disconnectWallet, switchNetwork } = useWalletContext();

  // Handle connect click
  const handleConnect = async () => {
    try {
      await connectWallet();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  // Handle disconnect click
  const handleDisconnect = () => {
    disconnectWallet();
  };

  // Handle network switch
  const handleSwitchNetwork = async (chainId: number) => {
    try {
      await switchNetwork(chainId);
    } catch (error) {
      console.error('Failed to switch network:', error);
    }
  };

  // If connecting
  if (isConnecting) {
    return (
      <Button disabled>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Connecting...
      </Button>
    );
  }

  // If connected
  if (isConnected && account) {
    const networkName = chainId && typeof chainId === 'number' && Object.prototype.hasOwnProperty.call(SUPPORTED_NETWORKS, chainId)
      ? SUPPORTED_NETWORKS[chainId as keyof typeof SUPPORTED_NETWORKS].name
      : 'Unknown Network';

    return (
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              {networkName}
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Switch Network</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {Object.entries(SUPPORTED_NETWORKS).map(([chainId, network]) => (
              <DropdownMenuItem
                key={chainId}
                onClick={() => handleSwitchNetwork(Number(chainId))}
                className={Number(chainId) === (chainId || 0) ? 'bg-secondary' : ''}
              >
                {network.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : 'Connected'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Wallet</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(account || '')}>
              Copy Address
            </DropdownMenuItem>
            <DropdownMenuItem>
              <a
                href={chainId && typeof chainId === 'number' ? `${(SUPPORTED_NETWORKS[chainId as keyof typeof SUPPORTED_NETWORKS] || {blockExplorer: '#'}).blockExplorer}/address/${account}` : '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                View on Explorer
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleDisconnect}>
              Disconnect
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  // Not connected
  return (
    <Button onClick={handleConnect}>
      Connect Wallet
    </Button>
  );
}