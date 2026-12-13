'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, FileText, Mail, X } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { ANNUAL_REPORTS } from '@/data/pagesData'

const ANATOMY = [
  {
    title: 'Programme section',
    body: 'A focus-area-by-focus-area account of the year: watersheds restored, sanitation blocks built, FPOs registered, and trainees placed.',
  },
  {
    title: 'Financial statements',
    body: 'Audited income and expenditure statement, balance sheet, and supporting notes signed off by an independent audit firm.',
  },
  {
    title: 'Governance section',
    body: 'Board composition, meeting cadence, audit committee notes, and statutory disclosures (FCRA, 80G, CSR-1, Society Registration).',
  },
  {
    title: 'Partner list',
    body: 'Every grant-making donor, government department, peer NGO, and corporate CSR contributor named transparently.',
  },
]

export default function AnnualReportsPage() {
  const [requestYear, setRequestYear] = useState(null)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submitRequest = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Impact', href: '/impact' },
          { label: 'Annual Reports' },
        ]}
        eyebrow="Impact · Annual Reports"
        title="Annual reports."
        lead="Every year SEARCH publishes an audited annual report covering programme outcomes, financials, and governance. Request a copy of any recent or archived report below."
      />

      {/* Most Recent 4 Years */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            The last four years.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ANNUAL_REPORTS.map((r) => (
              <article
                key={r.year}
                className="flex flex-col justify-between rounded-[20px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#0056B3] px-3 py-0.5 text-[12px] font-bold text-white">
                      {r.year}
                    </span>
                    <span className="text-[12px] font-semibold text-[#64748B]">{r.meta}</span>
                  </div>
                  <h3 className="mt-3 text-[19px] font-bold text-[#0E2540]">{r.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">{r.summary}</p>
                </div>

                <div className="mt-5 border-t border-slate-200/80 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setRequestYear(r.title)
                      setSent(false)
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 text-[13.5px] font-semibold text-[#0056B3] hover:text-[#0088D8]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Request a copy</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Anatomy + Archive */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            What&apos;s in a SEARCH annual report.
          </h2>
          <p className="mt-2 max-w-[660px] text-[14.5px] text-[#475569]">
            Every annual report follows the same four-part structure (roughly 60–90 pages) so
            year-on-year comparison is straightforward.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ANATOMY.map((item) => (
              <div
                key={item.title}
                className="rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-xs"
              >
                <FileText className="h-5 w-5 text-[#0088D8]" />
                <h3 className="mt-3 text-[16px] font-bold text-[#0E2540]">{item.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Archive */}
          <div className="mt-12 rounded-[20px] border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
              Earlier reports archive
            </h3>
            <p className="mt-1 text-[14px] text-[#475569]">
              Archived reports back to 2014 are shared in digital or print format upon request.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {['Annual Report 2019-20', 'Annual Report 2018-19', 'Annual Report 2017-18'].map(
                (title) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => {
                      setRequestYear(title)
                      setSent(false)
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3] hover:text-[#0056B3]"
                  >
                    <span>{title}</span>
                    <span className="text-[#0056B3]">Request →</span>
                  </button>
                )
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-lg bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
              >
                Browse projects
              </Link>
              <Link
                href="/about/awards"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
              >
                Read about compliance
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Request Copy Modal */}
      {requestYear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E2540]/60 p-4 backdrop-blur-xs"
          onClick={() => setRequestYear(null)}
        >
          <div
            className="relative w-full max-w-[460px] rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRequestYear(null)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
              Request {requestYear}
            </h3>
            {sent ? (
              <div className="mt-4 rounded-xl border border-[#BFDDF7] bg-[#F3F9FF] p-5 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-[#0056B3]" />
                <p className="mt-2 text-[14px] text-[#0E2540]">
                  We&apos;ll send the PDF copy of <strong>{requestYear}</strong> to{' '}
                  <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setRequestYear(null)}
                  className="mt-4 cursor-pointer rounded-lg bg-[#0056B3] px-4 py-2 text-[13px] font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitRequest} className="mt-4 space-y-4">
                <p className="text-[13.5px] text-[#475569]">
                  Enter your email address to receive the audited PDF report directly from our
                  communications desk.
                </p>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organisation.org"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] focus:border-[#0056B3] focus:outline-none"
                />
                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRequestYear(null)}
                    className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-[13px] font-semibold text-[#475569]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#0056B3] px-5 py-2 text-[13px] font-semibold text-white hover:bg-[#004494]"
                  >
                    Send Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </SiteLayout>
  )
}
