import HomePage from "@/components/Home page/fullsection";
import HeroSection from "@/components/Home page/herosection";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Mancinelli's Auto Repair Center | Denver, CO Since 1950",
  description:
    "Family-owned auto repair shop in Denver, Colorado. Trusted for 75+ years with expert service on domestic, European, Asian, hybrid & electric vehicles. Call today!",
  keywords: [
    'auto repair Denver',
    'Mancinelli auto shop',
    'family owned mechanic Denver',
    'car repair Colorado',
    'hybrid EV service Denver',
  ],
  authors: [{ name: "Mancinelli's Auto Repair Center" }],
  creator: "Mancinelli's Auto Repair Center",
  publisher: "Mancinelli's Auto Repair Center",
  alternates: {
    canonical: 'https://mancinellisautorepair.com/',
  },
  openGraph: {
    title: "Mancinelli's Auto Repair Center | Denver, CO Since 1950",
    description:
      'Denver\'s trusted family-owned auto repair shop since 1950. Expert service for all vehicle types.',
    url: 'https://mancinellisautorepair.com/',
    siteName: "Mancinelli's Auto Repair Center",
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://mancinellisautorepair.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: "Mancinelli's Auto Repair Center - Denver Since 1950",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Mancinelli's Auto Repair Center | Denver, CO",
    description: 'Family-owned auto repair in Denver since 1950.',
    images: ['https://mancinellisautorepair.com/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  },
};

export default function Home() {
  return (
   <>
   <HeroSection/>
   <HomePage/>
   </>
  );
}
