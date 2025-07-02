import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, DollarSign, Clock } from 'lucide-react';

// Animated counter component
const AnimatedCounter = ({ value, duration = 1, className = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let startValue = displayValue;
    const endValue = parseFloat(value);
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsedTime = (currentTime - startTime) / 1000; // in seconds
      
      if (elapsedTime < duration) {
        const progress = elapsedTime / duration;
        const currentValue = startValue + (endValue - startValue) * progress;
        setDisplayValue(currentValue);
        requestAnimationFrame(updateCounter);
      } else {
        setDisplayValue(endValue);
      }
    };
    
    requestAnimationFrame(updateCounter);
  }, [value, duration]);
  
  return (
    <span className={className}>
      {displayValue.toLocaleString('en-US', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
      })}
    </span>
  );
};

const PortfolioValue = ({ className = '' }) => {
  const [timeframe, setTimeframe] = useState('24h');
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 12456.78,
    change: {
      '24h': { value: 345.67, percentage: 2.85, isPositive: true },
      '7d': { value: 1245.89, percentage: 11.12, isPositive: true },
      '30d': { value: -678.45, percentage: -5.17, isPositive: false },
      'all': { value: 5678.90, percentage: 83.76, isPositive: true }
    },
    lastUpdated: new Date()
  });
  
  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      const randomChange = (Math.random() * 20 - 10).toFixed(2); // Random value between -10 and 10
      const newValue = portfolioData.totalValue + parseFloat(randomChange);
      
      setPortfolioData(prev => ({
        ...prev,
        totalValue: newValue,
        change: {
          ...prev.change,
          '24h': {
            value: parseFloat(randomChange),
            percentage: ((parseFloat(randomChange) / prev.totalValue) * 100).toFixed(2),
            isPositive: randomChange > 0
          }
        },
        lastUpdated: new Date()
      }));
    }, 8000); // Update every 8 seconds
    
    return () => clearInterval(interval);
  }, [portfolioData.totalValue]);
  
  const currentChange = portfolioData.change[timeframe];
  
  return (
    <Card className={`defi-card glassmorphic-2025 ${className}`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center justify-between">
          <span>Portfolio Value</span>
          <span className="text-xs text-muted-foreground flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            Last updated: {portfolioData.lastUpdated.toLocaleTimeString()}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Total Value */}
          <div className="flex items-baseline">
            <DollarSign className="h-6 w-6 text-primary mr-1" />
            <motion.div 
              key={portfolioData.totalValue}
              initial={{ opacity: 0.6, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold stats-display"
            >
              <AnimatedCounter 
                value={portfolioData.totalValue} 
                duration={0.8}
              />
            </motion.div>
          </div>
          
          {/* Change */}
          <div className="flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${timeframe}-${currentChange.isPositive}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className={`flex items-center ${currentChange.isPositive ? 'text-green-500' : 'text-red-500'}`}
              >
                {currentChange.isPositive ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                <span className="font-medium">
                  {currentChange.isPositive ? '+' : ''}
                  <AnimatedCounter 
                    value={currentChange.value} 
                    duration={0.5}
                  />
                  {' '}
                  ({currentChange.isPositive ? '+' : ''}
                  {currentChange.percentage}%)
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Timeframe Tabs */}
          <Tabs defaultValue="24h" value={timeframe} onValueChange={setTimeframe}>
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="24h">24h</TabsTrigger>
              <TabsTrigger value="7d">7d</TabsTrigger>
              <TabsTrigger value="30d">30d</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
          
          {/* Asset Distribution */}
          <div className="pt-2">
            <h4 className="text-sm font-medium mb-2">Asset Distribution</h4>
            <div className="flex h-2 rounded-full overflow-hidden">
              <motion.div 
                className="bg-primary"
                initial={{ width: '0%' }}
                animate={{ width: '45%' }}
                transition={{ duration: 0.8, delay: 0.1 }}
              />
              <motion.div 
                className="bg-secondary"
                initial={{ width: '0%' }}
                animate={{ width: '30%' }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <motion.div 
                className="bg-[#d4af37]"
                initial={{ width: '0%' }}
                animate={{ width: '25%' }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>HLC 45%</span>
              <span>ETH 30%</span>
              <span>SFB 25%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PortfolioValue;