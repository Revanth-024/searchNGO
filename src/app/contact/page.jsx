import JsonLd from '@/components/JsonLd'
import ContactClient from '@/components/pages/ContactClient'
import { CONTACT_FAQS } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact SEARCH — Head Office, Field Offices & FAQs',
  description:
    'Reach SEARCH Rural Development Society in Bapatla, Guntur, Hyderabad, Anantapur, Nandyal, Kadapa, or Markapuram. Phone: +91 88856 56747, Email: info@searchngo.org.',
  path: '/contact',
  keywords: ['SEARCH NGO Contact', 'Bapatla NGO Address', 'info@searchngo.org'],
})

export default function ContactPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONTACT_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <JsonLd data={faqJsonLd} />
      <ContactClient />
    </>
  )
}
