"use client";

import React, { useState } from 'react';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';
import { DEMO_CREDENTIALS } from '../../contexts/DemoContext';

export function DemoLoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { connectDemoWallet, connectGuestWallet } = useDemoWalletContext();
  
  const handleDemoLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const success = await connectDemoWallet(username, password);
      
      if (!success) {
        setError('Invalid demo credentials. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGuestLogin = async () => {
    setError('');
    setIsLoading(true);
    
    try {
      await connectGuestWallet();
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="mt-6 border-t border-gray-100 dark:border-gray-700 pt-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium mb-2">Try Demo Mode</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Experience MyHalal Crypto without connecting a real wallet
        </p>
      </div>
      
      <form onSubmit={handleDemoLogin} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={DEMO_CREDENTIALS.username}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        
        {error && (
          <div className="text-sm text-red-500">{error}</div>
        )}
        
        <div className="flex flex-col space-y-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Logging in...' : 'Login with Demo Credentials'}
          </button>
          
          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={isLoading}
            className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-md transition-colors disabled:opacity-50"
          >
            Continue as Guest
          </button>
        </div>
      </form>
      
      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        <p>Demo credentials: {DEMO_CREDENTIALS.username} / {DEMO_CREDENTIALS.password}</p>
      </div>
    </div>
  );
}