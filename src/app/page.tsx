"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { useDemoWalletContext } from '../contexts/DemoWalletContext';
import { DemoLoginForm } from '../components/auth/DemoLoginForm';
import { AuthHeader } from '../components/layout/AuthHeader';

export default function HomePage() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const { connectWallet, isConnected } = useDemoWalletContext();

  useEffect(() => {
    if (isSignedIn || isConnected) {
      router.push('/dashboard');
    }
  }, [isSignedIn, isConnected, router]);

  const handleConnectWallet = async () => {
    await connectWallet();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <AuthHeader />
      
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <div className="mb-6 text-center">
            {/* Logo */}
            <div className="h-20 w-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 dark:text-green-400 text-2xl font-bold">MH</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">MyHalal Crypto</h1>
            <p className="text-gray-500 dark:text-gray-400">Shariah-compliant cryptocurrency platform</p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <p className="text-sm">
                Access the world's first fully Shariah-compliant cryptocurrency platform.
              </p>
            </div>
            
            <button
              onClick={handleConnectWallet}
              className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 font-medium rounded-lg transition-colors"
            >
              Connect Wallet
            </button>
            
            <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
              <p>By connecting, you agree to our <a href="#" className="text-green-600 dark:text-green-400 hover:underline">Terms of Service</a> and <a href="#" className="text-green-600 dark:text-green-400 hover:underline">Privacy Policy</a></p>
            </div>
          </div>
          
          {/* Demo Login Form */}
          <DemoLoginForm />
        </div>
      </main>
    </div>
  );
}