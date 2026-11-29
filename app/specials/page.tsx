import React from 'react'
import SpecialsPage from './component/section'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Specials & Coupons | Auto Repair Discounts | Mancinelli\'s Denver',
  description:
    'Save on auto repair with Mancinelli\'s current specials and coupons. New customer discounts, senior & military discounts, seasonal maintenance offers. Print your coupon today!',
  keywords: [
    'auto repair coupons Denver',
    'car repair specials Colorado',
    'oil change discount Denver',
    'brake repair coupon',
    'senior discount auto repair',
    'military discount mechanic Denver',
    'new customer auto discount',
  ],
  alternates: {
    canonical: 'https://mancinellisautorepair.com/specials',
  },
  openGraph: {
    title: 'Auto Repair Specials & Coupons | Mancinelli\'s Denver',
    description:
      'Current deals, coupons & discounts on auto repair services. New customer, senior & military discounts available.',
    url: 'https://mancinellisautorepair.com/specials',
    siteName: "Mancinelli's Auto Repair Center",
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://mancinellisautorepair.com/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Auto Repair Specials and Coupons',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Specials & Coupons | Mancinelli\'s Denver',
    description: 'Save on auto repair with our current specials and coupons.',
    images: ['https://mancinellisautorepair.com/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Specialist() {
  return (
    <div>
      <SpecialsPage/>
    </div>
  )
}
