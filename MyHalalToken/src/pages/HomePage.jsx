import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, TrendingUp, CheckCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const MotionCard = motion(Card);

const HomePage = () => {
  const [halalAssets, setHalalAssets] = useState([
    { name: 'HalalCoin (HLC)', price: '$1.25', change: '+2.5%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'A community-driven currency focused on ethical transactions.' },
    { name: 'ZakatToken (ZKT)', price: '$0.80', change: '-1.2%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Facilitates transparent Zakat distribution via blockchain.' },
    { name: 'SukukBond Token (SKB)', price: '$98.50', change: '+0.5%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Digital representation of Sharia-compliant bonds.' },
    { name: 'EthicalFund (ETF)', price: '$150.70', change: '+1.8%', certified: false, icon: <ShieldAlert className="h-8 w-8 text-yellow-500" />, description: 'A diversified fund, currently undergoing Halal certification review.' },
  ]);

  // Fetch live data simulation (replace with real API call)
  useEffect(() => {
    async function fetchLiveData() {
      // Simulate fetching updated prices and changes
      // In real implementation, fetch from an API
      const updatedAssets = halalAssets.map(asset => {
        // Randomly adjust price and change for demo
        const randomChange = (Math.random() * 2 - 1).toFixed(2);
        const priceNumber = parseFloat(asset.price.replace('$', ''));
        const newPrice = (priceNumber + parseFloat(randomChange)).toFixed(2);
        const changePercent = ((parseFloat(randomChange) / priceNumber) * 100).toFixed(2);
        return {
          ...asset,
          price: `$${newPrice}`,
          change: (changePercent >= 0 ? '+' : '') + `${changePercent}%`,
        };
      });
      setHalalAssets(updatedAssets);
    }

    const intervalId = setInterval(fetchLiveData, 10000); // Update every 10 seconds
    return () => clearInterval(intervalId);
  }, []);

  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center py-16 rounded-xl glassmorphic shadow-2xl overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(rgba(var(--background-rgb), 0.8), rgba(var(--background-rgb), 0.8)), url(https://source.unsplash.com/random/1600x900/?abstract,finance,islamic)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="relative z-10 px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-green-400 to-secondary"
          >
            Invest with Faith. Prosper Ethically.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10"
          >
            MyHalal brings you a secure and transparent platform for Sharia-compliant cryptocurrency and digital asset investments.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }} 
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Button size="lg" asChild className="bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90 text-primary-foreground shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out px-10 py-6 text-lg">
              <Link to="/halal-assets">
                Explore Halal Assets <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out px-10 py-6 text-lg">
              <Link to="/company/about-us">
                Learn More
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Featured Halal Assets Section */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Halal Assets</h2>
          <Button variant="link" asChild className="text-primary hover:text-primary/80">
            <Link to="/halal-assets">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {halalAssets.map((asset, index) => (
            <MotionCard
              key={asset.name}
              variants={featureVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={index}
              className="w-full h-full flex flex-col bg-card hover:shadow-2xl hover:border-primary/50 transition-all duration-300 ease-in-out transform hover:-translate-y-1 glassmorphic"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold text-foreground">{asset.name}</CardTitle>
                {asset.icon}
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-3xl font-bold text-primary">{asset.price}</div>
                <p className={`text-sm ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {asset.change}
                </p>
                <p className="text-xs text-muted-foreground mt-2">{asset.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${asset.certified ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {asset.certified ? 'Halal Certified' : 'Pending Review'}
                </span>
                <Button asChild variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  <Link to="/trade">
                    Trade <TrendingUp className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </MotionCard>
          ))}
        </div>
      </section>

      {/* Why MyHalal Section */}
      <section className="py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Why Choose MyHalal?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Sharia Compliant', description: 'All assets are rigorously screened for Halal compliance by experts.', icon: <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" /> },
            { title: 'Secure Platform', description: 'State-of-the-art security measures to protect your investments.', icon: <ShieldAlert className="h-12 w-12 text-secondary mx-auto mb-4" /> },
            { title: 'Transparent Operations', description: 'Clear insights into asset screening and platform operations.', icon: <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" /> },
          ].map((feature, index) => (
            <MotionCard
              key={feature.title}
              variants={featureVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={index + halalAssets.length}
              className="w-full text-center p-6 bg-card hover:shadow-xl transition-shadow duration-300 glassmorphic"
            >
              {feature.icon}
              <CardTitle className="text-xl font-semibold text-foreground mb-2">{feature.title}</CardTitle>
              <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
            </MotionCard>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
