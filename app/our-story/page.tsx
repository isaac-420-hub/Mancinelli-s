import React from 'react'
import OurStoryPage from './component/section'
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story | Mancinelli\'s Auto Repair - Denver Since 1950',
  description:
    'Learn about Mancinelli\'s Auto Repair Center, a family-owned Denver auto shop serving the community since 1950.',
  openGraph: {
    title: 'Our Story - Mancinelli\'s Auto Repair',
    description: 'Three generations of trusted auto repair in Denver, CO.',
    url: 'https://mancinellisautorepair.com/our-story',
    type: 'website',
  },
};

export default function OurStory() {
  return (
    <div>
      <OurStoryPage/>
    </div>
  )
}
