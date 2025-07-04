import { type Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import { DemoProvider } from '../contexts/DemoContext';
import { DemoWalletProvider } from '../contexts/DemoWalletContext';
import { TokenProvider } from '../contexts/DemoTokenContext';
import { StakingProvider } from '../contexts/DemoStakingContext';
import { Walkthrough } from '../components/shared/Walkthrough';
import { DemoModeIndicator } from '../components/shared/DemoModeIndicator';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'MyHalal Crypto',
  description: 'Shariah-compliant cryptocurrency platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.variable} antialiased`}>
          <DemoProvider>
            <DemoWalletProvider>
              <TokenProvider>
                <StakingProvider>
                  {children}
                  <Walkthrough />
                  <DemoModeIndicator />
                </StakingProvider>
              </TokenProvider>
            </DemoWalletProvider>
          </DemoProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}