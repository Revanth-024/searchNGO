import JsonLd from '@/components/JsonLd'
import GalleryClient from '@/components/pages/GalleryClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Impact Gallery — Field Photography Across AP & Telangana',
  description:
    'Real field photographs spanning desilted percolation tanks, Komatikunta before-and-after watershed revival, school WASH upgrades, and women-led enterprises.',
  path: '/gallery',
  image: '/images/before-after/chegur-after.jpg',
  keywords: ['Watershed Before After Photos', 'SEARCH NGO Gallery'],
})

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Impact Gallery', path: '/gallery' },
        ])}
      />
      <GalleryClient />
    </>
  )
}
