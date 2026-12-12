import type { Metadata, Viewport } from 'next';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/noto-sans-sinhala/sinhala-400.css';
import '@fontsource/noto-sans-sinhala/sinhala-700.css';
import '../globals.css';

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  title: 'AgroZonexLk | Smart greenhouse automation',
  description: 'Explore greenhouse sensors, local wireless control and an interactive growing-zone simulation from AgroZonexLk.',
  icons: { icon: '/images/site-logo.png' },
  openGraph: { title: 'AgroZonexLk | Smart greenhouse automation', images: ['/images/techno-2026.jpg'] }
};

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="si"><body>{children}</body></html>;
}