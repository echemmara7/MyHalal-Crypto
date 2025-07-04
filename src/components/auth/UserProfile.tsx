"use client";

import React from 'react';
import { useUser, useClerk } from '@clerk/nextjs';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';
import { Button } from '../ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '../ui/dropdown-menu';
import { User, Settings, LogOut, Copy, ExternalLink, Shield, HelpCircle } from 'lucide-react';
import { useDemoContext } from '../../contexts/DemoContext';

export function UserProfile() {
  const { user, isSignedIn } = useUser();
  const { signOut } = useClerk();
  const { account, isConnected, disconnectWallet, isDemoMode } = useDemoWalletContext();
  const { startWalkthrough } = useDemoContext();
  
  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      // You could add a toast notification here
    }
  };
  
  const viewOnExplorer = () => {
    if (account) {
      window.open(`https://etherscan.io/address/${account}`, '_blank');
    }
  };

  const handleSignOut = () => {
    signOut();
  };

  const handleDisconnect = () => {
    disconnectWallet();
  };

  // If not signed in with Clerk and not connected with wallet, return null
  if (!isSignedIn && !isConnected) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 border-green-100 dark:border-green-900/30">
          <div className="h-6 w-6 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
            {isSignedIn && user?.imageUrl ? (
              <img src={user.imageUrl} alt={user.fullName || 'User'} className="h-6 w-6 rounded-full" />
            ) : (
              <User className="h-4 w-4 text-green-600 dark:text-green-400" />
            )}
          </div>
          <span className="hidden md:inline">
            {isSignedIn ? (user?.fullName || user?.username || 'User') : (account ? `${account.slice(0, 6)}...${account.slice(-4)}` : '')}
          </span>
          <span className="inline md:hidden">
            {isSignedIn ? (user?.firstName || user?.username?.charAt(0) || 'U') : (account ? `${account.slice(0, 4)}...` : '')}
          </span>
          {isDemoMode && (
            <span className="h-2 w-2 rounded-full bg-amber-500"></span>
          )}
          {!isDemoMode && (
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          My Account
          {isDemoMode && (
            <span className="ml-2 demo-mode-badge">Demo</span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {isSignedIn && (
          <>
            <DropdownMenuItem asChild>
              <a href="/profile">
                <User className="mr-2 h-4 w-4" />
                <span>My Profile</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        
        {isConnected && (
          <>
            <DropdownMenuItem onClick={copyAddress} className="cursor-pointer">
              <Copy className="mr-2 h-4 w-4" />
              <span>Copy Address</span>
            </DropdownMenuItem>
            {!isDemoMode && (
              <DropdownMenuItem onClick={viewOnExplorer} className="cursor-pointer">
                <ExternalLink className="mr-2 h-4 w-4" />
                <span>View on Explorer</span>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
          </>
        )}
        
        {isDemoMode && (
          <DropdownMenuItem onClick={() => startWalkthrough()} className="cursor-pointer">
            <HelpCircle className="mr-2 h-4 w-4" />
            <span>Start Walkthrough</span>
          </DropdownMenuItem>
        )}
        
        <DropdownMenuItem asChild>
          <a href="/compliance">
            <Shield className="mr-2 h-4 w-4" />
            <span>Compliance Status</span>
          </a>
        </DropdownMenuItem>
        
        <DropdownMenuItem asChild>
          <a href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </a>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        {isSignedIn && (
          <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-red-500 hover:text-red-500 focus:text-red-500">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Sign Out</span>
          </DropdownMenuItem>
        )}
        
        {isConnected && (
          <DropdownMenuItem onClick={handleDisconnect} className="cursor-pointer text-red-500 hover:text-red-500 focus:text-red-500">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Disconnect Wallet</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}