'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'

const PARTNER_TYPES = [
  'Multi-national CSR partner',
  'National foundation',
  'Bilateral development agency',
  'Indian banking group',
  'Peer NGO consortium',
  'University research partner',
]

const VOLUNTEER_AREAS = [
  'Natural Resource Management',
  'Water, Sanitation & Hygiene',
  'Rural Development',
  'Skill Development',
  'Communications',
  'Operations',
]

const CAREER_FUNCTIONS = [
  {
    title: 'Programmes',
    desc: 'NRM, WASH, livelihoods, skilling & infrastructure delivery in the field.',
  },
  {
    title: 'Monitoring & Evaluation',
    desc: 'Field data systems, impact measurement, and audit-ready reporting.',
  },
  {
    title: 'Communications',
    desc: 'Field storytelling, donor reporting, and digital documentation.',
  },
  {
    title: 'Operations & Finance',
    desc: 'Grants, statutory compliance, procurement & field operations.',
  },
]

export default function CollaboratePage() {
  const [selectedAreas, setSelectedAreas] = useState(['Natural Resource Management'])
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', dates: '', msg: '' })

  const toggleArea = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    )
  }

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Collaborate' }]}
        eyebrow="Engage · Collaborate"
        title="Work with us."
        lead="Whether you’re a CSR partner, an institutional funder, a peer NGO, a volunteer, or someone who wants to spend a season in the field — pick the path that fits."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Partner / CSR',
              desc: 'Multi-year programme partnerships anchored in audited reporting and a dedicated programme manager.',
              href: '#partners',
            },
            {
              num: '02',
              title: 'Volunteer',
              desc: 'Field placements, skills-based volunteering, and structured internship programmes across all focus areas.',
              href: '#volunteer',
            },
            {
              num: '03',
              title: 'Careers',
              desc: 'Mission-driven roles across programmes, M&E, communications, and operations.',
              href: '#careers',
            },
          ].map((path) => (
            <a
              key={path.num}
              href={path.href}
              className="group rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-[#0088D8] hover:shadow-md"
            >
              <span className="text-[12px] font-bold text-[#0088D8]">{path.num}</span>
              <h2 className="mt-1.5 text-[18px] font-bold text-[#0E2540]">{path.title}</h2>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">{path.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                Jump to section <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </PageHero>

      {/* 01 · Partners / CSR */}
      <section id="partners" className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              01 · Partners / CSR
            </span>
            <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
              Programmes, not short-term grants.
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#334155]">
              SEARCH&apos;s CSR partnership model is built around multi-year programmes anchored in
              a single village or watershed cluster. Outcomes that endure — a recovered watershed, a
              federation that runs its own audit, a placed cohort of trainees — take two to five
              years.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#334155]">
              We host multi-year programme partnerships, project-based partnerships scoped to a
              single watershed or skill centre, and employee-engagement visits. Every partnership
              includes audited reporting, quarterly briefings, and site visits.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0056B3] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#004494]"
              >
                Discuss a partnership <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] border border-slate-200 bg-[#F8FAFC] p-6">
              <h3 className="text-[16px] font-bold text-[#0E2540]">Partner Ecosystem</h3>
              <p className="mt-1 text-[13.5px] text-[#64748B]">
                Institutional ecosystems SEARCH actively collaborates alongside:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PARTNER_TYPES.map((p) => (
                  <div
                    key={p}
                    className="rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#0E2540]"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Volunteer */}
      <section id="volunteer" className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              02 · Volunteer
            </span>
            <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
              Field, office, remote.
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#475569]">
              SEARCH hosts a steady stream of volunteers and interns each year across field, design,
              statistics, and communications.
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#334155]">
              <li>
                <strong>Field placements:</strong> postings with programme teams in AP &amp; Telangana.
              </li>
              <li>
                <strong>Skills-based volunteering:</strong> pro-bono contributions from designers,
                engineers, and researchers.
              </li>
              <li>
                <strong>Internships:</strong> structured placements for students with academic
                supervision.
              </li>
              <li>
                <strong>Seasonal campaigns:</strong> cohort projects timed around kharif or rabi
                cycles.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <h3 className="text-[19px] font-bold text-[#0E2540]">Apply to volunteer</h3>
              <p className="mt-1 text-[13px] text-[#64748B]">
                We typically respond within five working days.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-[#BFDDF7] bg-[#F3F9FF] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0056B3]" />
                  <h4 className="mt-3 text-[17px] font-bold text-[#0E2540]">
                    Application received
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#475569]">
                    Thank you, {form.name || 'friend'}. Our team will contact{' '}
                    <strong>{form.email}</strong> within five working days.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 cursor-pointer rounded-lg bg-[#0056B3] px-4 py-2 text-[13px] font-semibold text-white"
                  >
                    Submit another response
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[12.5px] font-semibold text-[#0E2540]">
                      Areas of interest
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {VOLUNTEER_AREAS.map((area) => {
                        const checked = selectedAreas.includes(area)
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => toggleArea(area)}
                            className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                              checked
                                ? 'bg-[#0056B3] text-white'
                                : 'border border-slate-200 bg-[#F8FAFC] text-[#475569]'
                            }`}
                          >
                            {area}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                      Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={form.msg}
                      onChange={(e) => setForm({ ...form, msg: e.target.value })}
                      placeholder="Tell us about your background, skills, and preferred dates..."
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#0056B3] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#004494]"
                  >
                    Apply to volunteer
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Careers */}
      <section id="careers" className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
            03 · Careers
          </span>
          <h2 className="font-editorial mt-2 text-[32px] font-semibold text-[#0E2540]">
            Mission-driven roles, field-first orientation.
          </h2>
          <p className="mt-2 max-w-[680px] text-[15px] text-[#475569]">
            SEARCH hires programmes, M&amp;E, communications, and operations talent across Andhra
            Pradesh and Telangana. Growth paths run from coordinator to lead to programme manager.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_FUNCTIONS.map((role) => (
              <div
                key={role.title}
                className="flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5"
              >
                <div>
                  <h3 className="text-[17px] font-bold text-[#0E2540]">{role.title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#475569]">{role.desc}</p>
                </div>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3] hover:text-[#0088D8]"
                >
                  Express interest <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
