export default function AutoRepairSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: "Mancinelli's Auto Repair Center",
    description:
      'Family-owned auto repair shop in Denver, Colorado, serving customers since 1950. Specializing in domestic, European, Asian, hybrid, and electric vehicles.',
    url: 'https://mancinellisautorepair.com',
    telephone: '+1-303-555-0123', // شماره واقعی
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1234 W Colfax Ave', // آدرس واقعی
      addressLocality: 'Denver',
      addressRegion: 'CO',
      postalCode: '80204',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 39.7392,
      longitude: -104.9903,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:30',
        closes: '17:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '08:00',
        closes: '13:00',
      },
    ],
    priceRange: '$$',
    image: 'https://mancinellisautorepair.com/opengraph-image',
    sameAs: [
      'https://www.facebook.com/mancinellis',
      'https://www.google.com/maps',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '127',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}