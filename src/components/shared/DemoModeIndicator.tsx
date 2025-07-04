"use client";

import React from 'react';
import { useDemoContext } from '../../contexts/DemoContext';
import { AlertTriangle } from 'lucide-react';

export function DemoModeIndicator() {
  const { isDemoMode, demoModeType, startWalkthrough } = useDemoContext();
  
  if (!isDemoMode) {
    return null;
  }
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-amber-50 dark:bg-amber-900/30 border-t border-amber-200 dark:border-amber-800 p-2 z-30">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
          <span className="text-sm text-amber-800 dark:text-amber-300">
            Demo Mode {demoModeType === 'credentials' ? '(Logged in as demo_user)' : '(Guest)'}
          </span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => startWalkthrough()}
            className="text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
          >
            Start Walkthrough
          </button>
          
          <span className="text-xs text-amber-600 dark:text-amber-400">
            Transactions are simulated
          </span>
        </div>
      </div>
    </div>
  );
}