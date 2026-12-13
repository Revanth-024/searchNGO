import JsonLd from '@/components/JsonLd'
import ImpactClient from '@/components/pages/ImpactClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Impact in Numbers — Audited Rural Outcomes',
  description:
    '15,00,000+ beneficiaries, 1,915+ villages, 4,200+ water bodies restored, 2.47 billion litres storage capacity, and 38 Farmer Producer Organisations across 22 districts.',
  path: '/impact',
  keywords: ['NGO Impact Metrics India', 'Water Storage Capacity Restoration', 'SHG Federations AP'],
})

export default function ImpactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Impact', path: '/impact' },
        ])}
      />
      <ImpactClient />
    </>
  )
}
