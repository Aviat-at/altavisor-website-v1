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

const description = 'End-to-end software development and DevOps services. Cloud or bare metal, agile delivery with clients as active project members.';

export const metadata: Metadata = {
  title: 'Altavisor – Build. Deploy. Scale.',
  description,
  openGraph: {
    title: 'Altavisor – Build. Deploy. Scale.',
    description,
    url: 'https://altavisor.com',
    siteName: 'Altavisor',
    type: 'website',
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Altavisor – Build. Deploy. Scale.',
    description,
  },
  metadataBase: new URL('https://altavisor.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${instrumentSans.variable}`}>
      <body style={{ margin: 0 }}>
        <SkipLink />
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
