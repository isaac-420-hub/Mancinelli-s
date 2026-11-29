
import VehiclesPage from './component/section'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vehicles We Service | Domestic, European, Asian & EV | Mancinelli\'s',
  description:
    'We service all major vehicle brands: Ford, Chevy, Toyota, Honda, BMW, Mercedes, Audi, Tesla and more. Domestic, European, Asian, hybrid & electric vehicles welcome.',
  keywords: [
    'vehicles we service Denver',
    'European car repair Denver',
    'Asian auto repair Denver',
    'domestic car mechanic',
    'BMW repair Denver',
    'Toyota mechanic Denver',
    'Honda service Denver CO',
  ],
  alternates: {
    canonical: 'https://mancinellisautorepair.com/vehicles',
  },
  openGraph: {
    title: 'All Vehicle Brands Serviced | Mancinelli\'s Denver',
    description:
      'Domestic, European, Asian, hybrid & electric vehicles. We service all major brands with expert care.',
    url: 'https://mancinellisautorepair.com/vehicles',
    siteName: "Mancinelli's Auto Repair Center",
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://mancinellisautorepair.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Vehicles We Service at Mancinelli\'s',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vehicles We Service | Mancinelli\'s Denver',
    description: 'We repair all major vehicle brands - domestic, European, Asian, hybrid & EV.',
    images: ['https://mancinellisautorepair.com/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Vehicles() {
  return (
    <div>
      <VehiclesPage/>
    </div>
  )
}
