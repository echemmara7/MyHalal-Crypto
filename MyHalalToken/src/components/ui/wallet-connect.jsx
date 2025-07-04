import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './dialog';
import { Button } from './button';
import { Wallet, Check, Loader2 } from 'lucide-react';
import { useToast } from './use-toast';
import web3Service from '../../services/web3Service';

const WalletConnect = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [activeWallet, setActiveWallet] = useState(null);
  const { toast } = useToast();

  const wallets = [
    { id: 'metamask', name: 'MetaMask', icon: '🦊' },
    { id: 'coinbase', name: 'Coinbase Wallet', icon: '🔵' },
    { id: 'walletconnect', name: 'WalletConnect', icon: '🔗' }
  ];

  const handleConnect = async (wallet) => {
    setConnecting(true);
    setActiveWallet(wallet);
    
    try {
      const account = await web3Service.connect();
      setConnected(true);
      
      toast({
        title: "Wallet Connected",
        description: `Successfully connected to ${wallet.name}`,
        variant: "default",
      });
      
      setTimeout(() => {
        setIsOpen(false);
      }, 1000);
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    web3Service.disconnect();
    setConnected(false);
    setActiveWallet(null);
    
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
      variant: "default",
    });
  };
  
  // Check if wallet is already connected on component mount
  useEffect(() => {
    const checkConnection = async () => {
      if (web3Service.isConnected && web3Service.account) {
        setConnected(true);
        // Determine wallet type based on provider
        const walletType = window.ethereum?.isMetaMask ? 'metamask' : 
                          window.ethereum?.isCoinbaseWallet ? 'coinbase' : 'walletconnect';
        const wallet = wallets.find(w => w.id === walletType) || wallets[0];
        setActiveWallet(wallet);
      }
    };
    
    checkConnection();
  }, []);

  return (
    <>
      <Button 
        onClick={() => setIsOpen(true)}
        className={`wallet-connect-button ${connected ? 'connected' : ''} ${className}`}
        variant={connected ? "default" : "outline"}
      >
        {connected ? (
          <>
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="mr-2 h-5 w-5 rounded-full bg-white flex items-center justify-center"
            >
              <span className="text-xs">{activeWallet?.icon}</span>
            </motion.div>
            {activeWallet?.name}
          </>
        ) : (
          <>
            <Wallet className="mr-2 h-4 w-4" /> Connect Wallet
          </>
        )}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border glassmorphic-2025">
          <DialogHeader>
            <DialogTitle className="text-foreground">
              {connecting ? 'Connecting...' : connected ? 'Wallet Connected' : 'Connect your Wallet'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {connecting ? 'Please approve the connection in your wallet' : 
               connected ? 'Your wallet is now connected to the application' : 
               'Choose your preferred wallet provider for dApp interactions'}
            </DialogDescription>
          </DialogHeader>
          
          <AnimatePresence mode="wait">
            {connecting ? (
              <motion.div 
                key="connecting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="mb-4"
                >
                  <Loader2 className="h-12 w-12 text-primary" />
                </motion.div>
                <p className="text-center text-sm text-muted-foreground">
                  Connecting to {activeWallet?.name}...
                </p>
              </motion.div>
            ) : connected ? (
              <motion.div 
                key="connected"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4"
                >
                  <Check className="h-8 w-8 text-primary" />
                </motion.div>
                <p className="text-center font-medium mb-1">
                  {activeWallet?.name} Connected
                </p>
                <p className="text-center text-sm text-muted-foreground mb-6">
                  Your wallet is now connected to the application
                </p>
                <Button variant="outline" onClick={handleDisconnect}>
                  Disconnect
                </Button>
              </motion.div>
            ) : (
              <motion.div 
                key="wallets"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-4 py-4"
              >
                {wallets.map((wallet, index) => (
                  <motion.div
                    key={wallet.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Button 
                      variant="outline" 
                      className="w-full justify-start text-left hover:bg-accent hover:border-primary transition-all duration-300"
                      onClick={() => handleConnect(wallet)}
                    >
                      <div className="w-6 h-6 mr-3 flex items-center justify-center text-lg">
                        {wallet.icon}
                      </div>
                      {wallet.name}
                    </Button>
                  </motion.div>
                ))}
                
                <p className="text-xs text-muted-foreground mt-2">
                  By connecting your wallet, you agree to our Terms of Service and Privacy Policy.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WalletConnect;