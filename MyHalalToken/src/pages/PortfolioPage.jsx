import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PieChart, TrendingUp, PlusCircle, Download, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

const SvgPieChart = ({ data, colors }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let accumulatedAngle = 0;

  return (
    <svg viewBox="-1 -1 2 2" style={{ transform: 'rotate(-90deg)' }} className="w-48 h-48 mx-auto">
      {data.map((item, index) => {
        const percentage = item.value / total;
        const angle = percentage * 360;
        const x1 = Math.cos(accumulatedAngle * Math.PI / 180);
        const y1 = Math.sin(accumulatedAngle * Math.PI / 180);
        accumulatedAngle += angle;
        const x2 = Math.cos(accumulatedAngle * Math.PI / 180);
        const y2 = Math.sin(accumulatedAngle * Math.PI / 180);
        const largeArcFlag = angle > 180 ? 1 : 0;

        return (
          <motion.path
            key={item.name}
            d={`M 0 0 L ${x1} ${y1} A 1 1 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
            fill={colors[index % colors.length]}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          />
        );
      })}
    </svg>
  );
};


const PortfolioPage = () => {
  const assets = [
    { id: 'HLC', name: 'HalalCoin', symbol: 'HLC', quantity: 1500.75, price: 1.25, value: 1875.94, change24h: 2.5, iconUrl: 'https://source.unsplash.com/random/50x50/?green-coin' },
    { id: 'ZKT', name: 'ZakatToken', symbol: 'ZKT', quantity: 5250.00, price: 0.80, value: 4200.00, change24h: -1.2, iconUrl: 'https://source.unsplash.com/random/50x50/?blue-token' },
    { id: 'SKB', name: 'SukukBond Token', symbol: 'SKB', quantity: 50.20, price: 98.50, value: 4944.70, change24h: 0.5, iconUrl: 'https://source.unsplash.com/random/50x50/?gold-bond' },
    { id: 'IFE', name: 'IslamicFinance Equity', symbol: 'IFE', quantity: 10.50, price: 210.30, value: 2208.15, change24h: 3.1, iconUrl: 'https://source.unsplash.com/random/50x50/?silver-equity' },
  ];

  const totalPortfolioValue = assets.reduce((sum, asset) => sum + asset.value, 0);
  const totalChange24hValue = assets.reduce((sum, asset) => sum + (asset.value * (asset.change24h / 100)), 0);
  const totalChange24hPercent = (totalChange24hValue / (totalPortfolioValue - totalChange24hValue)) * 100 || 0;

  const pieChartData = assets.map(asset => ({ name: asset.symbol, value: asset.value }));
  const pieChartColors = ["hsl(var(--primary))", "hsl(var(--secondary))", "hsl(var(--accent))", "#34D399", "#FBBF24"];


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-8 space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <motion.h1 
          initial={{ opacity:0, x: -20}} animate={{ opacity:1, x: 0}} transition={{ delay:0.1, duration:0.5}}
          className="text-4xl font-bold text-primary flex items-center"
        >
          <PieChart className="mr-3 h-10 w-10" /> My Portfolio
        </motion.h1>
        <motion.div initial={{ opacity:0, x: 20}} animate={{ opacity:1, x: 0}} transition={{ delay:0.2, duration:0.5}} className="flex space-x-3 mt-4 md:mt-0">
          <Button asChild className="bg-gradient-to-r from-primary to-green-400 text-primary-foreground hover:shadow-lg">
            <Link to="/trade"><PlusCircle className="mr-2 h-4 w-4" /> Add Assets</Link>
          </Button>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
        </motion.div>
      </div>

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }} className="glassmorphic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">${totalPortfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          </CardContent>
        </MotionCard>
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }} className="glassmorphic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">24h Change</CardTitle>
            <TrendingUp className={`h-4 w-4 ${totalChange24hValue >= 0 ? 'text-green-500' : 'text-red-500'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${totalChange24hValue >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {totalChange24hValue >= 0 ? '+' : ''}${Math.abs(totalChange24hValue).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className={`text-xs ${totalChange24hValue >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              ({totalChange24hPercent.toFixed(2)}%)
            </p>
          </CardContent>
        </MotionCard>
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }} className="md:col-span-2 lg:col-span-1 glassmorphic">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Asset Allocation</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center h-[100px] md:h-auto">
             <SvgPieChart data={pieChartData} colors={pieChartColors} />
          </CardContent>
        </MotionCard>
      </div>
      
      {/* Assets Table */}
      <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }} className="glassmorphic">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-foreground">Your Assets</CardTitle>
          <CardDescription className="text-muted-foreground">Detailed view of your current holdings.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Asset</TableHead>
                <TableHead>Symbol</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Value</TableHead>
                <TableHead className="text-right">24h Change</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset, index) => (
                <motion.custom 
                  key={asset.id} 
                  component={TableRow}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.05 }}
                  className="hover:bg-muted/50"
                >
                  <TableCell className="font-medium flex items-center">
                    <img  src={asset.iconUrl} alt={asset.name} className="h-6 w-6 mr-2 rounded-full" />
                    {asset.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{asset.symbol}</TableCell>
                  <TableCell className="text-right text-foreground">{asset.quantity.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-foreground">${asset.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-semibold text-foreground">${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                  <TableCell className={`text-right ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {asset.change24h.toFixed(1)}%
                  </TableCell>
                  <TableCell className="text-center">
                    <Button asChild variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/10 mr-2">
                      <Link to="/trade">Trade</Link>
                    </Button>
                  </TableCell>
                </motion.custom>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </MotionCard>
    </motion.div>
  );
};

export default PortfolioPage;