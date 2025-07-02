import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '../components/ui/button';
import { HeroSection } from '../components/layout/HeroSection';
import { FeatureSection } from '../components/layout/FeatureSection';
import { TokensSection } from '../components/layout/TokensSection';
import { StakingSection } from '../components/layout/StakingSection';
import { PartnersSection } from '../components/layout/PartnersSection';
import { FAQSection } from '../components/layout/FAQSection';

export const metadata: Metadata = {
  title: 'MyHalal Crypto | Home',
  description: 'Welcome to MyHalal Crypto - Halal-Compliant DeFi Platform',
};

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection
        title="Halal-Compliant DeFi Platform"
        subtitle="Invest, stake, and trade with confidence knowing your assets are Shariah-compliant"
        cta={
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button size="lg" asChild>
              <Link href="/dashboard">Launch App</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/education">Learn More</Link>
            </Button>
          </div>
        }
      />

      <FeatureSection
        features={[
          {
            title: 'Halal Compliance',
            description: 'All assets are vetted by Islamic scholars to ensure Shariah compliance',
            icon: 'shield',
          },
          {
            title: 'Staking Rewards',
            description: 'Earn halal returns through our tiered staking program',
            icon: 'trending-up',
          },
          {
            title: 'Zakat Calculator',
            description: 'Easily calculate and pay your Zakat obligations on crypto assets',
            icon: 'calculator',
          },
          {
            title: 'NFT Marketplace',
            description: 'Buy, sell, and collect halal-certified digital assets',
            icon: 'image',
          },
        ]}
      />

      <TokensSection />
      
      <StakingSection />
      
      <PartnersSection />
      
      <FAQSection
        faqs={[
          {
            question: 'What makes MyHalal Crypto Shariah-compliant?',
            answer: 'Our platform adheres to Islamic finance principles by avoiding interest (riba), excessive uncertainty (gharar), and gambling (maysir). All listed assets are vetted by our Shariah board.',
          },
          {
            question: 'How does halal staking work?',
            answer: 'Our staking mechanism is based on profit-sharing principles rather than interest. Returns come from real economic activity and platform growth.',
          },
          {
            question: 'How is Zakat calculated on crypto assets?',
            answer: 'Zakat is calculated at 2.5% of your eligible crypto holdings that have been in your possession for a full lunar year and exceed the nisab threshold.',
          },
          {
            question: 'Are all cryptocurrencies on the platform halal?',
            answer: 'Yes, we only list cryptocurrencies that have passed our Shariah compliance screening process.',
          },
        ]}
      />
    </main>
  );
}