import type { Metadata } from 'next';
import { Lato, Outfit } from 'next/font/google';
import { SessionProvider } from './components/providers/SessionProvider';
import './globals.css';

const lato = Lato({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
});

const outfit = Outfit({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CatalogAI - AI-Powered E-commerce Catalog Generation',
  description: 'Create product catalogs in minutes with AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${lato.variable} ${outfit.variable}`}>
      <body className={lato.className}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
