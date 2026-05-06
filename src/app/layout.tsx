import type {Metadata} from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/language-context';
import { ScrollToTop } from '@/components/scroll-to-top';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Genesis Digital Pearl | Luxury Digital Excellence',
  description: 'Genesis Digital Pearl represents the pinnacle of digital innovation, luxury stability, and sophisticated technological solutions.',
  icons: {
    icon: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
    shortcut: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
    apple: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700&display=swap" rel="stylesheet" />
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
