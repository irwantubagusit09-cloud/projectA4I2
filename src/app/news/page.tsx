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
  return <NewsClient />;
}
