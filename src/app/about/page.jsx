import JsonLd from '@/components/JsonLd'
import AboutClient from '@/components/pages/AboutClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About SEARCH — 31 Years of Rural Development in AP & Telangana',
  description:
    'Founded in 1995, SEARCH works across 22 districts and 1,915+ villages in Andhra Pradesh and Telangana on watershed restoration, WASH, FPOs, and skill development.',
  path: '/about',
  keywords: ['About SEARCH NGO', 'GuideStar Platinum NGO', 'Bapatla NGO'],
})

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <AboutClient />
    </>
  )
}
