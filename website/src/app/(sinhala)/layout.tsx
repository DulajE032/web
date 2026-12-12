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
  title: 'AgroZonexLk | හරිතාගාර ස්වයංක්‍රීයකරණය',
  description: 'AgroZonexLk හරිතාගාර සඳහා රැහැන් රහිත සංවේදක, මධ්‍යම පාලන ඒකකය සහ වගා කලාප අනුකරණය පිළිබඳ තොරතුරු.',
  alternates: {
    canonical: '/si',
    languages: { en: '/', si: '/si', 'x-default': '/' }
  },
  icons: { icon: '/images/site-logo.png' },
  openGraph: {
    title: 'AgroZonexLk | හරිතාගාර ස්වයංක්‍රීයකරණය',
    description: 'AgroZonexLk හරිතාගාර සඳහා රැහැන් රහිත සංවේදක, මධ්‍යම පාලන ඒකකය සහ වගා කලාප අනුකරණය පිළිබඳ තොරතුරු.',
    url: '/si',
    images: ['/images/techno-2026.jpg'],
    type: 'website',
    locale: 'si_LK'
  }
};

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="si"><body><WebsiteJsonLd />{children}</body></html>;
}