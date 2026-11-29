
import ServicesPage from './component/sections'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Auto Repair Services | Mancinelli\'s - Denver, CO',
  description:
    'Full-service auto repair in Denver since 1950. Brakes, oil changes, diagnostics, hybrid & EV service, and more. Family-owned and trusted.',
  openGraph: {
    title: 'Auto Repair Services | Mancinelli\'s Auto Repair',
    description:
      'Comprehensive auto repair services in Denver, CO. Domestic, European, Asian, hybrid, and electric vehicles.',
    url: 'https://mancinellisautorepair.com/services',
    siteName: "Mancinelli's Auto Repair Center",
    locale: 'en_US',
    type: 'website',
  },
};


export default function Service() {
  return (
    <div>
      <ServicesPage/>
    </div>
  )
}
