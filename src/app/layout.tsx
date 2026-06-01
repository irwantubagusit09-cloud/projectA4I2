import type {Metadata} from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/language-context';
import { ScrollToTop } from '@/components/scroll-to-top';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  metadataBase: new URL('https://gdppearl.com'),
  title: {
    default: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
    template: '%s | Genesis Digital Pearl (GDP)'
  },
  description: 'Genesis Digital Pearl (GDP) is the premier digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives supporting the pearl industry ecosystem.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
    description: 'Genesis Digital Pearl (GDP) is the premier digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives.',
    url: 'https://gdppearl.com',
    siteName: 'Genesis Digital Pearl',
    images: [
      {
        url: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
        width: 1200,
        height: 630,
        alt: 'Genesis Digital Pearl Platform',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genesis Digital Pearl (GDP) | Pearl Provenance & Digital Asset Platform',
    description: 'Genesis Digital Pearl (GDP) is the premier digital platform for pearl provenance, asset traceability, authentication, and digital transformation initiatives.',
    images: ['/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg'],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://gdppearl.com/#organization",
    "name": "Genesis Digital Pearl",
    "url": "https://gdppearl.com",
    "email": "partnership@gdppearl.com",
    "logo": "https://gdppearl.com/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg",
    "description": "Digital Pearl Provenance and Asset Traceability Platform"
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://gdppearl.com/#website",
    "name": "Genesis Digital Pearl (GDP)",
    "url": "https://gdppearl.com"
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground overflow-x-hidden" suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <ScrollToTop />
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
