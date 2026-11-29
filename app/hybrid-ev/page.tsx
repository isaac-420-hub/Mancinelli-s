import React from 'react'
import HybridEVPage from './component/section'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Schedule Service | Mancinelli\'s Auto Repair Denver',
  description:
    'Schedule your auto repair appointment at Mancinelli\'s in Denver, CO. Call us or fill out our online form. Family-owned since 1950.',
  openGraph: {
    title: 'Contact Mancinelli\'s Auto Repair - Denver, CO',
    description: 'Book your appointment today. Serving Denver since 1950.',
    url: 'https://mancinellisautorepair.com/contact',
    type: 'website',
  },
};

export default function Hybirds() {
  return (
    <div>
      <HybridEVPage/>
    </div>
  )
}
