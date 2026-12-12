const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AgroZoneX',
  alternateName: 'AgroZoneXLK',
  url: 'https://agrozonexlk.me/'
};

export default function WebsiteJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}