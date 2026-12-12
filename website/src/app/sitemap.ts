import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const siteUrl = 'https://agrozonexlk.me';

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/`, si: `${siteUrl}/si`, 'x-default': `${siteUrl}/` };

  return [
    { url: `${siteUrl}/`, alternates: { languages } },
    { url: `${siteUrl}/si`, alternates: { languages } }
  ];
}