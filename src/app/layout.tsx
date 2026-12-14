import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import '@/styles/styles.css';
import '@/styles/home.css';

export const metadata: Metadata = {
  title: 'City Children & Neonatal Hospital — Bhavnagar',
  description:
    'City Children & Neonatal Hospital, Bhavnagar — One stop solution for newborn, pediatric and adolescent health with Excellence, Expertise, and Empathy.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Boldonse&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="home-v2">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
