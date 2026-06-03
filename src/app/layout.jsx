'use client';

import '@/styles/globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { useTheme } from '@/lib/theme';

export default function RootLayout({ children }) {
  const { mounted } = useTheme();

  if (!mounted) {
    return <div className="bg-brutalist-cream"></div>;
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Professional Shopify Developer Portfolio - High-converting stores, custom Liquid development, CRO optimization"
        />
        <meta property="og:title" content="Shopify Developer Portfolio" />
        <meta property="og:description" content="Professional Shopify Developer Portfolio - High-converting stores, custom Liquid development, CRO optimization" />
        <meta property="og:image" content="/thumbnail.png" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <title>Shopify Developer Portfolio</title>
      </head>
      <body>
        <Navigation />
        <main className="w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
