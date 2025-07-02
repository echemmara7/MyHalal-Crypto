import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const NFTCard = ({ 
  nft, 
  onPurchase,
  showTilt = true,
  showRarityEffect = true,
  className = ''
}) => {
  const { toast } = useToast();
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  
  // For tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth springs for tilt
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), {
    stiffness: 200,
    damping: 20
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), {
    stiffness: 200,
    damping: 20
  });
  
  // Handle mouse move for tilt effect
  function handleMouseMove(event) {
    if (!showTilt || !cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }
  
  // Reset position when mouse leaves
  function handleMouseLeave() {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }
  
  // Handle like action
  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from favorites" : "Added to favorites",
      description: isLiked ? `${nft.name} removed from your favorites` : `${nft.name} added to your favorites`,
      variant: "default",
    });
  };
  
  // Handle share action
  const handleShare = (e) => {
    e.stopPropagation();
    toast({
      title: "Share NFT",
      description: `Share link for ${nft.name} copied to clipboard`,
      variant: "default",
    });
  };
  
  // Determine rarity class
  const getRarityClass = () => {
    if (!showRarityEffect) return '';
    
    if (nft.rarity === 'legendary') return 'rarity-legendary';
    if (nft.rarity === 'epic') return 'rarity-epic';
    if (nft.rarity === 'rare') return 'rarity-rare';
    if (nft.rarity === 'uncommon') return 'rarity-uncommon';
    return 'rarity-common';
  };
  
  // Prefers reduced motion check
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  return (
    <motion.div
      ref={cardRef}
      className={`nft-card tilt-card ${getRarityClass()} ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        !prefersReducedMotion && showTilt
          ? { rotateX, rotateY, z: 0 }
          : {}
      }
    >
      <Card className="overflow-hidden shadow-xl transition-all duration-300 h-full glassmorphic-2025 flex flex-col">
        <CardHeader className="p-0 relative">
          <div className="overflow-hidden">
            <motion.img  
              className="w-full h-56 object-cover nft-image" 
              alt={nft.name} 
              src={nft.image || "https://images.unsplash.com/photo-1664022617645-cf71791942e4"}
              whileHover={{ scale: prefersReducedMotion ? 1 : 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </div>
          
          <Badge 
            variant={nft.isHalalCertified ? "default" : "secondary"} 
            className={`absolute top-3 right-3 ${nft.isHalalCertified ? 'bg-green-600 text-white' : 'bg-yellow-500 text-black'}`}
          >
            {nft.isHalalCertified ? <ShieldCheck className="h-3 w-3 mr-1" /> : null}
            {nft.isHalalCertified ? "Halal Certified" : "Pending Review"}
          </Badge>
          
          {/* Quick action buttons */}
          <motion.div 
            className="absolute top-3 left-3 flex space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-8 w-8 rounded-full bg-black/50 backdrop-blur-md hover:bg-black/70"
              onClick={handleLike}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-8 w-8 rounded-full bg-black/50 backdrop-blur-md hover:bg-black/70"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4 text-white" />
            </Button>
          </motion.div>
        </CardHeader>
        
        <CardContent className="p-4 flex-grow nft-content">
          <CardTitle className="text-lg font-semibold mb-1 line-clamp-1">{nft.name}</CardTitle>
          <p className="text-sm text-muted-foreground mb-1">By: <span className="font-medium text-secondary">{nft.artist}</span></p>
          
          <motion.div 
            className="nft-details mt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 10 
            }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xs text-muted-foreground line-clamp-2">{nft.description}</p>
          </motion.div>
        </CardContent>
        
        <CardFooter className="p-4 border-t border-border/30 flex justify-between items-center nft-footer">
          <div className="tilt-content">
            <p className="text-xs text-muted-foreground">Price</p>
            <p className="text-lg font-bold text-primary">{nft.price}</p>
          </div>
          <Button 
            size="sm" 
            onClick={() => onPurchase(nft)}
            disabled={!nft.isHalalCertified} 
            className={`tilt-content ${!nft.isHalalCertified ? "opacity-60" : ""}`}
          >
            <ShoppingCart className="mr-2 h-4 w-4" /> 
            {nft.isHalalCertified ? "Buy Now" : "Unavailable"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default NFTCard;