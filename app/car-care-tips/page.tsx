import React from 'react'
import CarCareTipsPage from './component/section'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Car Care Tips & Maintenance Advice | Mancinelli\'s Denver Blog',
  description:
    'Expert car care tips from Denver\'s trusted mechanics. Seasonal maintenance guides, oil change intervals, brake care, winter prep, and hybrid/EV maintenance advice.',
  keywords: [
    'car care tips Denver',
    'auto maintenance advice',
    'winter car prep Colorado',
    'oil change interval guide',
    'brake maintenance tips',
    'hybrid car care',
    'EV maintenance tips',
    'seasonal auto care',
  ],
  alternates: {
    canonical: 'https://mancinellisautorepair.com/car-care-tips',
  },
  openGraph: {
    title: 'Car Care Tips & Maintenance Guides | Mancinelli\'s Denver',
    description:
      'Expert automotive maintenance advice from Denver\'s trusted family-owned shop. Seasonal tips, how-to guides & more.',
    url: 'https://mancinellisautorepair.com/car-care-tips',
    siteName: "Mancinelli's Auto Repair Center",
    locale: 'en_US',
    type: 'article',
    images: [
      {
        url: 'https://mancinellisautorepair.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Car Care Tips and Maintenance Advice',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Car Care Tips | Mancinelli\'s Denver',
    description: 'Expert car maintenance tips from Denver\'s trusted mechanics since 1950.',
    images: ['https://mancinellisautorepair.com/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Car() {
  return (
    <div>
      <CarCareTipsPage/>
    </div>
  )
}
