import type { Metadata } from 'next';
import ServicesClient from './services-client';

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl (GDP) | Digital Twin & Supply Chain Services',
  description: 'Explore our enterprise capabilities including physical RFID tagging, blockchain DNA-anchoring, and dynamic secure digital twins for the global pearl trade.',
  alternates: {
    canonical: 'https://gdppearl.com/services',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | Digital Twin & Supply Chain Services',
    description: 'Explore our enterprise capabilities including physical RFID tagging, blockchain DNA-anchoring, and dynamic secure digital twins for the global pearl trade.',
    url: 'https://gdppearl.com/services',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl Platform Services',
      }
    ],
  },
  twitter: {
    title: 'Genesis Digital Pearl (GDP) | Digital Twin & Supply Chain Services',
    description: 'Explore our enterprise capabilities including physical RFID tagging, blockchain DNA-anchoring, and dynamic secure digital twins for the global pearl trade.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg'],
  }
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://gdppearl.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://gdppearl.com/services"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesClient />
    </>
  );
}
