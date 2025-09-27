import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Fractional Futures - Real Estate Tokenization',
  description: 'Own a piece of real estate, powered by blockchain lotteries.',
  keywords: ['real estate', 'tokenization', 'blockchain', 'lottery', 'Base', 'DeFi'],
  authors: [{ name: 'Fractional Futures' }],
  openGraph: {
    title: 'Fractional Futures',
    description: 'Own a piece of real estate, powered by blockchain lotteries.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
