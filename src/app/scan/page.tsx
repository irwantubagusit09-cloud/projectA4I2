import type { Metadata } from 'next';
import ScanClient from './scan-client';

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl (GDP) | QR Scan & Blockchain Authenticity Audit',
  description: 'Perform a secure authenticity audit. Scan your physical GDP pearl QR tag to instantly verify its origin, RFID tracking history, and blockchain DNA anchor records.',
  alternates: {
    canonical: 'https://gdppearl.com/scan',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | QR Scan & Blockchain Authenticity Audit',
    description: 'Perform a secure authenticity audit. Scan your physical GDP pearl QR tag to instantly verify its origin, RFID tracking history, and blockchain DNA anchor records.',
    url: 'https://gdppearl.com/scan',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl Verification and Audit',
      }
    ],
  },
  twitter: {
    title: 'Genesis Digital Pearl (GDP) | QR Scan & Blockchain Authenticity Audit',
    description: 'Perform a secure authenticity audit. Scan your physical GDP pearl QR tag to instantly verify its origin, RFID tracking history, and blockchain DNA anchor records.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg'],
  }
};

export default function ScanPage() {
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
        "name": "Scan",
        "item": "https://gdppearl.com/scan"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScanClient />
    </>
  );
}