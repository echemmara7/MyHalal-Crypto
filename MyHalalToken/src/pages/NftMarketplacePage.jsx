
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Palette, Heart, Search, Filter, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const MotionCard = motion(Card);

const nfts = [
  {
    id: 1,
    name: "Kufic Calligraphy Peace",
    artist: "Ahmed Al-Farsi",
    price: "0.5 ETH",
    imageName: "islamic-calligraphy-art",
    category: "Islamic Art",
    isHalalCertified: true,
    description: "Beautiful Kufic calligraphy representing 'As-Salam' (Peace)."
  },
  {
    id: 2,
    name: "Orphanage Support NFT",
    artist: "CharityWorks DAO",
    price: "0.1 ETH (Proceeds to Charity)",
    imageName: "children-playing-happily",
    category: "Charity NFT",
    isHalalCertified: true,
    description: "100% of proceeds from this NFT go to supporting orphanages."
  },
  {
    id: 3,
    name: "Digital Abaya Design #7",
    artist: "ModestFashion Co.",
    price: "0.25 ETH",
    imageName: "modern-abaya-design",
    category: "Halal Digital Asset",
    isHalalCertified: true,
    description: "A unique digital collectible representing a modern Abaya design."
  },
  {
    id: 4,
    name: "Geometric Harmony",
    artist: "Layla Abstract",
    price: "0.3 ETH",
    imageName: "islamic-geometric-pattern",
    category: "Islamic Art",
    isHalalCertified: true,
    description: "A mesmerizing piece of Islamic geometric art, digitally rendered."
  },
  {
    id: 5,
    name: "Waqf Project Token",
    artist: "Endowment Futures",
    price: "1 ETH (Represents Waqf Share)",
    imageName: "community-project-building",
    category: "Charity NFT",
    isHalalCertified: true,
    description: "This NFT represents a share in a community Waqf project."
  },
  {
    id: 6,
    name: "Abstract Reflection (Pending)",
    artist: "ModernArt Guild",
    price: "0.15 ETH",
    imageName: "abstract-art-colorful",
    category: "Digital Art",
    isHalalCertified: false,
    description: "An abstract digital piece currently under Sharia review."
  }
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const NftMarketplacePage = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const handlePurchase = (nftName) => {
    toast({
      title: "Purchase Initiated (Demo)",
      description: `Proceeding to purchase ${nftName}. Full NFT transaction functionality is conceptual.`,
      variant: "default",
    });
  };

  const filteredNfts = nfts.filter(nft => {
    const matchesSearch = nft.name.toLowerCase().includes(searchTerm.toLowerCase()) || nft.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || nft.category === filterCategory;
    return matchesSearch && matchesCategory;
  });
  
  const categories = ["All", ...new Set(nfts.map(nft => nft.category))];

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <header className="mb-12 text-center">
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
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          Discover, collect, and trade unique Halal-certified Non-Fungible Tokens. Featuring Islamic art, charity NFTs, and ethical digital assets.
        </motion.p>
      </header>

      <motion.div 
        initial={{ opacity:0, y: 20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4, duration:0.5 }}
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
        <div className="flex items-center gap-2">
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
         <Button variant="secondary" asChild>
            <Link to="/compliance-dashboard"><ShieldCheck className="mr-2 h-4 w-4" />View Certification</Link>
        </Button>
      </motion.div>

      {filteredNfts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredNfts.map((nft, index) => (
            <MotionCard
              key={nft.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
              className="overflow-hidden shadow-xl hover:shadow-primary/30 transition-all duration-300 flex flex-col glassmorphic group"
            >
              <CardHeader className="p-0 relative">
                <img  
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" 
                  alt={nft.name} 
                 src="https://images.unsplash.com/photo-1664022617645-cf71791942e4" />
                 <Badge variant={nft.isHalalCertified ? "default" : "secondary"} className={`absolute top-3 right-3 ${nft.isHalalCertified ? 'bg-green-600 text-white' : 'bg-yellow-500 text-black'}`}>
                    {nft.isHalalCertified ? <ShieldCheck className="h-3 w-3 mr-1" /> : null}
                    {nft.isHalalCertified ? "Halal Certified" : "Pending Review"}
                </Badge>
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg font-semibold text-foreground mb-1 line-clamp-1 group-hover:text-primary">{nft.name}</CardTitle>
                <p className="text-sm text-muted-foreground mb-1">By: <span className="font-medium text-secondary">{nft.artist}</span></p>
                <p className="text-xs text-muted-foreground line-clamp-2">{nft.description}</p>
              </CardContent>
              <CardFooter className="p-4 border-t border-border/30 flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Price</p>
                  <p className="text-lg font-bold text-primary">{nft.price}</p>
                </div>
                <Button size="sm" onClick={() => handlePurchase(nft.name)} disabled={!nft.isHalalCertified} className={!nft.isHalalCertified ? "opacity-60" : ""}>
                  <ShoppingCart className="mr-2 h-4 w-4" /> {nft.isHalalCertified ? "Buy Now" : "Unavailable"}
                </Button>
              </CardFooter>
            </MotionCard>
          ))}
        </div>
      ) : (
         <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-10"
        >
          <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">No NFTs Found</h2>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default NftMarketplacePage;
