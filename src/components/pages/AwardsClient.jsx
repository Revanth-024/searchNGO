'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Award, FileCheck2, ShieldCheck } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { AWARDS_LIST, COMPLIANCE_ITEMS } from '@/data/pagesData'

const CATEGORIES = ['All', 'Impact', 'Recognition', 'Transparency']

export default function AwardsPage() {
  const [filter, setFilter] = useState('All')

  const visibleAwards =
    filter === 'All' ? AWARDS_LIST : AWARDS_LIST.filter((a) => a.category === filter)

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Awards & Compliance' },
        ]}
        eyebrow="About · Awards"
        title="Recognition & compliance."
        lead="Audited financials, FCRA approval, 80G tax exemption, and GuideStar India Platinum certification — earned through 31 years of accountable grassroots delivery."
      />

      {/* Filterable Awards */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
                Earned, not bought.
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#475569]">
                Filter recognitions by category across CSR bodies, District Collectors, and NABARD.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all ${
                    filter === cat
                      ? 'bg-[#0056B3] text-white'
                      : 'border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#0088D8]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleAwards.map((award) => (
              <article
                key={`${award.year}-${award.title}`}
                className="flex items-start gap-4 rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0056B3]">
                  <Award className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0056B3] border border-slate-200">
                      {award.category}
                    </span>
                    <span className="text-[12px] font-bold text-[#64748B]">{award.year}</span>
                  </div>
                  <h3 className="mt-2 text-[16.5px] font-bold text-[#0E2540]">{award.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">{award.detail}</p>
                  <div className="mt-2.5 text-[12px] font-semibold text-[#0088D8]">
                    {award.issuer}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Statutory Compliance & Certificates */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Compliance &amp; Registration</span>
            </div>
            <h2 className="font-editorial mt-2 text-[30px] font-semibold text-[#0E2540]">
              Every claim is documented.
            </h2>
            <p className="mt-2 text-[14.5px] text-[#475569]">
              Our statutory registrations and audited filings are public records available to donors,
              CSR committees, and partner institutions.
            </p>

            <dl className="mt-6 divide-y divide-slate-200 rounded-[18px] border border-slate-200 bg-white px-5">
              {COMPLIANCE_ITEMS.map((c) => (
                <div key={c.label} className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-[13.5px]">
                  <dt className="font-medium text-[#64748B]">{c.label}</dt>
                  <dd className="font-bold text-[#0E2540]">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[20px] border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
              <h3 className="text-[18px] font-bold text-[#0E2540]">Statutory Certificates</h3>
              <p className="mt-1 text-[13.5px] text-[#64748B]">
                Official filings available from our compliance desk or public portal.
              </p>

              <div className="mt-5 space-y-2.5">
                {[
                  { name: '80G Tax Exemption Certificate', href: 'https://searchngo.org/assets/80g-certificate.pdf' },
                  { name: '12A Income Tax Registration', href: '/contact' },
                  { name: 'FCRA Registration Certificate', href: 'https://searchngo.org/assets/fcra-certificate.pdf' },
                  { name: 'CSR-1 Form (MCA)', href: '/contact' },
                  { name: 'Society Registration Certificate (509/1995)', href: 'https://searchngo.org/assets/society-registration.pdf' },
                ].map((doc) => (
                  <a
                    key={doc.name}
                    href={doc.href}
                    target={doc.href.startsWith('http') ? '_blank' : undefined}
                    rel={doc.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 text-[13.5px] font-semibold text-[#0E2540] transition-colors hover:border-[#0056B3] hover:text-[#0056B3]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FileCheck2 className="h-4 w-4 text-[#0088D8]" />
                      {doc.name}
                    </span>
                    <span className="text-[12px] text-[#0056B3]">
                      {doc.href.startsWith('http') ? 'PDF ↗' : 'Request →'}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-5 text-[13px] text-[#64748B]">
                Need audited financial statements?{' '}
                <Link href="/impact/annual-reports" className="font-semibold text-[#0056B3] underline">
                  Browse Annual Reports
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
