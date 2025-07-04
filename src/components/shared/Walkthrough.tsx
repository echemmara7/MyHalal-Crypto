"use client";

import React, { useEffect, useState } from 'react';
import { useDemoContext, WalkthroughStep } from '../../contexts/DemoContext';
import { X, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

export function Walkthrough() {
  const { 
    isWalkthroughActive, 
    currentStep, 
    walkthroughSteps, 
    currentStepData,
    nextStep, 
    prevStep, 
    stopWalkthrough,
    startWalkthrough
  } = useDemoContext();
  
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  
  // Find and highlight the target element
  useEffect(() => {
    if (isWalkthroughActive && currentStepData) {
      const element = document.querySelector(currentStepData.target) as HTMLElement;
      
      if (element) {
        setTargetElement(element);
        
        // Add highlight class to the element
        element.classList.add('walkthrough-highlight');
        
        // Calculate tooltip position
        const rect = element.getBoundingClientRect();
        const placement = currentStepData.placement;
        
        let top = 0;
        let left = 0;
        
        switch (placement) {
          case 'top':
            top = rect.top - 120;
            left = rect.left + rect.width / 2 - 150;
            break;
          case 'bottom':
            top = rect.bottom + 20;
            left = rect.left + rect.width / 2 - 150;
            break;
          case 'left':
            top = rect.top + rect.height / 2 - 60;
            left = rect.left - 320;
            break;
          case 'right':
            top = rect.top + rect.height / 2 - 60;
            left = rect.right + 20;
            break;
        }
        
        // Ensure tooltip stays within viewport
        if (left < 20) left = 20;
        if (left > window.innerWidth - 320) left = window.innerWidth - 320;
        if (top < 20) top = 20;
        if (top > window.innerHeight - 120) top = window.innerHeight - 120;
        
        setTooltipPosition({ top, left });
        
        // Scroll element into view if needed
        if (
          rect.top < 0 ||
          rect.left < 0 ||
          rect.bottom > window.innerHeight ||
          rect.right > window.innerWidth
        ) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'center',
          });
        }
      }
    }
    
    // Cleanup function
    return () => {
      if (targetElement) {
        targetElement.classList.remove('walkthrough-highlight');
      }
    };
  }, [isWalkthroughActive, currentStepData, currentStep]);
  
  // If walkthrough is not active, render the help button
  if (!isWalkthroughActive) {
    return (
      <button
        onClick={() => startWalkthrough()}
        className="fixed bottom-6 right-6 bg-green-600 text-white rounded-full p-3 shadow-lg hover:bg-green-700 transition-colors z-50"
        aria-label="Start walkthrough"
      >
        <HelpCircle className="h-6 w-6" />
      </button>
    );
  }
  
  // If no current step data, don't render anything
  if (!currentStepData) {
    return null;
  }
  
  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={stopWalkthrough} />
      
      {/* Tooltip */}
      <div
        className="fixed bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 w-80 z-50"
        style={{
          top: `${tooltipPosition.top}px`,
          left: `${tooltipPosition.left}px`,
        }}
      >
        {/* Close button */}
        <button
          onClick={stopWalkthrough}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          aria-label="Close walkthrough"
        >
          <X className="h-4 w-4" />
        </button>
        
        {/* Step indicator */}
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
          Step {currentStep + 1} of {walkthroughSteps.length}
        </div>
        
        {/* Title */}
        <h3 className="text-lg font-medium mb-2">{currentStepData.title}</h3>
        
        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          {currentStepData.description}
        </p>
        
        {/* Navigation buttons */}
        <div className="flex justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center text-sm ${
              currentStep === 0
                ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300'
            }`}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </button>
          
          <button
            onClick={nextStep}
            className="flex items-center text-sm text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
          >
            {currentStep === walkthroughSteps.length - 1 ? 'Finish' : 'Next'}
            {currentStep < walkthroughSteps.length - 1 && (
              <ChevronRight className="h-4 w-4 ml-1" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}