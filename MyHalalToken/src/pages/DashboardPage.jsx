
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DollarSign, TrendingUp, ListChecks, Newspaper, ArrowRight, RadioTower, Cpu, AlertCircle, ShieldCheck, BarChartBig } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

const placeholderVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
  })
};

const SvgPlaceholderChart = ({ data, color = "hsl(var(--primary))", height = 32 }) => (
  <svg viewBox="0 0 100 50" className={`w-full h-${height}`} preserveAspectRatio="none">
    <motion.polyline
      fill="none"
      stroke={color}
      strokeWidth="2"
      points={data.map((val, i) => `${i * (100 / (data.length -1))},${50 - val}`).join(' ')}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
  </svg>
);

const DashboardPage = () => {
  const portfolioValue = 12345.67;
  const recentTransactions = [
    { id: 1, type: 'Buy', asset: 'HalalCoin (HLC)', amount: '150 HLC', value: '$187.50', date: '2025-06-08' },
    { id: 2, type: 'Sell', asset: 'ZakatToken (ZKT)', amount: '200 ZKT', value: '$160.00', date: '2025-06-07' },
    { id: 3, type: 'Deposit', asset: 'USDT', amount: '500 USDT', value: '$500.00', date: '2025-06-05' },
  ];
  const marketNews = [
    { id: 1, title: "HalalCoin announces new charity partnership", source: "Crypto Halal Today", date: "2025-06-08", link:"#" },
    { id: 2, title: "SukukBond Token (SKB) sees increased institutional interest", source: "Islamic Finance News", date: "2025-06-07", link:"#" },
    { id: 3, title: "Global Halal Fintech market projected to grow 25% annually", source: "Fintech Insights", date: "2025-06-06", link:"#" },
  ];
  const aiAlerts = [
    { id: 1, title: "HLC Price Prediction: Potential upward trend identified.", severity: "medium", asset: "HLC", date: "2025-06-09" },
    { id: 2, title: "New Halal Asset (XYZ) added for consideration.", severity: "low", asset: "XYZ", date: "2025-06-08" },
    { id: 3, title: "High Volatility Warning: ZKT experiencing unusual price swings.", severity: "high", asset: "ZKT", date: "2025-06-09"},
  ];

  const chartData = [10, 15, 12, 20, 18, 25, 22, 30, 28, 35];
  const marketData = [
      { name: "HalalCoin (HLC)", price: "$1.26", change: "+2.8%", trend: [5,8,6,10,9,12,11,15,13,16] },
      { name: "ZakatToken (ZKT)", price: "$0.79", change: "-1.5%", trend: [15,12,14,11,13,10,12,9,11,8] },
      { name: "SukukBond (SKB)", price: "$98.75", change: "+0.7%", trend: [8,9,7,10,9,11,10,12,11,13] },
  ];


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
        <BarChartBig className="mr-3 h-10 w-10" /> My Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MotionCard 
          variants={placeholderVariants} initial="hidden" animate="visible" custom={0}
          className="lg:col-span-1 glassmorphic hover:shadow-primary/20 transition-shadow"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
            <DollarSign className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-green-500 mt-1">+ $1,230.12 (11.2%) in last 30 days</p>
            <div className="mt-4">
              <SvgPlaceholderChart data={chartData} />
            </div>
            <Button asChild size="sm" className="w-full mt-4 bg-primary/80 hover:bg-primary">
              <Link to="/portfolio">View Full Portfolio <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
          </CardContent>
        </MotionCard>

        <MotionCard 
          variants={placeholderVariants} initial="hidden" animate="visible" custom={1}
          className="lg:col-span-2 glassmorphic hover:shadow-primary/20 transition-shadow"
        >
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
              <RadioTower className="mr-2 h-6 w-6 text-primary" /> Real-Time Market Data (Mock)
            </CardTitle>
            <CardDescription className="text-muted-foreground">Snapshot of key Halal assets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {marketData.map(asset => (
              <motion.div 
                key={asset.name} 
                className="flex items-center justify-between p-3 bg-muted/50 rounded-md"
                initial={{ opacity:0, x: -10 }} animate={{ opacity:1, x:0 }} transition={{ delay: 0.1 + asset.name.length * 0.01 }}
              >
                <div>
                  <p className="font-medium text-foreground">{asset.name}</p>
                  <p className={`text-sm font-semibold ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{asset.price} ({asset.change})</p>
                </div>
                <div className="w-1/3">
                  <SvgPlaceholderChart data={asset.trend} color={asset.change.startsWith('+') ? 'hsl(var(--primary))' : 'hsl(var(--destructive))'} height={12} />
                </div>
              </motion.div>
            ))}
            <Button asChild variant="outline" size="sm" className="w-full mt-2 border-primary text-primary hover:bg-primary/10">
              <Link to="/halal-assets">Explore All Assets</Link>
            </Button>
          </CardContent>
        </MotionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MotionCard 
          variants={placeholderVariants} initial="hidden" animate="visible" custom={2}
          className="lg:col-span-2 glassmorphic hover:shadow-primary/20 transition-shadow"
        >
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
              <Newspaper className="mr-2 h-6 w-6 text-primary" /> Islamic Finance News Feed (Mock)
            </CardTitle>
            <CardDescription className="text-muted-foreground">Latest updates relevant to ethical and Halal finance.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 max-h-96 overflow-y-auto">
            {marketNews.concat(marketNews).map((news, index) => ( // Doubled for scroll demo
              <motion.div 
                key={`${news.id}-${index}`}
                className="p-3 bg-muted/50 rounded-md hover:bg-muted transition-colors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <a href={news.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:text-primary mb-1 block">{news.title}</a>
                <p className="text-xs text-muted-foreground">{news.source} - {news.date}</p>
              </motion.div>
            ))}
            <Button asChild variant="link" className="text-primary hover:text-primary/80 px-0 mt-2">
              <Link to="/company/blog">Read More on Our Blog <ArrowRight className="ml-1 h-4 w-4"/></Link>
            </Button>
          </CardContent>
        </MotionCard>

        <MotionCard 
          variants={placeholderVariants} initial="hidden" animate="visible" custom={3}
          className="lg:col-span-1 glassmorphic hover:shadow-primary/20 transition-shadow"
        >
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
              <Cpu className="mr-2 h-6 w-6 text-primary" /> AI-Driven Alerts (Mock)
            </CardTitle>
            <CardDescription className="text-muted-foreground">Halal investment insights & predictions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 max-h-96 overflow-y-auto">
             {aiAlerts.map((alert, index) => (
              <motion.div 
                key={alert.id} 
                className={`p-3 rounded-md border-l-4 ${
                  alert.severity === 'high' ? 'border-destructive bg-destructive/10' :
                  alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-500/10' :
                  'border-green-500 bg-green-500/10'
                }`}
                initial={{ opacity:0, x: 10 }} animate={{ opacity:1, x:0 }} transition={{ delay: 0.25 + index * 0.05 }}
              >
                <div className="flex items-start justify-between">
                    <p className="font-medium text-sm text-foreground mb-0.5">{alert.title}</p>
                    <AlertCircle className={`h-4 w-4 flex-shrink-0 ml-2 ${
                        alert.severity === 'high' ? 'text-destructive' :
                        alert.severity === 'medium' ? 'text-yellow-500' :
                        'text-green-500'
                    }`} />
                </div>
                <p className="text-xs text-muted-foreground">{alert.asset} - {alert.date}</p>
              </motion.div>
            ))}
            <p className="text-xs text-muted-foreground pt-2">Note: AI predictions are speculative and not financial advice.</p>
          </CardContent>
        </MotionCard>
      </div>

       <MotionCard 
          variants={placeholderVariants} initial="hidden" animate="visible" custom={4}
          className="glassmorphic hover:shadow-primary/20 transition-shadow"
        >
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground flex items-center">
              <ListChecks className="mr-2 h-6 w-6 text-primary" /> Recent Transactions
            </CardTitle>
            <CardDescription className="text-muted-foreground">Your latest account activity.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentTransactions.map(tx => (
              <motion.div 
                key={tx.id} 
                className="flex justify-between items-center p-3 bg-muted/50 rounded-md hover:bg-muted transition-colors"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + tx.id * 0.05 }}
              >
                <div>
                  <p className="font-medium text-foreground">{tx.type} {tx.asset}</p>
                  <p className="text-xs text-muted-foreground">{tx.date}</p>
                </div>
                <div className={`text-right font-semibold ${tx.type === 'Buy' || tx.type === 'Deposit' ? 'text-green-500' : 'text-red-500'}`}>
                  {tx.amount}
                  <p className="text-xs font-normal text-muted-foreground">{tx.value}</p>
                </div>
              </motion.div>
            ))}
             <Button variant="outline" size="sm" className="w-full mt-2 border-primary text-primary hover:bg-primary/10">
              View All Transactions
            </Button>
          </CardContent>
        </MotionCard>

    </motion.div>
  );
};

export default DashboardPage;
