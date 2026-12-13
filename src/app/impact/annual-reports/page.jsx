import JsonLd from '@/components/JsonLd'
import AnnualReportsClient from '@/components/pages/AnnualReportsClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Audited Annual Reports (2017–2024)',
  description:
    'Read and request audited annual reports detailing SEARCH programme outcomes, financial statements, governance disclosures, and partner acknowledgements.',
  path: '/impact/annual-reports',
  keywords: ['SEARCH NGO Annual Report', 'Audited NGO Financials India'],
})

export default function AnnualReportsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Impact', path: '/impact' },
          { name: 'Annual Reports', path: '/impact/annual-reports' },
        ])}
      />
      <AnnualReportsClient />
    </>
  )
}
