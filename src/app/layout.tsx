import React from 'react';
import { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { ThemeProvider } from '../components/theme-provider';
import { Toaster } from '../components/ui/toaster';
import { WalletProvider } from '../contexts/WalletContext';
import { TokenProvider } from '../contexts/TokenContext';
import { StakingProvider } from '../contexts/StakingContext';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'MyHalal Crypto | Halal-Compliant DeFi Platform',
  description: 'A Shariah-compliant cryptocurrency platform for Islamic finance',
  keywords: 'halal crypto, islamic finance, shariah compliant, defi, staking, zakat',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <ClerkProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <WalletProvider>
              <TokenProvider>
                <StakingProvider>
                  {children}
                  <Toaster />
                </StakingProvider>
              </TokenProvider>
            </WalletProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}