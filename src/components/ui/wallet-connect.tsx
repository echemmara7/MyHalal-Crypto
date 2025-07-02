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
  const { wallet, isConnecting, isConnected, connect, disconnect, switchNetwork } = useWalletContext();

  // Handle connect click
  const handleConnect = async () => {
    try {
      await connect();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  // Handle disconnect click
  const handleDisconnect = () => {
    disconnect();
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
  if (isConnected) {
    const networkName = wallet.chainId && SUPPORTED_NETWORKS[wallet.chainId]
      ? SUPPORTED_NETWORKS[wallet.chainId].name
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
                className={Number(chainId) === wallet.chainId ? 'bg-secondary' : ''}
              >
                {network.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              {wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'Connected'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Wallet</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(wallet.address || '')}>
              Copy Address
            </DropdownMenuItem>
            <DropdownMenuItem>
              <a
                href={`${SUPPORTED_NETWORKS[wallet.chainId]?.blockExplorer}/address/${wallet.address}`}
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