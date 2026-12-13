import HomePageClient from '@/components/HomePageClient'
import JsonLd from '@/components/JsonLd'
import { buildMetadata, SITE_NAME, SITE_URL } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'SEARCH Rural Development Society — Whole-village change that lasts',
  description:
    'Working alongside rural and tribal communities across 22 districts in Andhra Pradesh and Telangana — restoring 4,534+ water bodies, WASH, FPO livelihoods, and youth skills.',
  path: '/',
  keywords: ['Kothacheruvu Watershed', 'Kothakunta Tank Chittoor', 'Whole-village development'],
})

const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={WEBSITE_JSON_LD} />
      <HomePageClient />
    </>
  )
}
