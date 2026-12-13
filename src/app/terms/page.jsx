import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description:
    'Terms governing website access, public compliance PDF downloads, volunteer submissions, and 80G/FCRA donor receipts at searchngo.org.',
  path: '/terms',
})

const TERMS = [
  {
    id: 'acceptance',
    title: 'Acceptance & permitted use',
    body: [
      'By accessing this website, you agree to these Terms of Use and our Privacy Policy. You may browse pages, download public compliance PDFs, share links, and submit inquiry or volunteer forms in good faith.',
      'Automated scraping at scale, disruptive activity, or misrepresentation of affiliation with SEARCH is prohibited.',
    ],
  },
  {
    id: 'donations',
    title: 'Donations, 80G & FCRA receipts',
    body: [
      'Indian-rupee 80G receipts are issued by email within five working days of a verified contribution. FCRA receipts for overseas contributions are issued separately upon clearance into SEARCH’s FCRA account.',
      'Donations are generally non-refundable, except in cases of genuine error or duplicate transactions reported within 30 days via our Contact page.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual property & accuracy',
    body: [
      'Original editorial text, photography, and visual design on this site are copyright © SEARCH Rural Development Society. Statutory registration certificates and audited reports may be shared only in their unaltered original form.',
      'Programme outcome counts reflect the most recently audited fiscal cycle.',
    ],
  },
  {
    id: 'law',
    title: 'Governing law',
    body: [
      'These terms are governed by the laws of India, subject to the jurisdiction of courts in Andhra Pradesh where SEARCH’s registered office is located.',
    ],
  },
]

export default function TermsPage() {
  return (
    <SiteLayout showCta={false}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Terms of Use', path: '/terms' },
        ])}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Use' }]}
        eyebrow="Legal · Terms of Use"
        title="Terms of Use."
        lead="Last updated: 15 September 2024. Governing your use of searchngo.org, public PDF downloads, volunteer submissions, and donor interactions."
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[18px] border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                On this page
              </div>
              <ul className="mt-3 space-y-2 text-[13.5px] font-semibold">
                {TERMS.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[#334155] hover:text-[#0056B3]">
                      {t.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            {TERMS.map((t) => (
              <section key={t.id} id={t.id} className="scroll-mt-24">
                <h2 className="font-editorial text-[26px] font-semibold text-[#0E2540]">
                  {t.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-[#475569]">
                  {t.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex flex-wrap gap-3 rounded-2xl border border-[#BFDDF7] bg-[#F3F9FF] p-6">
              <Link
                href="/contact"
                className="rounded-lg bg-[#0056B3] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
              >
                Contact us
              </Link>
              <Link
                href="/privacy"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2 text-[13.5px] font-semibold text-[#0E2540]"
              >
                Read Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
