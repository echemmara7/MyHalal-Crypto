"use client";

import React, { useState, useEffect } from 'react';
import { useDemoContext } from '../../contexts/DemoContext';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';
import { X } from 'lucide-react';

export function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDemoMode, demoModeType, startWalkthrough } = useDemoContext();
  const { account } = useDemoWalletContext();
  
  useEffect(() => {
    // Show welcome modal for first-time demo users
    if (isDemoMode && account) {
      const hasSeenWelcome = localStorage.getItem('myhalal_seen_welcome');
      if (!hasSeenWelcome) {
        setIsOpen(true);
      }
    }
  }, [isDemoMode, account]);
  
  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('myhalal_seen_welcome', 'true');
  };
  
  const handleStartWalkthrough = () => {
    handleClose();
    startWalkthrough();
  };
  
  if (!isOpen) {
    return null;
  }
  
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={handleClose} />
      
      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 max-w-md w-full z-50">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <X className="h-5 w-5" />
        </button>
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="h-16 w-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-600 dark:text-green-400 text-xl font-bold">MH</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Welcome to MyHalal Crypto</h2>
          <p className="text-gray-500 dark:text-gray-400">
            You are currently in {demoModeType === 'credentials' ? 'demo mode' : 'guest mode'}
          </p>
        </div>
        
        {/* Content */}
        <div className="space-y-4 mb-6">
          <p>
            This is a simulated environment where you can explore the platform's features without connecting a real wallet or making actual transactions.
          </p>
          
          <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
            <p className="text-sm text-amber-800 dark:text-amber-300">
              All actions in demo mode are simulated and do not interact with any blockchain.
            </p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex flex-col space-y-3">
          <button
            onClick={handleStartWalkthrough}
            className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
          >
            Start Guided Walkthrough
          </button>
          
          <button
            onClick={handleClose}
            className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-lg transition-colors"
          >
            Explore on My Own
          </button>
        </div>
      </div>
    </>
  );
}