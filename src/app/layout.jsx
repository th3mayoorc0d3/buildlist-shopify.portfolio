import '@/styles/globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Providers from '@/app/providers';

export const metadata = {
  title: 'Shopify Developer Portfolio',
  description: 'Professional Shopify Developer Portfolio - High-converting stores, custom Liquid development, CRO optimization',
  openGraph: {
    title: 'Shopify Developer Portfolio',
    description: 'Professional Shopify Developer Portfolio - High-converting stores, custom Liquid development, CRO optimization',
    image: '/thumbnail.png',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body>
        <Providers>
          <Navigation />
          <main className="w-full">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
