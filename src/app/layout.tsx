import type { Metadata } from 'next';
import { Syne, Instrument_Sans } from 'next/font/google';
import ThemeRegistry from '@/theme/ThemeRegistry';
import SkipLink from '@/components/SkipLink';
import { siteUrl } from '@/config/brand';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const description = 'TernOak is an AI-powered ERP platform for printing, signage, construction, manufacturing, HVAC, field-service, and growing businesses. Manage customers, pricing, jobs, production, purchasing, finance, and operations in one connected system.';

export const metadata: Metadata = {
  title: { default: 'TernOak ERP | AI-Powered Business Management Software', template: '%s · TernOak ERP' },
  description,
  applicationName: 'TernOak',
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/brand/ternoak-apple-touch-icon.png',
  },
  openGraph: {
    title: 'TernOak ERP | AI-Powered Business Management Software',
    description,
    url: siteUrl.href,
    siteName: 'TernOak',
    type: 'website',
    locale: 'en_CA',
    images: [{ url: '/brand/ternoak-social.png', width: 1200, height: 630, alt: 'TernOak — connected operations and practical AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/brand/ternoak-social.png'],
    title: 'TernOak ERP | AI-Powered Business Management Software',
    description,
  },
  // Canonical is declared per page — a canonical here is inherited by every
  // route and would collapse the whole site onto the homepage URL.
  metadataBase: siteUrl,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${instrumentSans.variable}`}>
      <body style={{ margin: 0 }}>
        <SkipLink />
        <ThemeRegistry>{children}</ThemeRegistry>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'TernOak ERP',applicationCategory:'BusinessApplication',operatingSystem:'Web',description})}} />
      </body>
    </html>
  );
}
