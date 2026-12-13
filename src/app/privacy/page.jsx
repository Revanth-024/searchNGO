import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How SEARCH Rural Development Society collects, protects, and retains personal data under the Indian Digital Personal Data Protection Act 2023.',
  path: '/privacy',
})

const SECTIONS = [
  {
    id: 'collect',
    title: 'What data we collect',
    body: [
      'Contact form: name, email, phone, inquiry type, message, and your explicit consent to be contacted.',
      'Volunteer applications: full name, email, phone, city, areas of interest, available dates, and message.',
      'Donation processing: donor name, email, phone, and optional PAN for 80G tax receipts. Card, UPI, or netbanking credentials are entered on Razorpay’s hosted Checkout and never reach SEARCH servers.',
      'Strictly necessary cookies and privacy-preserving analytics logs are used solely to maintain site security and understand aggregate page usage.',
    ],
  },
  {
    id: 'use',
    title: 'How we use it',
    body: [
      'Form data is used exclusively to respond to inquiries and coordinate volunteer placements.',
      'Donation records are used to issue 80G or FCRA receipts and meet statutory Indian Income Tax Act and FCRA reporting obligations.',
      'We do not sell, rent, or trade personal data with third-party data brokers or advertisers.',
    ],
  },
  {
    id: 'retention',
    title: 'Data retention & your rights',
    body: [
      'Form submissions are retained for 24 months and then anonymised. Statutory donor tax records are retained for eight years as required by Indian law.',
      'Under the Indian Digital Personal Data Protection Act 2023, you may request access, rectification, erasure, or portability of your personal data by emailing info@searchngo.org with the subject “Data subject request”. We respond within 30 days.',
    ],
  },
  {
    id: 'children',
    title: "Children's privacy & transfers",
    body: [
      'SEARCH does not knowingly collect data from children under 18 via this website. School WASH programme records are collected only with institutional and parental consent.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <SiteLayout showCta={false}>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="Legal · Privacy Policy"
        title="Privacy Policy."
        lead="Last updated: 15 September 2024. This policy explains what personal information SEARCH collects, how it is used, and your rights under Indian data protection law."
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-[18px] border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                On this page
              </div>
              <ul className="mt-3 space-y-2 text-[13.5px] font-semibold">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-[#334155] hover:text-[#0056B3]">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="font-editorial text-[26px] font-semibold text-[#0E2540]">
                  {s.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-[#475569]">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-[#BFDDF7] bg-[#F3F9FF] p-6">
              <h3 className="text-[16px] font-bold text-[#0E2540]">Questions about your data?</h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                Write to <span className="font-semibold text-[#0056B3]">info@searchngo.org</span>{' '}
                or visit our{' '}
                <Link href="/contact" className="font-semibold text-[#0056B3] underline">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
