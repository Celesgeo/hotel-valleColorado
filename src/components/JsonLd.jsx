import { siteConfig } from '../config/siteConfig'

/** SEO: datos estructurados para Google (Hotel) */
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: siteConfig.brand.name,
    description: siteConfig.hero.subtitle,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ruta Nacional 76, Km 203',
      addressLocality: 'Villa Unión',
      addressRegion: 'La Rioja',
      addressCountry: 'AR',
    },
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    image: siteConfig.hero.backgroundImage,
    url: typeof window !== 'undefined' ? window.location.origin : '',
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
