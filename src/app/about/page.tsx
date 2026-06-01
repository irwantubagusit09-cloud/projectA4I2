import type { Metadata } from 'next';
import AboutClient from './about-client';

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl (GDP) | Maritime Heritage & Provenance Security',
  description: "Discover our legacy. Genesis Digital Pearl (GDP) bridges Lombok's maritime pearl cultivation history with cutting-edge blockchain provenance and asset custody security.",
  alternates: {
    canonical: 'https://gdppearl.com/about',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | Maritime Heritage & Provenance Security',
    description: "Discover our legacy. Genesis Digital Pearl (GDP) bridges Lombok's maritime pearl cultivation history with cutting-edge blockchain provenance and asset custody security.",
    url: 'https://gdppearl.com/about',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl Operations',
      }
    ],
  },
  twitter: {
    title: 'Genesis Digital Pearl (GDP) | Maritime Heritage & Provenance Security',
    description: "Discover our legacy. Genesis Digital Pearl (GDP) bridges Lombok's maritime pearl cultivation history with cutting-edge blockchain provenance and asset custody security.",
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-12%20at%2016.05.24.jpeg'],
  }
};

export default function AboutPage() {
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
        "name": "About",
        "item": "https://gdppearl.com/about"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient />
    </>
  );
}
