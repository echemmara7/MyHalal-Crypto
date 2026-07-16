import { ClerkProvider } from '@clerk/nextjs';
import { Inter } from 'next/font/google';
import type { AppProps } from 'next/app';
import '../src/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ClerkProvider {...pageProps}>
      <main className={inter.className}>
        <Component {...pageProps} />
      </main>
    </ClerkProvider>
  );
}