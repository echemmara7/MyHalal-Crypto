import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import web3Service from '../../services/web3Service';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from './card';
import { Button } from './button';
import { Input } from './input';
import { ArrowDown, RefreshCw, Check, AlertCircle } from 'lucide-react';
import { useToast } from './use-toast';

const TokenSwap = ({ className = '' }) => {
  const [fromToken, setFromToken] = useState('ETH');
  const [toToken, setToToken] = useState('HLC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapComplete, setSwapComplete] = useState(false);
  const { toast } = useToast();

  // Token options with their respective rates against ETH
  const tokens = {
    ETH: { name: 'Ethereum', symbol: 'ETH', rate: 1 },
    HLC: { name: 'HalalCoin', symbol: 'HLC', rate: 2500 },
    SFB: { name: 'SukukFund', symbol: 'SFB', rate: 150 }
  };

  // Calculate exchange rate with potential blockchain integration
  useEffect(() => {
    const getSwapQuote = async () => {
      if (fromAmount && parseFloat(fromAmount) > 0) {
        try {
          // In a real implementation, we would fetch the quote from a DEX
          // const quoteData = await web3Service.getSwapQuote(
          //   fromToken, 
          //   toToken, 
          //   ethers.parseUnits(fromAmount, 18)
          // );
          // setToAmount(ethers.formatUnits(quoteData.amountOut, 18));
          
          // For now, we'll use the mock rates
          const fromRate = tokens[fromToken].rate;
          const toRate = tokens[toToken].rate;
          const convertedAmount = (fromAmount * fromRate / toRate).toFixed(6);
          setToAmount(convertedAmount);
        } catch (error) {
          console.error("Failed to get swap quote:", error);
          setToAmount('');
        }
      } else {
        setToAmount('');
      }
    };
    
    getSwapQuote();
  }, [fromAmount, fromToken, toToken]);
  
  // Check wallet connection status
  useEffect(() => {
    if (web3Service.isConnected) {
      // We could fetch user token balances here
    }
  }, [web3Service.isConnected]);

  // Handle token swap with blockchain integration
  const handleSwap = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount to swap",
        variant: "destructive",
      });
      return;
    }
    
    if (!web3Service.isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to swap tokens",
        variant: "destructive",
      });
      return;
    }

    setIsSwapping(true);

    try {
      // In a real implementation, we would call something like:
      // const tx = await web3Service.executeSwap(
      //   fromToken,
      //   toToken,
      //   ethers.parseUnits(fromAmount, 18),
      //   ethers.parseUnits(toAmount, 18),
      //   0.5 // 0.5% slippage
      // );
      
      // For now, we'll simulate the swap
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSwapping(false);
      setSwapComplete(true);

      toast({
        title: "Swap Successful",
        description: `Successfully swapped ${fromAmount} ${fromToken} to ${toAmount} ${toToken}`,
        variant: "default",
      });

      // Reset after showing success
      setTimeout(() => {
        setSwapComplete(false);
        setFromAmount('');
        setToAmount('');
      }, 2000);
    } catch (error) {
      setIsSwapping(false);
      toast({
        title: "Swap Failed",
        description: error.message || "Failed to complete swap",
        variant: "destructive",
      });
    }
  };

  // Switch tokens
  const switchTokens = () => {
    const temp = fromToken;
    setFromToken(toToken);
    setToToken(temp);
    setFromAmount(toAmount);
  };

  return (
    <Card className={`glassmorphic-2025 ${className}`}>
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Swap Tokens</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* From Token */}
          <div className="space-y-2">
            <label className="text-sm font-medium">From</label>
            <div className="flex space-x-2">
              <select
                value={fromToken}
                onChange={(e) => setFromToken(e.target.value)}
                className="bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={isSwapping}
              >
                {Object.keys(tokens).map(symbol => (
                  <option key={symbol} value={symbol} disabled={symbol === toToken}>
                    {tokens[symbol].name} ({symbol})
                  </option>
                ))}
              </select>
              <Input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                placeholder="0.0"
                className="flex-1"
                disabled={isSwapping}
              />
            </div>
          </div>

          {/* Switch Button */}
          <div className="flex justify-center">
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button
                type="button"
                size="icon"
                variant="outline"
                className="rounded-full h-8 w-8"
                onClick={switchTokens}
                disabled={isSwapping}
              >
                <ArrowDown className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          {/* To Token */}
          <div className="space-y-2">
            <label className="text-sm font-medium">To</label>
            <div className="flex space-x-2">
              <select
                value={toToken}
                onChange={(e) => setToToken(e.target.value)}
                className="bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={isSwapping}
              >
                {Object.keys(tokens).map(symbol => (
                  <option key={symbol} value={symbol} disabled={symbol === fromToken}>
                    {tokens[symbol].name} ({symbol})
                  </option>
                ))}
              </select>
              <Input
                type="text"
                value={toAmount}
                readOnly
                placeholder="0.0"
                className="flex-1 bg-muted/30"
              />
            </div>
          </div>

          {/* Exchange Rate */}
          {fromAmount && toAmount && (
            <div className="text-xs text-muted-foreground flex items-center justify-between">
              <span>Exchange Rate:</span>
              <span>
                1 {fromToken} = {(tokens[toToken].rate / tokens[fromToken].rate).toFixed(6)} {toToken}
              </span>
            </div>
          )}

          {/* Halal Compliance Notice */}
          <div className="flex items-start space-x-2 p-3 bg-primary/5 rounded-md">
            <AlertCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-xs">
              <p className="font-medium mb-1">Shariah Compliance Notice</p>
              <p className="text-muted-foreground">
                This swap is compliant with Islamic finance principles. No interest (riba) or excessive uncertainty (gharar) is involved.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <AnimatePresence mode="wait">
          {isSwapping ? (
            <motion.button
              key="swapping"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full py-2 bg-primary text-white rounded-md flex items-center justify-center"
              disabled
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="mr-2"
              >
                <RefreshCw className="h-4 w-4" />
              </motion.div>
              Swapping...
            </motion.button>
          ) : swapComplete ? (
            <motion.button
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full py-2 bg-green-600 text-white rounded-md flex items-center justify-center"
              disabled
            >
              <Check className="h-4 w-4 mr-2" />
              Swap Complete
            </motion.button>
          ) : (
            <motion.button
              key="swap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Swap tokens"
              role="button"
              className="w-full py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              onClick={handleSwap}
              disabled={!fromAmount || parseFloat(fromAmount) <= 0}
            >
              Swap Tokens
            </motion.button>
          )}
        </AnimatePresence>
      </CardFooter>
    </Card>
  );
};

export default TokenSwap;