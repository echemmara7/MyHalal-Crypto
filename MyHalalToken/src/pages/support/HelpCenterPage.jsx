
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Search, LifeBuoy, BookOpen, Users, ShieldCheck, LockKeyhole } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqCategories = [
  {
    title: "Getting Started",
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    faqs: [
      { q: "How do I create an account?", a: "You can create an account by clicking the 'Sign Up' button on our homepage and following the on-screen instructions. You'll need to provide a valid email address and create a secure password." },
      { q: "What is Halal-compliant investing?", a: "Halal-compliant investing adheres to Islamic principles, which means avoiding investments in industries like alcohol, gambling, pork products, and interest-based finance. We ensure all assets on our platform are screened for Sharia compliance." },
      { q: "How do I connect my wallet?", a: "In the navigation bar, click 'Connect Wallet'. A dialog will appear with options like MetaMask, Coinbase Wallet, and WalletConnect. Select your preferred wallet and follow the prompts to authorize the connection." }
    ]
  },
  {
    title: "Trading & Portfolio",
    icon: <Users className="h-6 w-6 text-primary" />,
    faqs: [
      { q: "How do I buy or sell assets?", a: "Navigate to the 'Trade' page. Select the asset you wish to trade, enter the amount, and confirm your transaction. Ensure your wallet is connected and has sufficient funds. We are working on fiat on-ramps (USD, EUR, AED) for easier purchases." },
      { q: "Where can I see my current investments?", a: "Your current investments and portfolio performance can be viewed on the 'Portfolio' page. It provides a detailed breakdown of your assets and their value." },
      { q: "Are there any trading fees?", a: "Yes, there are small transaction fees to cover network costs and platform operations. These fees are clearly displayed before you confirm any trade. Details can be found in our 'Fee Schedule' document." }
    ]
  },
  {
    title: "Security & Compliance",
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    faqs: [
      { q: "How does MyHalal ensure asset compliance?", a: "We have a dedicated team and consult with Sharia scholars to screen every asset. Our 'Halal Assets' page provides details on the compliance status of each listed item. Our Compliance Dashboard offers more transparency." },
      { q: "Is my data secure on MyHalal?", a: "Yes, we employ state-of-the-art security measures, including encryption and multi-factor authentication (2FA), to protect your data and assets. Your private keys are never stored by us. We aim for Coinbase-level security standards." },
      { q: "What if an asset becomes non-compliant?", a: "If an asset's status changes, we will notify users immediately and may delist it or restrict trading to ensure platform integrity. This is monitored via our AI screening and Sharia board." }
    ]
  },
  {
    title: "Advanced Wallet Security (Conceptual)",
    icon: <LockKeyhole className="h-6 w-6 text-primary" />,
    faqs: [
        { q: "What are multi-signature (multi-sig) wallets?", a: "Multi-sig wallets require more than one private key to authorize a transaction, adding an extra layer of security. This is a feature often used for enhanced protection of funds, and we are exploring its integration." },
        { q: "What is cold storage?", a: "Cold storage refers to keeping cryptocurrency private keys offline, away from internet-connected devices, to protect them from hacking attempts. This is considered a best practice for securing large amounts of crypto." },
        { q: "Will MyHalal support biometric authentication?", a: "We are actively researching and planning to integrate biometric authentication (like fingerprint or facial recognition) for an even more secure and convenient login and transaction approval experience, where supported by user devices." }
    ]
  }
];

const popularTopics = [
  { title: "Understanding Zakat on Crypto", link: "/education#zakat" },
  { title: "What is a Sukuk Token?", link: "/halal-assets#SKB" },
  { title: "Risks of Crypto Investing", link: "/legal/disclaimer" },
  { title: "How to Secure Your Wallet", link: "#" }, // Could be an article in education
  { title: "Understanding Staking Rewards", link: "/staking" },
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const HelpCenterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
      faq.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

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
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 120 }}
          className="inline-block p-4 bg-primary/10 rounded-full mb-4"
        >
          <LifeBuoy className="h-16 w-16 text-primary" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-3 text-foreground"
        >
          Help Center
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
        >
          Find answers to your questions, explore guides, and learn more about MyHalal Finance.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="relative max-w-xl mx-auto"
        >
          <Input
            type="search"
            placeholder="Search for help articles (e.g., 'how to trade')"
            className="pl-10 pr-4 py-3 text-base h-14 bg-background/70 border-border focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </motion.div>
      </header>

      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {filteredCategories.map((category, catIndex) => (
              <motion.custom
                key={category.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + catIndex * 0.1, duration: 0.5 }}
                component={Card}
                className="shadow-lg glassmorphic"
              >
                <CardHeader className="flex flex-row items-center space-x-3 pb-4">
                  {category.icon}
                  <CardTitle className="text-2xl font-semibold text-foreground">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${catIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left hover:text-primary text-base font-medium">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </motion.custom>
            ))}
          </div>
          
          <aside className="space-y-8 lg:mt-0">
            <motion.custom
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              component={Card}
              className="shadow-lg glassmorphic"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-foreground">Popular Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {popularTopics.map(topic => (
                  <Link key={topic.title} to={topic.link} className="block text-primary hover:underline text-base">
                    {topic.title}
                  </Link>
                ))}
              </CardContent>
            </motion.custom>

            <motion.custom
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              component={Card}
              className="shadow-lg glassmorphic p-6 text-center bg-gradient-to-br from-primary/10 to-secondary/10"
            >
              <CardTitle className="text-xl font-semibold text-foreground mb-2">Can't find an answer?</CardTitle>
              <CardDescription className="text-muted-foreground mb-4">
                Our support team is ready to assist you.
              </CardDescription>
              <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/support/contact-us">Contact Support</Link>
              </Button>
            </motion.custom>
             <motion.custom
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              component={Card}
              className="shadow-lg glassmorphic p-6 text-center"
            >
              <CardTitle className="text-xl font-semibold text-foreground mb-2">Learn More</CardTitle>
              <CardDescription className="text-muted-foreground mb-4">
                Visit our Educational Hub for in-depth guides and tutorials.
              </CardDescription>
              <Button asChild size="lg" variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary/10">
                <Link to="/education">Go to Educational Hub</Link>
              </Button>
            </motion.custom>
          </aside>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center py-10"
        >
          <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">No results found for "{searchTerm}"</h2>
          <p className="text-muted-foreground">Try a different search term or browse categories.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default HelpCenterPage;
