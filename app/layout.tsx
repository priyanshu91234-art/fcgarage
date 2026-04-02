import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import StickyQuoteButton from '@/components/ui/StickyQuoteButton';

export const metadata: Metadata = {
  title: 'FC Garage Wraps | Premium Car Wraps & Automotive Styling',
  description:
    'Transform your vehicle with FC Garage Wraps. Premium vinyl wraps, chrome delete, coilovers, and custom automotive work. Based in Delhi. Book your consultation today.',
  keywords: [
    'car wraps Delhi',
    'vinyl wrap',
    'chrome delete',
    'car modification',
    'FC Garage Wraps',
    'automotive styling',
    'car coilovers',
    'custom car wrap',
  ],
  openGraph: {
    title: 'FC Garage Wraps | Premium Car Wraps & Automotive Styling',
    description:
      'Your car deserves more than factory paint. Premium wraps & performance upgrades.',
    type: 'website',
    url: 'https://fcgaragewraps.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="noise-overlay">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyQuoteButton />
      </body>
    </html>
  );
}
