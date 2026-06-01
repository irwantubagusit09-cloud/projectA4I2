import type { Metadata } from 'next';
import NewsClient from './news-client';

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl (GDP) | Industry News & Strategic Partnerships',
  description: 'Stay updated with the latest technological developments, strategic corporate alliances, and regional digital transformation updates from the Lombok pearl grids.',
  alternates: {
    canonical: 'https://gdppearl.com/news',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | Industry News & Strategic Partnerships',
    description: 'Stay updated with the latest technological developments, strategic corporate alliances, and regional digital transformation updates from the Lombok pearl grids.',
    url: 'https://gdppearl.com/news',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-11%20at%2022.18.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl News and Media',
      }
    ],
  },
  twitter: {
    title: 'Genesis Digital Pearl (GDP) | Industry News & Strategic Partnerships',
    description: 'Stay updated with the latest technological developments, strategic corporate alliances, and regional digital transformation updates from the Lombok pearl grids.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-11%20at%2022.18.41.jpeg'],
  }
};

export default function NewsPage() {
  const breadcrumbJson = {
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
        "name": "News",
        "item": "https://gdppearl.com/news"
      }
    ]
  };

  const articleJson = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://gdppearl.com/news"
    },
    "headline": "Lombok South Sea Pearl Cultivation Efficiency Reaches Record Highs",
    "description": "PT. Genesis Digital Pearl achieves outstanding harvest efficiency across Lombok marine grids via AI-driven water quality monitoring and IoT telemetry.",
    "image": "https://gdppearl.com/asset%20foto/WhatsApp%20Image%202026-02-10%20at%2018.25.31.jpeg",
    "datePublished": "2024-10-12T08:00:00+08:00",
    "dateModified": "2026-06-01T18:40:00+08:00",
    "author": {
      "@type": "Organization",
      "name": "Genesis Digital Pearl",
      "url": "https://gdppearl.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Genesis Digital Pearl",
      "logo": {
        "@type": "ImageObject",
        "url": "https://gdppearl.com/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }}
      />
      <NewsClient />
    </>
  );
}
