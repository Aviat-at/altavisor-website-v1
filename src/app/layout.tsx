import type { Metadata } from 'next';
import { Syne, Instrument_Sans } from 'next/font/google';
import ThemeRegistry from '@/theme/ThemeRegistry';
import SkipLink from '@/components/SkipLink';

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

const description = 'Altavisor is an AI-powered ERP platform for printing, signage, construction, manufacturing, HVAC, field-service, and growing businesses. Manage customers, pricing, jobs, production, purchasing, finance, and operations in one connected system.';

export const metadata: Metadata = {
  title: { default: 'Altavisor ERP | AI-Powered Business Management Software', template: '%s · Altavisor ERP' },
  description,
  openGraph: {
    title: 'Altavisor ERP | AI-Powered Business Management Software',
    description,
    url: 'https://altavisor.com',
    siteName: 'Altavisor',
    type: 'website',
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Altavisor ERP | AI-Powered Business Management Software',
    description,
  },
  metadataBase: new URL('https://altavisor.com'),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${instrumentSans.variable}`}>
      <body style={{ margin: 0 }}>
        <SkipLink />
        <ThemeRegistry>{children}</ThemeRegistry>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'Altavisor ERP',applicationCategory:'BusinessApplication',operatingSystem:'Web',description})}} />
      </body>
    </html>
  );
}
