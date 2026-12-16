import { DEFINITION, SITE_URL } from '@/lib/seo'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'immi',
      url: SITE_URL,
      description: DEFINITION,
      email: 'admin@immi.community',
      logo: `${SITE_URL}/images/immi.png`,
      sameAs: [
        'https://www.linkedin.com/company/immisocial',
        'https://apps.apple.com/us/app/immi/id6748417209',
        'https://play.google.com/store/apps/details?id=com.suryamoney.immiapp',
      ],
    },
    {
      '@type': ['MobileApplication', 'SoftwareApplication'],
      name: 'immi',
      operatingSystem: 'iOS',
      applicationCategory: 'SocialNetworkingApplication',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      url: 'https://apps.apple.com/us/app/immi/id6748417209',
      downloadUrl: 'https://apps.apple.com/us/app/immi/id6748417209',
      description: DEFINITION,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': ['MobileApplication', 'SoftwareApplication'],
      name: 'immi',
      operatingSystem: 'Android',
      applicationCategory: 'SocialNetworkingApplication',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      url: 'https://play.google.com/store/apps/details?id=com.suryamoney.immiapp',
      downloadUrl: 'https://play.google.com/store/apps/details?id=com.suryamoney.immiapp',
      description: DEFINITION,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
      }}
    />
  )
}
