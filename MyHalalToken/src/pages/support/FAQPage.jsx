import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, BookOpen, Shield, TrendingUp, DollarSign } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQPage = () => {
  const faqSections = [
    {
      id: "general",
      title: "General Questions",
      icon: <HelpCircle className="h-8 w-8 text-primary" />,
      faqs: [
        { q: "What is MyHalal Finance?", a: "MyHalal Finance is a platform dedicated to providing Sharia-compliant investment opportunities in the digital asset space. We focus on ethical screening and transparency." },
        { q: "Is MyHalal Finance available globally?", a: "We aim to serve a global audience, but availability may be subject to local regulations. Please check our terms of service for specific regional information." },
        { q: "How do I get started?", a: "Sign up for an account, complete any necessary verification, and then you can explore and invest in our listed Halal assets." }
      ]
    },
    {
      id: "halal-investing",
      title: "Halal Investing Principles",
      icon: <BookOpen className="h-8 w-8 text-secondary" />,
      faqs: [
        { q: "What makes an asset Halal?", a: "An asset is considered Halal if it aligns with Islamic principles. This means it must not involve interest (Riba), excessive uncertainty (Gharar), gambling (Maysir), or be associated with prohibited industries (e.g., alcohol, pork, conventional finance)." },
        { q: "How does MyHalal ensure assets are Sharia-compliant?", a: "We have a dedicated Sharia advisory board composed of respected scholars. They rigorously vet each asset against established Islamic finance guidelines before it's listed on our platform." },
        { q: "What is Riba and why is it prohibited?", a: "Riba refers to interest or usury, which is prohibited in Islam as it's considered exploitative. Halal finance promotes risk-sharing and asset-backed transactions instead." }
      ]
    },
    {
      id: "security",
      title: "Account Security & Platform Safety",
      icon: <Shield className="h-8 w-8 text-accent" />,
      faqs: [
        { q: "How is my data protected?", a: "We employ industry-standard security measures, including encryption, secure servers, and regular security audits to protect your data." },
        { q: "What is Two-Factor Authentication (2FA)?", a: "2FA adds an extra layer of security to your account by requiring a second form of verification (like a code from an app) in addition to your password." },
        { q: "Are my funds insured?", a: "Cryptocurrency investments are generally not insured by government bodies like traditional bank deposits. We implement robust security to protect assets held on our platform, but all investments carry risk." }
      ]
    },
    {
      id: "trading",
      title: "Trading & Transactions",
      icon: <TrendingUp className="h-8 w-8 text-green-500" />,
      faqs: [
        { q: "What are the trading fees?", a: "Our fee structure is transparent and competitive. Please refer to our dedicated 'Fees' page for detailed information on trading, deposit, and withdrawal fees." },
        { q: "How do I deposit funds?", a: "You can deposit funds using various methods, including bank transfers and cryptocurrency deposits. Specific options may vary by region." },
        { q: "How long do withdrawals take to process?", a: "Withdrawal processing times vary. Crypto withdrawals depend on network confirmations. Fiat withdrawals typically take 1-3 business days, but can sometimes take longer depending on banking systems." }
      ]
    },
    {
      id: "zakat",
      title: "Zakat on Digital Assets",
      icon: <DollarSign className="h-8 w-8 text-yellow-500" />,
      faqs: [
        { q: "Do I need to pay Zakat on my crypto investments?", a: "Yes, if your crypto holdings meet the Nisab (minimum threshold) and Haul (one lunar year of possession), Zakat is generally applicable. It's best to consult with a knowledgeable scholar for your specific situation." },
        { q: "How is Zakat calculated on digital assets?", a: "Zakat is typically 2.5% of the market value of the Zakatable assets you've held for a lunar year. The calculation can be complex for different types of tokens, so guidance is often sought." },
        { q: "Does MyHalal Finance offer Zakat calculation tools?", a: "While we provide educational resources, we currently do not offer automated Zakat calculation tools. We recommend consulting with Islamic finance experts for accurate Zakat assessment." }
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-12"
    >
      <motion.div 
        initial={{ opacity:0, y: -30}} animate={{ opacity:1, y: 0}} transition={{ delay:0.1, duration:0.5}}
        className="text-center mb-16"
      >
        <HelpCircle className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Frequently Asked Questions</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Find quick answers to common questions about MyHalal Finance and ethical investing.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {faqSections.map((section, sectionIndex) => (
          <motion.section 
            key={section.id} 
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + sectionIndex * 0.1, duration: 0.4 }}
          >
            <div className="flex items-center mb-6 p-4 bg-card/50 rounded-t-lg border-b-2 border-primary glassmorphic">
              {section.icon}
              <h2 className="ml-4 text-2xl md:text-3xl font-semibold text-foreground">{section.title}</h2>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {section.faqs.map((faq, faqIndex) => (
                <AccordionItem key={`${section.id}-${faqIndex}`} value={`${section.id}-item-${faqIndex}`} className="bg-card rounded-lg shadow-md glassmorphic overflow-hidden border-border hover:border-primary/50 transition-colors">
                  <AccordionTrigger className="px-6 py-4 text-left text-lg font-medium text-foreground hover:no-underline hover:bg-primary/5 transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 pt-0 text-muted-foreground leading-relaxed text-base">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.section>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQPage;