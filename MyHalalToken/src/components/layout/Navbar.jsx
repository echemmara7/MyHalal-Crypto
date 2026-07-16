import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ShieldCheck, Wallet, Settings, LogOut, UserCircle, Moon, Sun, Menu, X, Layers, ShoppingCart, BookOpen, LogIn, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import { useToast } from '@/components/ui/use-toast';
import { SignedIn, SignedOut, UserButton, useClerk, useAuth } from '@clerk/clerk-react';
import { isAuthenticated, setAuthenticated } from '@/utils/authFallback';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isConnectWalletOpen, setIsConnectWalletOpen] = useState(false); 
  const { toast } = useToast();
  const navigateHook = useNavigate(); 
  const { signOut } = useClerk();
  const { isLoaded, userId } = useAuth();
  const [usingFallback, setUsingFallback] = useState(false);
  
  // Check if we need to use fallback auth
  useEffect(() => {
    if (!isLoaded) {
      // If Clerk auth is taking too long, use fallback
      const timer = setTimeout(() => {
        if (!isLoaded) {
          setUsingFallback(true);
        }
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/trade', label: 'Trade' },
    { href: '/halal-assets', label: 'Halal Assets' },
    { href: '/staking', label: 'Staking', icon: <Layers className="mr-2 h-4 w-4 md:hidden" /> },
    { href: '/nft-marketplace', label: 'NFTs', icon: <ShoppingCart className="mr-2 h-4 w-4 md:hidden" /> },
  ];

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleWalletConnect = (walletName) => {
    setIsConnectWalletOpen(false);
    toast({
      title: `Connecting to ${walletName}... (Demo)`,
      description: "Wallet connection functionality is simulated.",
      variant: "default",
    });
  };
  
  const navigate = (path) => {
    setIsMobileMenuOpen(false);
    navigateHook(path);
  }
  
  const handleSignOut = () => {
    if (usingFallback) {
      // Use fallback signout
      setAuthenticated(false);
      navigate('/');
    } else {
      // Use Clerk signout
      signOut(() => navigate('/'));
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 50, delay: 0.2 }}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center space-x-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">MyHalal</span>
        </Link>

        <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center"
            >
              {link.icon && React.cloneElement(link.icon, { className: "mr-1 h-4 w-4" }) }
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-blue-400" />}
          </Button>
          
          {/* Show authenticated UI */}
          {(isLoaded && userId) || (usingFallback && isAuthenticated()) ? (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setIsConnectWalletOpen(true)} 
                className="mr-2 border-primary text-primary hover:bg-primary/10"
              >
                <Wallet className="mr-2 h-4 w-4" /> Connect Wallet
              </Button>
              {!usingFallback ? (
                <UserButton afterSignOutUrl="/"/>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleSignOut}
                  className="rounded-full h-8 w-8 p-0 bg-primary text-white"
                >
                  <span className="font-semibold">MH</span>
                </Button>
              )}
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => navigate('/login')} className="hidden sm:inline-flex border-primary text-primary hover:bg-primary/10">
                <LogIn className="mr-2 h-4 w-4" /> Login
              </Button>
              <Button size="sm" onClick={() => navigate('/signup')} className="hidden sm:inline-flex bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90 text-primary-foreground">
                <UserPlus className="mr-2 h-4 w-4" /> Sign Up
              </Button>
            </>
          )}
          
          <Dialog open={isConnectWalletOpen} onOpenChange={setIsConnectWalletOpen}>
            <DialogContent className="sm:max-w-[425px] bg-card border-border glassmorphic">
              <DialogHeader>
                <DialogTitle className="text-foreground">Connect your Wallet</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Choose your preferred wallet provider for dApp interactions.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                 <Button variant="outline" className="w-full justify-start text-left hover:bg-accent" onClick={() => handleWalletConnect('MetaMask')}>
                  <img  alt="MetaMask Logo" className="w-6 h-6 mr-3" src="https://images.unsplash.com/photo-1658204212985-e0126040f88f" />
                  MetaMask
                </Button>
                <Button variant="outline" className="w-full justify-start text-left hover:bg-accent" onClick={() => handleWalletConnect('Coinbase Wallet')}>
                  <img  alt="Coinbase Wallet Logo" className="w-6 h-6 mr-3" src="https://images.unsplash.com/photo-1638913972776-873fc7af3fdf" />
                  Coinbase Wallet
                </Button>
                <Button variant="outline" className="w-full justify-start text-left hover:bg-accent" onClick={() => handleWalletConnect('WalletConnect')}>
                  <img  alt="WalletConnect Logo" className="w-6 h-6 mr-3" src="https://images.unsplash.com/photo-1626682561113-d1db402cc866" />
                  WalletConnect
                </Button>
              </div>
              <DialogFooter>
                <p className="text-xs text-muted-foreground">
                  By connecting your wallet, you agree to our Terms of Service.
                </p>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        >
          <div className="flex flex-col space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-base font-medium text-muted-foreground transition-colors hover:text-primary py-2 flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
             <Link
                to="/education"
                className="text-base font-medium text-muted-foreground transition-colors hover:text-primary py-2 flex items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <BookOpen className="mr-2 h-4 w-4" /> Education
              </Link>
            
            {/* Show authenticated UI for mobile */}
            {(isLoaded && userId) || (usingFallback && isAuthenticated()) ? (
              <div className="pt-2 border-t border-border mt-2">
                <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/dashboard')}>My Dashboard</Button>
                <Button variant="ghost" className="w-full justify-start" onClick={handleSignOut}>Log Out</Button>
              </div>
            ) : (
              <>
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-green-400 text-primary-foreground mt-2"
                  onClick={() => navigate('/login')}
                >
                  <LogIn className="mr-2 h-4 w-4" /> Login
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-primary text-primary mt-2"
                  onClick={() => navigate('/signup')}
                >
                  <UserPlus className="mr-2 h-4 w-4" /> Sign Up
                </Button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;