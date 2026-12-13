import JsonLd from '@/components/JsonLd'
import CollaborateClient from '@/components/pages/CollaborateClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Partner, Volunteer & Careers — Collaborate with SEARCH',
  description:
    'Partner on multi-year CSR watershed and WASH programmes, apply for field volunteering or internships, or explore careers at SEARCH in Andhra Pradesh and Telangana.',
  path: '/collaborate',
  keywords: ['CSR Partnership NGO India', 'Volunteer Rural Development AP Telangana'],
})

export default function CollaboratePage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Collaborate', path: '/collaborate' },
        ])}
      />
      <CollaborateClient />
    </>
  )
}
