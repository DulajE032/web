import type { Metadata, Viewport } from 'next';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/noto-sans-sinhala/sinhala-400.css';
import '@fontsource/noto-sans-sinhala/sinhala-700.css';
import '../globals.css';
import WebsiteJsonLd from '../../components/WebsiteJsonLd';

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL('https://agrozonexlk.me'),
  title: 'AgroZonexLk | Greenhouse Automation',
  description: 'Explore AgroZonexLk greenhouse sensors, local wireless control and an interactive growing-zone simulation.',
  alternates: {
    canonical: '/',
    languages: { en: '/', si: '/si', 'x-default': '/' }
  },
  icons: { icon: '/images/site-logo.png' },
  openGraph: {
    title: 'AgroZonexLk | Greenhouse Automation',
    description: 'Explore AgroZonexLk greenhouse sensors, local wireless control and an interactive growing-zone simulation.',
    url: '/',
    images: ['/images/techno-2026.jpg'],
    type: 'website',
    locale: 'en_LK'
  }
};

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><WebsiteJsonLd />{children}</body></html>;
}