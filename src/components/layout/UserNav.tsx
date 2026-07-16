"use client"

import React from 'react';
import { Button } from '../ui/button';
import { useWalletContext } from '../../contexts/WalletContext';

export function UserNav() {
  const { account, isConnected, connectWallet, disconnectWallet } = useWalletContext();

  return (
    <div className="flex items-center gap-2">
      {isConnected && account ? (
        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-sm">
            {account.slice(0, 6)}...{account.slice(-4)}
          </span>
          <Button variant="outline" size="sm" onClick={disconnectWallet}>
            Disconnect
          </Button>
        </div>
      ) : (
        <Button onClick={connectWallet}>Connect Wallet</Button>
      )}
    </div>
  );
}