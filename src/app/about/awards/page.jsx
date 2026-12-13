import JsonLd from '@/components/JsonLd'
import AwardsClient from '@/components/pages/AwardsClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Awards, Certifications & Statutory Compliance',
  description:
    'CSR BOX Doing Good for Environment 2025, ASSOCHAM Water Conservation award, GuideStar India Platinum transparency certification, FCRA, 80G, and CSR-1 registrations.',
  path: '/about/awards',
  keywords: ['FCRA 010190397', '80G NGO India', 'CSR-1 Registered NGO', 'GuideStar Platinum'],
})

export default function AwardsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Awards & Compliance', path: '/about/awards' },
        ])}
      />
      <AwardsClient />
    </>
  )
}
