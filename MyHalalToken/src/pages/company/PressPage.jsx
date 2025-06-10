import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Rss, ExternalLink, CalendarDays } from 'lucide-react';

const MotionCard = motion(Card);

const pressReleases = [
  {
    id: 1,
    title: "MyHalal Finance Launches Groundbreaking Sharia-Compliant DeFi Platform",
    date: "2025-05-15",
    source: "Crypto News Today",
    category: "Platform Launch",
    excerpt: "MyHalal Finance today announced the launch of its innovative decentralized finance (DeFi) platform, offering a suite of Sharia-compliant investment and trading tools for the global Muslim community.",
    link: "#", // Placeholder, should link to actual article
    imageName: "finance,technology"
  },
  {
    id: 2,
    title: "New Partnership with Islamic Scholars Board to Ensure Halal Asset Integrity",
    date: "2025-04-28",
    source: "Halal Times",
    category: "Partnership",
    excerpt: "To further solidify its commitment to ethical finance, MyHalal has partnered with a renowned board of Islamic scholars to oversee and certify all assets listed on its platform.",
    link: "#", // Placeholder
    imageName: "islamic,conference"
  },
  {
    id: 3,
    title: "MyHalal Awarded 'Most Innovative Ethical Finance Solution 2025'",
    date: "2025-03-10",
    source: "Global Fintech Awards",
    category: "Award",
    excerpt: "MyHalal's dedication to providing accessible and Sharia-compliant financial tools has been recognized with the prestigious 'Most Innovative Ethical Finance Solution' award.",
    link: "#", // Placeholder
    imageName: "award,success"
  },
  {
    id: 4,
    title: "Expansion into Southeast Asian Markets Announced",
    date: "2025-02-01",
    source: "Asia Crypto Review",
    category: "Expansion",
    excerpt: "MyHalal Finance is excited to announce its strategic expansion into key Southeast Asian markets, aiming to serve the region's rapidly growing demand for Halal digital assets.",
    link: "#", // Placeholder
    imageName: "cityscape,asia"
  }
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const PressPage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-12"
    >
      <header className="mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-4 text-primary"
        >
          Press Room
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Stay updated with the latest news, announcements, and media coverage from MyHalal Finance.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pressReleases.map((release, index) => (
          <MotionCard 
            key={release.id}
            className="overflow-hidden shadow-lg hover:shadow-primary/30 transition-all duration-300 flex flex-col glassmorphic"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
          >
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <img  
                  className="absolute inset-0 w-full h-full object-cover"
                  alt={release.title}
                 src="https://images.unsplash.com/photo-1672582524294-ccb6595580ea" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <Badge variant="secondary" className="absolute top-4 left-4 bg-primary/80 text-primary-foreground">{release.category}</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6 flex-grow">
              <CardTitle className="text-xl font-semibold mb-2 text-foreground">{release.title}</CardTitle>
              <div className="flex items-center text-sm text-muted-foreground mb-3">
                <CalendarDays className="h-4 w-4 mr-2" />
                <span>{new Date(release.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                <span className="mx-2">|</span>
                <Rss className="h-4 w-4 mr-1" /> 
                <span>{release.source}</span>
              </div>
              <CardDescription className="text-muted-foreground line-clamp-3">{release.excerpt}</CardDescription>
            </CardContent>
            <CardFooter className="p-6 border-t border-border">
              <Button asChild variant="default" className="w-full bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90 text-primary-foreground">
                <a href={release.link} target="_blank" rel="noopener noreferrer">
                  Read Full Article <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </MotionCard>
        ))}
      </div>

      <motion.div 
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 + pressReleases.length * 0.1, duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-foreground mb-4">Media Inquiries</h2>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          For press and media-related inquiries, please contact our communications team.
        </p>
        <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
          <a href="mailto:media@myhalal.finance">Contact Media Relations</a>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default PressPage;