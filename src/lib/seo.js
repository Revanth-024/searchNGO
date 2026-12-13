export const SITE_URL = 'https://searchngo.org'
export const SITE_NAME = 'SEARCH Rural Development Society'
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const DEFAULT_OG_IMAGE = '/images/og-cover.jpg'

export function assetPath(src) {
  if (!src || src.startsWith('http') || src.startsWith('data:')) return src
  return `${BASE_PATH}${src.startsWith('/') ? src : `/${src}`}`
}

export function buildMetadata({
  title,
  description,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  keywords = [],
  noIndex = false,
}) {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`
  const url = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`

  return {
    title,
    description,
    keywords: [
      'SEARCH NGO',
      'SEARCH Rural Development Society',
      'Andhra Pradesh NGO',
      'Telangana NGO',
      'Watershed Restoration',
      'Natural Resource Management',
      'Rural Development India',
      'WASH India',
      'Farmer Producer Organisations',
      ...keywords,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 750,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  }
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: 'SEARCH Rural Development Society',
  alternateName: 'Socio Economic Alternatives Research & Resource Community for Humanity',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.webp`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
  foundingDate: '1995',
  email: 'info@searchngo.org',
  telephone: '+91-88856-56747',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '#4-2-16, S.N.P. Agraharam',
    addressLocality: 'Bapatla',
    addressRegion: 'Andhra Pradesh',
    postalCode: '522101',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'State', name: 'Andhra Pradesh' },
    { '@type': 'State', name: 'Telangana' },
  ],
  taxID: 'AAGTS4946P',
  nonprofitStatus: 'Nonprofit501c3',
  sameAs: ['https://searchngo.org'],
}
