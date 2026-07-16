import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRightLeft, TrendingUp, DollarSign, CheckCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

// Placeholder for a simple SVG chart
const SvgPriceChart = ({ data, color = "hsl(var(--primary))" }) => (
  <svg viewBox="0 0 200 80" className="w-full h-48 md:h-64" preserveAspectRatio="none">
    <motion.polyline
      fill="none"
      stroke={color}
      strokeWidth="2"
      points={data.map((val, i) => `${i * (200 / (data.length -1))},${80 - val}`).join(' ')}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    {/* Add some mock grid lines */}
    {[...Array(5)].map((_, i) => (
      <line key={`grid-y-${i}`} x1="0" y1={i * 20} x2="200" y2={i * 20} stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2,2" />
    ))}
  </svg>
);


const availableAssets = [
  { symbol: 'HLC', name: 'HalalCoin', price: 1.25, iconUrl: 'https://source.unsplash.com/random/32x32/?green-coin' },
  { symbol: 'ZKT', name: 'ZakatToken', price: 0.80, iconUrl: 'https://source.unsplash.com/random/32x32/?blue-token' },
  { symbol: 'SKB', name: 'SukukBond Token', price: 98.50, iconUrl: 'https://source.unsplash.com/random/32x32/?gold-bond' },
  { symbol: 'IFE', name: 'IslamicFinance Equity', price: 210.30, iconUrl: 'https://source.unsplash.com/random/32x32/?silver-equity' },
];

const TradePage = () => {
  const [tradeType, setTradeType] = useState('buy'); // 'buy' or 'sell'
  const [selectedAsset, setSelectedAsset] = useState(availableAssets[0].symbol);
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState(0);
  const [priceChartData, setPriceChartData] = useState([10,15,12,20,18,25,22,30,28,35,33,40,38,45,42,50,48,55,52,60]);
  const { toast } = useToast();

  const currentAsset = availableAssets.find(a => a.symbol === selectedAsset);

  useEffect(() => {
    if (currentAsset && amount) {
      setTotal(parseFloat(amount) * currentAsset.price);
    } else {
      setTotal(0);
    }
  }, [amount, currentAsset]);

  useEffect(() => {
    // Simulate price chart data update for selected asset
    const interval = setInterval(() => {
      setPriceChartData(prevData => {
        const newData = [...prevData.slice(1), Math.random() * 70 + 5]; // Random data between 5 and 75
        return newData;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [selectedAsset]);


  const handleTrade = () => {
    if (!amount || !currentAsset || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Trade",
        description: "Please enter a valid amount.",
        variant: "destructive",
      });
      return;
    }
    // Simulate trade execution
    toast({
      title: `Trade Executed! (${tradeType.toUpperCase()})`,
      description: `You ${tradeType === 'buy' ? 'bought' : 'sold'} ${amount} ${currentAsset.symbol} for $${total.toFixed(2)}.`,
      action: <CheckCircle className="text-green-500" />,
    });
    setAmount(''); // Reset amount
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-8 space-y-8"
    >
      <motion.h1 
        initial={{ opacity:0, y: -20}} animate={{ opacity:1, y: 0}} transition={{ delay:0.1, duration:0.5}}
        className="text-4xl font-bold text-primary mb-8 flex items-center"
      >
        <ArrowRightLeft className="mr-3 h-10 w-10" /> Trade Halal Assets
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Trading Panel */}
        <MotionCard 
          initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.2, duration:0.5 }}
          className="lg:col-span-1 glassmorphic"
        >
          <CardHeader>
            <CardTitle className="text-2xl text-foreground">New Trade</CardTitle>
            <CardDescription className="text-muted-foreground">Select an asset and amount to trade.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs value={tradeType} onValueChange={setTradeType} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Buy</TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">Sell</TabsTrigger>
              </TabsList>
            </Tabs>

            <div>
              <Label htmlFor="asset" className="text-foreground">Asset</Label>
              <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                <SelectTrigger id="asset" className="w-full mt-1 bg-background/70 border-border focus:ring-primary">
                  <SelectValue placeholder="Select an asset" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {availableAssets.map(asset => (
                    <SelectItem key={asset.symbol} value={asset.symbol} className="hover:bg-accent focus:bg-accent">
                      <div className="flex items-center">
                        <img  src={asset.iconUrl} alt={asset.name} className="h-5 w-5 mr-2 rounded-full" />
                        {asset.name} ({asset.symbol})
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="amount" className="text-foreground">Amount ({currentAsset?.symbol})</Label>
              <Input 
                id="amount" 
                type="number" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 bg-background/70 border-border focus:border-primary"
              />
            </div>
            
            <div className="p-4 bg-muted/50 rounded-md space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Price:</span>
                <span className="text-foreground font-medium">${currentAsset?.price.toFixed(2)} / {currentAsset?.symbol}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Total:</span>
                <span className="text-foreground font-medium">${total.toFixed(2)}</span>
              </div>
               <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Available Balance:</span>
                <span className="text-foreground font-medium">$5,000.00 (USD Demo)</span>
              </div>
            </div>

            <Button 
              onClick={handleTrade} 
              size="lg" 
              className={`w-full text-lg ${tradeType === 'buy' ? 'bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90' : 'bg-gradient-to-r from-destructive to-red-400 hover:from-destructive/90 hover:to-red-400/90'} text-primary-foreground`}
            >
              {tradeType === 'buy' ? 'Buy' : 'Sell'} {currentAsset?.symbol}
            </Button>
          </CardContent>
        </MotionCard>

        {/* Price Chart & Asset Info */}
        <MotionCard 
          initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.3, duration:0.5 }}
          className="lg:col-span-2 glassmorphic"
        >
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-2xl text-foreground flex items-center">
                  <img  src={currentAsset?.iconUrl} alt={currentAsset?.name} className="h-7 w-7 mr-2 rounded-full" />
                  {currentAsset?.name} ({currentAsset?.symbol})
                </CardTitle>
                <CardDescription className="text-muted-foreground">Live price chart and asset information.</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">${currentAsset?.price.toFixed(2)}</p>
                <p className="text-sm text-green-500">+1.23% (24h)</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <SvgPriceChart data={priceChartData} />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">Asset Details</h3>
              <div className="text-sm grid grid-cols-2 gap-2 text-muted-foreground">
                <p><strong>Market Cap:</strong> $12.5M</p>
                <p><strong>Volume (24h):</strong> $1.2M</p>
                <p><strong>Circulating Supply:</strong> 10,000,000 {currentAsset?.symbol}</p>
                <p><strong>Max Supply:</strong> 100,000,000 {currentAsset?.symbol}</p>
                <p><strong>Sharia Compliance:</strong> Certified Halal</p>
                <p><strong>Risk Rating:</strong> Low</p>
              </div>
              <Button asChild variant="link" className="text-primary px-0">
                <Link to={`/halal-assets#${currentAsset?.symbol}`}>Learn more about {currentAsset?.symbol} <ArrowRightLeft className="ml-1 h-3 w-3"/></Link>
              </Button>
            </div>
          </CardContent>
        </MotionCard>
      </div>
    </motion.div>
  );
};

export default TradePage;