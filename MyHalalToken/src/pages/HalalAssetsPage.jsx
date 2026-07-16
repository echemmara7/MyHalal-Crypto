
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, ShieldAlert, TrendingUp, SearchCheck } from 'lucide-react';

const MotionCard = motion(Card);

const HalalAssetsPage = () => {
  const halalAssets = [
    { name: 'HalalCoin (HLC)', price: '$1.25', change: '+2.5%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'A community-driven currency focused on ethical transactions and charitable giving.' },
    { name: 'ZakatToken (ZKT)', price: '$0.80', change: '-1.2%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Facilitates transparent Zakat distribution via blockchain technology, ensuring compliance.' },
    { name: 'SukukBond Token (SKB)', price: '$98.50', change: '+0.5%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Digital representation of Sharia-compliant bonds, offering fixed income opportunities.' },
    { name: 'IslamicFinance Equity (IFE)', price: '$210.30', change: '+3.1%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Tokenized equity in Halal businesses and ethical investment funds.' },
    { name: 'WaqfChain (WQF)', price: '$0.15', change: '+0.8%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'A platform for managing and donating to Waqf (Islamic endowments) projects transparently.' },
    { name: 'EthicalFund (ETF)', price: '$150.70', change: '+1.8%', certified: false, icon: <ShieldAlert className="h-8 w-8 text-yellow-500" />, description: 'A diversified fund, currently undergoing Halal certification review by our Sharia board.' },
    { name: 'RibaFreeLend (RFL)', price: '$5.50', change: '-0.5%', certified: true, icon: <CheckCircle className="h-8 w-8 text-green-500" />, description: 'Peer-to-peer lending platform based on interest-free (Qard Hasan) principles.' },
    { name: 'MurabahaTrade (MTT)', price: '$32.00', change: '+1.1%', certified: false, icon: <ShieldAlert className="h-8 w-8 text-yellow-500" />, description: 'A token facilitating cost-plus financing (Murabaha) for asset acquisition. Review in progress.' },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.07,
        duration: 0.4,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity:0, y: -20}}
          animate={{ opacity:1, y: 0}}
          transition={{ delay:0.1, duration:0.5}}
          className="text-4xl md:text-5xl font-extrabold text-primary mb-4"
        >
          Explore Halal Digital Assets
        </motion.h1>
        <motion.p 
          initial={{ opacity:0, y: -20}}
          animate={{ opacity:1, y: 0}}
          transition={{ delay:0.2, duration:0.5}}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          Discover a curated selection of Sharia-compliant cryptocurrencies and tokens. Our platform utilizes advanced AI-driven screening (conceptual) alongside expert Sharia board review to ensure ethical and financial soundness.
        </motion.p>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-6"
        >
            <Button asChild variant="outline" className="border-secondary text-secondary hover:bg-secondary/10">
                <Link to="/compliance-dashboard">
                    <SearchCheck className="mr-2 h-5 w-5" /> View Compliance Dashboard
                </Link>
            </Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {halalAssets.map((asset, index) => (
          <MotionCard
            key={asset.name}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="w-full h-full flex flex-col bg-card hover:shadow-2xl hover:border-primary/50 transition-all duration-300 ease-in-out transform hover:-translate-y-1 glassmorphic"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-semibold text-foreground">{asset.name}</CardTitle>
              {asset.icon}
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-3xl font-bold text-primary">{asset.price}</div>
              <p className={`text-sm font-medium ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {asset.change}
              </p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{asset.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center pt-4">
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${asset.certified ? 'bg-green-700/30 text-green-300 border border-green-500/50' : 'bg-yellow-700/30 text-yellow-300 border border-yellow-500/50'}`}>
                {asset.certified ? 'Halal Certified' : 'Pending Review'}
              </span>
              <Button asChild variant="outline" size="sm" className="text-primary border-primary hover:bg-primary/10 hover:text-primary/90">
                <Link to="/trade">
                  Trade <TrendingUp className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </MotionCard>
        ))}
      </div>
    </motion.div>
  );
};

export default HalalAssetsPage;
