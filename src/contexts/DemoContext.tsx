"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define the demo user credentials
export const DEMO_CREDENTIALS = {
  username: 'demo_user',
  password: 'tryhalal123'
};

// Define the demo mode types
export type DemoModeType = 'none' | 'guest' | 'credentials';

// Define the walkthrough steps
export type WalkthroughStep = {
  id: string;
  title: string;
  description: string;
  target: string; // CSS selector for the element to highlight
  placement: 'top' | 'bottom' | 'left' | 'right';
  module: 'dashboard' | 'wallet' | 'nft' | 'staking' | 'fatwa' | 'settings';
};

// Define the demo context type
interface DemoContextType {
  isDemoMode: boolean;
  demoModeType: DemoModeType;
  activateDemo: (type: DemoModeType, username?: string, password?: string) => boolean;
  deactivateDemo: () => void;
  isWalkthroughActive: boolean;
  currentStep: number;
  walkthroughSteps: WalkthroughStep[];
  startWalkthrough: (module?: string) => void;
  stopWalkthrough: () => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (stepIndex: number) => void;
  currentStepData: WalkthroughStep | null;
}

// Create the context
const DemoContext = createContext<DemoContextType | undefined>(undefined);

// Define the walkthrough steps for each module
const walkthroughSteps: WalkthroughStep[] = [
  // Dashboard walkthrough
  {
    id: 'dashboard-overview',
    title: 'Dashboard Overview',
    description: 'This is your main dashboard where you can see your portfolio balance and quick actions.',
    target: '.dashboard-overview',
    placement: 'bottom',
    module: 'dashboard'
  },
  {
    id: 'token-list',
    title: 'Halal-Approved Tokens',
    description: 'Browse through our curated list of Shariah-compliant cryptocurrencies.',
    target: '.token-list',
    placement: 'top',
    module: 'dashboard'
  },
  {
    id: 'news-feed',
    title: 'Islamic Finance News',
    description: 'Stay updated with the latest news in Islamic finance and halal cryptocurrencies.',
    target: '.news-feed',
    placement: 'left',
    module: 'dashboard'
  },
  // Wallet walkthrough
  {
    id: 'wallet-balance',
    title: 'Wallet Balance',
    description: 'View your wallet balance and transaction history.',
    target: '.wallet-balance',
    placement: 'bottom',
    module: 'wallet'
  },
  {
    id: 'token-swap',
    title: 'Token Swap',
    description: 'Swap between different halal-approved cryptocurrencies.',
    target: '.token-swap',
    placement: 'top',
    module: 'wallet'
  },
  // NFT walkthrough
  {
    id: 'nft-gallery',
    title: 'NFT Gallery',
    description: 'Browse through Shariah-compliant NFT collections.',
    target: '.nft-gallery',
    placement: 'bottom',
    module: 'nft'
  },
  {
    id: 'nft-details',
    title: 'NFT Details',
    description: 'View detailed information about each NFT including its Shariah certification.',
    target: '.nft-details',
    placement: 'right',
    module: 'nft'
  },
  // Staking walkthrough
  {
    id: 'staking-pools',
    title: 'Staking Pools',
    description: 'Explore halal staking opportunities with different APR rates.',
    target: '.staking-pools',
    placement: 'bottom',
    module: 'staking'
  },
  {
    id: 'staking-rewards',
    title: 'Staking Rewards',
    description: 'Track your staking rewards and estimated earnings.',
    target: '.staking-rewards',
    placement: 'top',
    module: 'staking'
  },
  // Fatwa Centre walkthrough
  {
    id: 'fatwa-rulings',
    title: 'Fatwa Rulings',
    description: 'Access Islamic finance rulings and certifications for cryptocurrencies.',
    target: '.fatwa-rulings',
    placement: 'bottom',
    module: 'fatwa'
  },
  {
    id: 'fatwa-search',
    title: 'Fatwa Search',
    description: 'Search for specific rulings or ask questions about Islamic finance.',
    target: '.fatwa-search',
    placement: 'top',
    module: 'fatwa'
  },
  // Settings walkthrough
  {
    id: 'theme-toggle',
    title: 'Theme Settings',
    description: 'Switch between light and dark mode for your comfort.',
    target: '.theme-toggle',
    placement: 'bottom',
    module: 'settings'
  },
  {
    id: 'language-settings',
    title: 'Language Settings',
    description: 'Change the language to English, Arabic, or Malay.',
    target: '.language-settings',
    placement: 'top',
    module: 'settings'
  }
];

// Create the provider component
export const DemoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [demoModeType, setDemoModeType] = useState<DemoModeType>('none');
  const [isWalkthroughActive, setIsWalkthroughActive] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [activeSteps, setActiveSteps] = useState<WalkthroughStep[]>([]);

  // Check if there's a saved demo session
  useEffect(() => {
    const savedDemoMode = localStorage.getItem('myhalal_demo_mode');
    const savedDemoType = localStorage.getItem('myhalal_demo_type') as DemoModeType;
    
    if (savedDemoMode === 'true' && savedDemoType) {
      setIsDemoMode(true);
      setDemoModeType(savedDemoType);
      
      // Auto-expire demo session after 30 minutes
      const demoStartTime = localStorage.getItem('myhalal_demo_start_time');
      if (demoStartTime) {
        const startTime = parseInt(demoStartTime, 10);
        const currentTime = Date.now();
        const thirtyMinutesInMs = 30 * 60 * 1000;
        
        if (currentTime - startTime > thirtyMinutesInMs) {
          deactivateDemo();
        }
      }
    }
  }, []);

  // Activate demo mode
  const activateDemo = (type: DemoModeType, username?: string, password?: string): boolean => {
    // Validate credentials if using credential mode
    if (type === 'credentials') {
      if (username !== DEMO_CREDENTIALS.username || password !== DEMO_CREDENTIALS.password) {
        return false;
      }
    }
    
    setIsDemoMode(true);
    setDemoModeType(type);
    
    // Save demo mode to localStorage
    localStorage.setItem('myhalal_demo_mode', 'true');
    localStorage.setItem('myhalal_demo_type', type);
    localStorage.setItem('myhalal_demo_start_time', Date.now().toString());
    
    return true;
  };

  // Deactivate demo mode
  const deactivateDemo = () => {
    setIsDemoMode(false);
    setDemoModeType('none');
    setIsWalkthroughActive(false);
    
    // Clear demo mode from localStorage
    localStorage.removeItem('myhalal_demo_mode');
    localStorage.removeItem('myhalal_demo_type');
    localStorage.removeItem('myhalal_demo_start_time');
  };

  // Start walkthrough
  const startWalkthrough = (module?: string) => {
    let steps = walkthroughSteps;
    
    // Filter steps by module if specified
    if (module) {
      steps = walkthroughSteps.filter(step => step.module === module);
    }
    
    setActiveSteps(steps);
    setCurrentStep(0);
    setIsWalkthroughActive(true);
  };

  // Stop walkthrough
  const stopWalkthrough = () => {
    setIsWalkthroughActive(false);
  };

  // Navigate to next step
  const nextStep = () => {
    if (currentStep < activeSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      stopWalkthrough();
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Go to specific step
  const goToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < activeSteps.length) {
      setCurrentStep(stepIndex);
    }
  };

  // Get current step data
  const currentStepData = isWalkthroughActive && activeSteps.length > 0 ? 
    activeSteps[currentStep] : null;

  return (
    <DemoContext.Provider
      value={{
        isDemoMode,
        demoModeType,
        activateDemo,
        deactivateDemo,
        isWalkthroughActive,
        currentStep,
        walkthroughSteps: activeSteps,
        startWalkthrough,
        stopWalkthrough,
        nextStep,
        prevStep,
        goToStep,
        currentStepData
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

// Create the hook to use the context
export const useDemoContext = (): DemoContextType => {
  const context = useContext(DemoContext);
  if (context === undefined) {
    throw new Error('useDemoContext must be used within a DemoProvider');
  }
  return context;
};