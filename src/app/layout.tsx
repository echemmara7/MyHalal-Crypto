import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import '../styles/globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: {
    default: 'MyHalal Crypto — Shariah-Compliant Digital Asset Platform',
    template: '%s · MyHalal Crypto',
  },
  description:
    'Institutional-grade, Shariah-compliant crypto investing. Trade screened digital assets, earn halal staking rewards, and manage zakat — all in one compliant platform.',
  keywords: [
    'halal crypto',
    'shariah compliant',
    'islamic finance',
    'zakat',
    'halal staking',
    'digital assets',
  ],
}

export const viewport: Viewport = {
  themeColor: '#070b0a',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
