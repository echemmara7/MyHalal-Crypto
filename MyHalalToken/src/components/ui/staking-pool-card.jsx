import React, { useState, useEffect } from 'react';
import web3Service from '../../services/web3Service';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './card';
import { Button } from './button';
import { Slider } from './slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Layers, TrendingUp, Percent, ShieldCheck, CalendarDays, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useToast } from './use-toast';

const StakingPoolCard = ({ pool, className = '' }) => {
  const { toast } = useToast();
  const [isStaking, setIsStaking] = useState(false);
  const [stakeAmount, setStakeAmount] = useState(0);
  const [stakeDuration, setStakeDuration] = useState('30');
  const [estimatedRewards, setEstimatedRewards] = useState(0);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  
  // Calculate estimated rewards based on amount, duration and APY
  useEffect(() => {
    // Extract APY range from string (e.g., "5-8%" -> [5, 8])
    const apyMatch = pool.apy.match(/(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)/);
    if (!apyMatch) return;
    
    const minApy = parseFloat(apyMatch[1]) / 100;
    const maxApy = parseFloat(apyMatch[2]) / 100;
    const avgApy = (minApy + maxApy) / 2;
    
    // Calculate rewards based on duration (in days)
    const durationInYears = parseInt(stakeDuration) / 365;
    const calculatedRewards = stakeAmount * avgApy * durationInYears;
    
    setEstimatedRewards(calculatedRewards);
  }, [stakeAmount, stakeDuration, pool.apy]);
  
  // Handle stake action
  const handleStake = () => {
    if (stakeAmount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid staking amount",
        variant: "destructive",
      });
      return;
    }
    
    setIsStaking(true);
    setShowConfirmation(true);
  };
  
  // Handle confirmation with actual blockchain interaction
  const handleConfirm = async () => {
    try {
      // Call web3Service to stake tokens
      await web3Service.stakeTokens(stakeAmount.toString());
      
      setIsConfirmed(true);
      
      toast({
        title: "Staking Successful",
        description: `Successfully staked ${stakeAmount} ${pool.id.toUpperCase()} for ${stakeDuration} days`,
        variant: "default",
      });
      
      // Reset form after short delay
      setTimeout(() => {
        setIsStaking(false);
        setShowConfirmation(false);
        setIsConfirmed(false);
        setStakeAmount(0);
      }, 2000);
    } catch (error) {
      toast({
        title: "Staking Failed",
        description: error.message || "Failed to stake tokens. Please try again.",
        variant: "destructive",
      });
      setIsStaking(false);
      setShowConfirmation(false);
    }
  };
  
  // Handle cancel
  const handleCancel = () => {
    setIsStaking(false);
    setShowConfirmation(false);
  };
  
  // Extract minimum stake amount
  const minStakeAmount = parseInt(pool.minStake.split(' ')[0]);
  
  return (
    <Card className={`defi-card flex flex-col shadow-xl transition-all duration-300 glassmorphic-2025 ${className}`}>
      <CardHeader>
        <div className="flex items-center mb-3">
          <img src={pool.assetIcon} alt={`${pool.name} icon`} className="w-10 h-10 mr-3 rounded-full" />
          <CardTitle className="text-2xl font-semibold text-foreground">{pool.name}</CardTitle>
        </div>
        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${pool.isHalal ? 'bg-green-100 text-green-800 dark:bg-green-700/30 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-700/30 dark:text-yellow-300'}`}>
          {pool.isHalal ? <ShieldCheck className="h-4 w-4 mr-1.5" /> : <ShieldCheck className="h-4 w-4 mr-1.5 text-yellow-500" />}
          {pool.isHalal ? 'Halal Certified' : 'Pending Sharia Review'}
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow space-y-3">
        <AnimatePresence mode="wait">
          {!isStaking ? (
            <motion.div 
              key="pool-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center text-muted-foreground">
                <Percent className="h-5 w-5 mr-2 text-primary" />
                <span><strong>APY:</strong> {pool.apy}</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <CalendarDays className="h-5 w-5 mr-2 text-primary" />
                <span><strong>Duration:</strong> {pool.duration}</span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Layers className="h-5 w-5 mr-2 text-primary" />
                <span><strong>Min. Stake:</strong> {pool.minStake}</span>
              </div>
              <CardDescription className="text-muted-foreground pt-2">{pool.description}</CardDescription>
            </motion.div>
          ) : showConfirmation ? (
            <motion.div 
              key="confirmation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {isConfirmed ? (
                <div className="text-center py-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400 success-checkmark" />
                  </motion.div>
                  <h3 className="text-lg font-medium mb-2">Staking Successful!</h3>
                  <p className="text-sm text-muted-foreground">
                    Your stake has been confirmed and is now active.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-medium">Confirm Staking</h3>
                  <div className="space-y-2 p-3 bg-primary/5 rounded-md">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Amount:</span>
                      <span className="font-medium">{stakeAmount} {pool.id.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Duration:</span>
                      <span className="font-medium">{stakeDuration} Days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Est. Rewards:</span>
                      <span className="font-medium text-primary">~{estimatedRewards.toFixed(2)} {pool.id.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="flex-1 transaction-confirm"
                      onClick={handleConfirm}
                    >
                      Confirm Stake
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="staking-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium">Stake Amount ({pool.id.toUpperCase()})</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder={`Min ${minStakeAmount}`}
                    min={minStakeAmount}
                  />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setStakeAmount(minStakeAmount)}
                  >
                    Min
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setStakeAmount(minStakeAmount * 2)}
                  >
                    Max
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Staking Period</label>
                <Tabs defaultValue="30" onValueChange={setStakeDuration}>
                  <TabsList className="grid grid-cols-3">
                    <TabsTrigger value="30">30 Days</TabsTrigger>
                    <TabsTrigger value="90">90 Days</TabsTrigger>
                    <TabsTrigger value="180">180 Days</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              
              <div className="p-3 bg-primary/5 rounded-md">
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Estimated Rewards:</span>
                  <motion.span 
                    key={estimatedRewards}
                    initial={{ scale: 1.2, color: "#00a651" }}
                    animate={{ scale: 1, color: "currentColor" }}
                    className="font-medium"
                  >
                    ~{estimatedRewards.toFixed(2)} {pool.id.toUpperCase()}
                  </motion.span>
                </div>
                <div className="flex items-start text-xs text-muted-foreground">
                  <AlertCircle className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                  <span>Actual rewards may vary based on network conditions and profit-sharing model.</span>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setIsStaking(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1"
                  onClick={handleStake}
                  disabled={stakeAmount < minStakeAmount}
                >
                  <TrendingUp className="mr-2 h-4 w-4" /> Stake Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
      
      <CardFooter>
        {!isStaking && (
          <Button 
            className="w-full defi-action-container" 
            disabled={!pool.isHalal}
            onClick={() => pool.isHalal && setIsStaking(true)}
          >
            <TrendingUp className="mr-2 h-4 w-4 action-button" /> 
            {pool.isHalal ? 'Stake Now' : 'Coming Soon'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default StakingPoolCard;