import React, { useState, useEffect } from 'react';
import web3Service from '../services/web3Service';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ShoppingCart, Search, Filter, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '../components/ui/use-toast';
import NFTCard from '../components/ui/nft-card';
import WalletConnect from '../components/ui/wallet-connect';

// Enhanced NFT data with rarity
const nfts = [
  {
    id: 1,
    name: "Kufic Calligraphy Peace",
    artist: "Ahmed Al-Farsi",
    price: "0.5 ETH",
    image: "https://images.unsplash.com/photo-1664022617645-cf71791942e4",
    category: "Islamic Art",
    isHalalCertified: true,
    description: "Beautiful Kufic calligraphy representing 'As-Salam' (Peace).",
    rarity: "rare"
  },
  {
    id: 2,
    name: "Orphanage Support NFT",
    artist: "CharityWorks DAO",
    price: "0.1 ETH",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
    category: "Charity NFT",
    isHalalCertified: true,
    description: "100% of proceeds from this NFT go to supporting orphanages.",
    rarity: "uncommon"
  },
  {
    id: 3,
    name: "Digital Abaya Design #7",
    artist: "ModestFashion Co.",
    price: "0.25 ETH",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    category: "Halal Digital Asset",
    isHalalCertified: true,
    description: "A unique digital collectible representing a modern Abaya design.",
    rarity: "common"
  },
  {
    id: 4,
    name: "Geometric Harmony",
    artist: "Layla Abstract",
    price: "0.3 ETH",
    image: "https://images.unsplash.com/photo-1576153192396-180ecef2a715",
    category: "Islamic Art",
    isHalalCertified: true,
    description: "A mesmerizing piece of Islamic geometric art, digitally rendered.",
    rarity: "epic"
  },
  {
    id: 5,
    name: "Waqf Project Token",
    artist: "Endowment Futures",
    price: "1 ETH",
    image: "https://images.unsplash.com/photo-1531265726475-52ad60219627",
    category: "Charity NFT",
    isHalalCertified: true,
    description: "This NFT represents a share in a community Waqf project.",
    rarity: "legendary"
  },
  {
    id: 6,
    name: "Abstract Reflection",
    artist: "ModernArt Guild",
    price: "0.15 ETH",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5",
    category: "Digital Art",
    isHalalCertified: false,
    description: "An abstract digital piece currently under Sharia review.",
    rarity: "uncommon"
  }
];

const EnhancedNftMarketplacePage = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [displayedNfts, setDisplayedNfts] = useState([]);
  
  // Fetch NFTs from blockchain
  useEffect(() => {
    const fetchNFTs = async () => {
      setIsLoading(true);
      try {
        // In a real implementation, we would fetch NFTs from the blockchain
        // const nftData = await web3Service.getNFTs();
        // setDisplayedNfts(nftData);
        
        // For now, we'll use the mock data after a delay to simulate loading
        setTimeout(() => {
          setIsLoading(false);
          setDisplayedNfts(nfts);
        }, 1500);
      } catch (error) {
        console.error("Failed to fetch NFTs:", error);
        toast({
          title: "Error",
          description: "Failed to load NFT data",
          variant: "destructive",
        });
        setIsLoading(false);
      }
    };
    
    fetchNFTs();
  }, []);
  
  // Check wallet connection status
  useEffect(() => {
    const checkWalletConnection = async () => {
      if (web3Service.isConnected) {
        // If wallet is connected, we could fetch user-specific NFT data
        // such as owned NFTs or favorited NFTs
      }
    };
    
    checkWalletConnection();
  }, [web3Service.isConnected]);
  
  // Handle NFT purchase with blockchain integration
  const handlePurchase = async (nft) => {
    if (!web3Service.isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to purchase NFTs",
        variant: "destructive",
      });
      return;
    }
    
    try {
      // This would need to be implemented in web3Service
      // For now we'll simulate the purchase
      toast({
        title: "Purchase Initiated",
        description: `Proceeding to purchase ${nft.name}. Check your wallet for confirmation.`,
        variant: "default",
      });
      
      // In a real implementation, we would call something like:
      // const tx = await web3Service.purchaseNFT(nft.id, nft.price);
      // and then show the transaction hash in the toast
    } catch (error) {
      toast({
        title: "Purchase Failed",
        description: error.message || "Failed to complete purchase",
        variant: "destructive",
      });
    }
  };
  
  // Filter NFTs based on search and category
  const filteredNfts = displayedNfts.filter(nft => {
    const matchesSearch = nft.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         nft.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || nft.category === filterCategory;
    return matchesSearch && matchesCategory;
  });
  
  const categories = ["All", ...new Set(nfts.map(nft => nft.category))];
  
  return (
    <div className="view-transition-fade">
      <header className="relative overflow-hidden bg-gradient-to-r from-primary/20 to-secondary/20 py-16">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 120 }}
            className="inline-block p-4 bg-primary/10 rounded-full mb-4"
          >
            <ShoppingCart className="h-16 w-16 text-primary" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl font-extrabold mb-3 text-foreground"
          >
            Halal NFT Marketplace
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl text-muted-foreground max-w-3xl"
          >
            Discover, collect, and trade unique Halal-certified Non-Fungible Tokens. 
            Featuring Islamic art, charity NFTs, and ethical digital assets.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6"
          >
            <WalletConnect className="mr-4 inline-flex" />
            <Button variant="secondary" asChild>
              <Link to="/compliance-dashboard">
                <ShieldCheck className="mr-2 h-4 w-4" />View Certification
              </Link>
            </Button>
          </motion.div>
        </div>
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_70%)]"></div>
          <div className="islamic-pattern absolute inset-0"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity:0, y: 20 }} 
          animate={{ opacity:1, y:0 }} 
          transition={{ delay:0.4, duration:0.5 }}
          className="mb-8 flex flex-col sm:flex-row gap-4 items-center"
        >
          <div className="relative flex-grow w-full sm:w-auto">
            <Input
              type="search"
              placeholder="Search NFTs by name or artist..."
              className="pl-10 pr-4 py-2 h-11 bg-background/70 border-border focus:border-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <Filter className="h-5 w-5 text-muted-foreground" />
            {categories.map(category => (
              <Button 
                key={category}
                variant={filterCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterCategory(category)}
                className={filterCategory === category ? 'bg-primary text-primary-foreground' : 'border-primary text-primary'}
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {[...Array(6)].map((_, index) => (
                <div 
                  key={index} 
                  className="h-[360px] rounded-xl skeleton-loader"
                ></div>
              ))}
            </motion.div>
          ) : filteredNfts.length > 0 ? (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="nft-gallery"
            >
              {filteredNfts.map((nft, index) => (
                <NFTCard
                  key={nft.id}
                  nft={nft}
                  onPurchase={handlePurchase}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-10"
            >
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-foreground mb-2">No NFTs Found</h2>
              <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default EnhancedNftMarketplacePage;