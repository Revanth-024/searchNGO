import JsonLd from '@/components/JsonLd'
import ProjectsClient from '@/components/pages/ProjectsClient'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Field Projects Across Andhra Pradesh & Telangana',
  description:
    'Explore CSR and institutional projects across 22 districts — watershed restoration with ITC, public infrastructure with Amazon, FPOs with NABARD, and youth skilling with JSW.',
  path: '/projects',
  image: '/images/watershed.jpg',
  keywords: ['CSR Projects India', 'ITC Watershed Prakasam', 'NABARD FPO Guntur'],
})

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <ProjectsClient />
    </>
  )
}
