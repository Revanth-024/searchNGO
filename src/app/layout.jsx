import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google'
import JsonLd from '@/components/JsonLd'
import { assetPath, DEFAULT_OG_IMAGE, ORGANIZATION_JSON_LD, SITE_NAME, SITE_URL } from '@/lib/seo'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'SEARCH Rural Development Society — Whole-village change that lasts',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Working alongside rural and tribal communities across 22 districts in Andhra Pradesh and Telangana to restore watersheds, secure clean water, and empower resilient local livelihoods.',
  keywords: [
    'SEARCH NGO',
    'SEARCH Rural Development Society',
    'Watershed Restoration Andhra Pradesh',
    'Telangana Rural Development NGO',
    'Natural Resource Management',
    'WASH Rural Sanitation India',
    'Farmer Producer Organisations AP',
    'CSR Partner India NGO',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: assetPath('/images/logo.webp'),
    apple: assetPath('/images/logo.webp'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'SEARCH Rural Development Society — Whole-village change that lasts',
    description:
      '5,69,186+ lives impacted across 726+ villages in 22 districts of Andhra Pradesh and Telangana through watershed restoration, WASH, livelihoods, and youth skilling.',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 750,
        alt: 'Rejuvenated village watershed lake — SEARCH Rural Development Society',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEARCH Rural Development Society — Whole-village change that lasts',
    description:
      'Restoring rural ecosystems, safe drinking water, livelihoods, and skills across Andhra Pradesh and Telangana since 1995.',
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-[#F8FAFC] text-[#0E2540] antialiased selection:bg-[#0088D8]/20 selection:text-[#0E2540]">
        <JsonLd data={ORGANIZATION_JSON_LD} />
        {children}
      </body>
    </html>
  )
}
