
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HeartHandshake as Handshake, Landmark, Zap, Heart, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

const partnershipCategories = [
  {
    title: "Islamic Financial Institutions",
    icon: <Landmark className="h-10 w-10 text-primary" />,
    description: "Collaborating with established Islamic banks and finance houses to bridge traditional Halal finance with the digital asset world. Offering co-branded services and Sharia-compliant investment products.",
    partners: [
      { name: "Al-Ameen Islamic Bank (Conceptual)", logoName: "islamic-bank-logo-green", link: "#" },
      { name: "Ethica Invest (Conceptual)", logoName: "finance-company-logo-blue", link: "#" },
    ]
  },
  {
    title: "Payment Gateways & Fintech",
    icon: <Zap className="h-10 w-10 text-secondary" />,
    description: "Integrating with secure and efficient payment solutions to facilitate seamless fiat on-ramps (USD, EUR, AED, etc.) and off-ramps for our users, ensuring transactions are smooth and Halal.",
    partners: [
      { name: "HalalPay Gateway (Conceptual)", logoName: "payment-gateway-logo-modern", link: "#" },
      { name: "Fintech Solutions Global (Conceptual)", logoName: "fintech-logo-abstract", link: "#" },
    ]
  },
  {
    title: "Charity Organizations",
    icon: <Heart className="h-10 w-10 text-destructive" />,
    description: "Partnering with reputable charity organizations to enable Zakat and Sadaqah payments directly through our platform using cryptocurrencies, and supporting charity-focused NFT initiatives.",
    partners: [
      { name: "Zakat Foundation International (Conceptual)", logoName: "charity-logo-hands", link: "#" },
      { name: "Global Sadaqah Initiative (Conceptual)", logoName: "nonprofit-logo-world", link: "#" },
    ]
  },
  {
    title: "Educational & Community Platforms",
    icon: <Handshake className="h-10 w-10 text-accent" />,
    description: "Working with educational institutions and community platforms to promote awareness and understanding of Halal crypto investing and Islamic finance principles.",
    partners: [
      { name: "Islamic Online University (Conceptual)", logoName: "university-logo-book", link: "#" },
      { name: "Muslim Youth Network (Conceptual)", logoName: "community-logo-people", link: "#" },
    ]
  }
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const PartnershipsPage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <header className="mb-16 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 120 }}
          className="inline-block p-4 bg-primary/10 rounded-full mb-4"
        >
          <Handshake className="h-16 w-16 text-primary" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-3 text-foreground"
        >
          Our Valued Partnerships
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          MyHalal Finance collaborates with leading organizations to enhance our offerings, expand adoption, and strengthen the ethical fintech ecosystem.
        </motion.p>
      </header>

      <div className="space-y-12">
        {partnershipCategories.map((category, catIndex) => (
          <motion.section 
            key={category.title}
            initial={{ opacity: 0, y:30 }}
            whileInView={{ opacity: 1, y:0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2 + catIndex * 0.1, duration: 0.5 }}
          >
            <div className="flex items-center mb-6">
              {category.icon}
              <h2 className="ml-4 text-3xl font-semibold text-foreground">{category.title}</h2>
            </div>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">{category.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {category.partners.map((partner, partnerIndex) => (
                <MotionCard
                  key={partner.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: partnerIndex * 0.1, duration: 0.4 }}
                  className="overflow-hidden shadow-lg hover:shadow-accent/20 transition-shadow duration-300 glassmorphic group"
                >
                  <CardHeader className="items-center text-center">
                    <img  
                      className="h-16 w-auto mb-3" 
                      alt={`${partner.name} Logo`}
                     src="https://images.unsplash.com/photo-1485531865381-286666aa80a9" />
                    <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">{partner.name}</CardTitle>
                  </CardHeader>
                  <CardFooter>
                    <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                      <a href={partner.link} target="_blank" rel="noopener noreferrer">
                        Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </CardFooter>
                </MotionCard>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      <motion.div 
        className="mt-20 text-center p-10 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl glassmorphic"
        initial={{ opacity: 0, y:30 }}
        whileInView={{ opacity: 1, y:0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-foreground mb-4">Interested in Partnering?</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
          If your organization shares our vision for an ethical and inclusive financial future, we'd love to explore collaboration opportunities.
        </p>
        <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
          <Link to="/support/contact-us?subject=PartnershipInquiry">
            Become a Partner
          </Link>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default PartnershipsPage;
