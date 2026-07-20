import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://poster-phi-ebon.vercel.app'),
  title: {
    default: 'Jayshuaz Software Solutions - BnB OTA Growth',
    template: '%s | Jayshuaz Software Solutions',
  },
  description:
    'Airbnb, Booking.com, channel manager, rate, calendar, and reputation support for BnB owners.',
  openGraph: {
    title: 'Jayshuaz Software Solutions',
    description: 'From listing to booking - practical OTA support for BnB owners.',
    images: ['/jayshuaz-marketing-poster.png'],
  },
  icons: {
    icon: '/jayshuaz-logo-new.png',
    apple: '/jayshuaz-logo-new.png',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Jayshuaz Software Solutions',
  description: 'Airbnb onboarding, Booking.com setup, OTA management, and BnB growth support.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://poster-phi-ebon.vercel.app',
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://poster-phi-ebon.vercel.app'}/jayshuaz-logo-new.png`,
  telephone: '+254718612803',
  email: 'softwaresolutionsjayshuaz@gmail.com',
  address: { '@type': 'PostalAddress', addressCountry: 'KE' },
  areaServed: 'Worldwide',
  serviceType: ['Airbnb Onboarding', 'Booking.com Onboarding', 'Channel Management'],
  sameAs: ['https://wa.me/254718612803'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
