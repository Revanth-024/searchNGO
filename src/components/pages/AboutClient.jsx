'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Award, Building2, ShieldCheck, Users } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import {
  ABOUT_STATS,
  AWARDS_LIST,
  OPERATING_PRINCIPLES,
  TURNOVER_DATA,
} from '@/data/pagesData'

export default function AboutPage() {
  const [hoveredYear, setHoveredYear] = useState(TURNOVER_DATA[5])
  const maxTurnover = 12.5

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        eyebrow="SEARCH NGO · Est. 1995"
        title="Thirty-one years of patient work in the dryland."
        lead="Socio Economic Alternatives Research & Resource Community for Humanity (SEARCH) has worked alongside rural and tribal communities across Andhra Pradesh and Telangana — restoring watersheds, rebuilding livelihoods, and returning dignity to the land."
      />

      {/* Story + Quick Facts */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#334155] lg:col-span-7">
            <h2 className="font-editorial text-[30px] font-semibold leading-tight text-[#0E2540]">
              Our Story
            </h2>
            <p>
              SEARCH was founded in 1995 by a group of rural-development practitioners who shared a
              single conviction: that dryland poverty in Andhra Pradesh would not yield to
              short-term grants or top-down programmes. It would yield only to the slow work of
              reviving watersheds, building durable village institutions, and keeping value in the
              local economy.
            </p>
            <p>
              The first project was a single watershed in Prakasam district — fourteen villages, one
              season, a percolation tank that started holding water for the first time in a decade.
              The model that emerged — Water User Groups, seasonal monitoring, federations of
              self-help groups — became the SEARCH template across 22 districts and two states.
            </p>
            <p>
              Today SEARCH works across natural resource management; water, sanitation and hygiene;
              rural livelihoods and Farmer Producer Organisations; skill development; and public
              infrastructure. We hold GuideStar India&apos;s Platinum certification, are
              FCRA-approved, and offer 80G tax exemption to Indian donors.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bento-featured-bg rounded-[22px] border border-[#BFDDF7] p-7 shadow-xs">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0056B3]">
                Quick Facts
              </div>
              <dl className="mt-5 divide-y divide-slate-200/80">
                {ABOUT_STATS.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 py-3 text-[14px]">
                    <dt className="font-medium text-[#64748B]">{item.label}</dt>
                    <dd className="text-right font-bold text-[#0E2540]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-2">
          <div className="rounded-[20px] border border-slate-200/90 bg-white p-7 shadow-xs">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
              Vision
            </span>
            <p className="font-editorial mt-3 text-[23px] font-medium leading-snug text-[#0E2540]">
              &ldquo;To Empower Communities for Holistic Integrated Development of the Society.&rdquo;
            </p>
          </div>
          <div className="rounded-[20px] border border-slate-200/90 bg-white p-7 shadow-xs">
            <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
              Mission
            </span>
            <p className="font-editorial mt-3 text-[23px] font-medium leading-snug text-[#0E2540]">
              &ldquo;To extend all necessary state-of-the-art development support services to
              Individuals, Groups and Communities for holistic integrated development of the
              society.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Three Operating Principles */}
      <section className="border-y border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
            Patient, evidence-led, accountable.
          </h2>
          <p className="mt-2 max-w-[640px] text-[15px] text-[#475569]">
            Three core operating principles anchor every field engagement across our 22 districts.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OPERATING_PRINCIPLES.map((p) => (
              <div
                key={p.number}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <span className="text-[12px] font-bold tracking-wider text-[#0088D8]">
                  {p.number}
                </span>
                <h3 className="mt-3 text-[18px] font-bold text-[#0E2540]">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Profile + Turnover Chart */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Building2, val: '31 Years', label: 'Proven Experience since 1995' },
              { icon: Users, val: '59 Staff', label: '46 technical, 7 admin, 6 support' },
              { icon: ShieldCheck, val: 'GuideStar Platinum', label: 'Highest transparency status' },
              { icon: Award, val: 'Empanelled CBBO', label: 'NABARD, NCDC, SFAC, NAFED, TRIFED' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.val}
                  className="rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0088D8]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-[20px] font-bold text-[#0E2540]">{item.val}</div>
                  <div className="mt-1 text-[13px] text-[#64748B]">{item.label}</div>
                </div>
              )
            })}
          </div>

          {/* Interactive Audited Turnover Chart */}
          <div className="mt-10 rounded-[22px] border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                  Audited Financial Scale
                </div>
                <h3 className="font-editorial mt-1 text-[26px] font-semibold text-[#0E2540]">
                  Growth in Programme Turnover (INR Crores)
                </h3>
                <p className="mt-1 text-[13.5px] text-[#64748B]">
                  Hover over each fiscal year bar to inspect audited annual turnover.
                </p>
              </div>
              <div className="rounded-xl border border-[#BFDDF7] bg-[#F3F9FF] px-4 py-2.5 text-right">
                <div className="text-[11.5px] font-semibold text-[#64748B]">
                  FY {hoveredYear.year}
                </div>
                <div className="text-[20px] font-extrabold text-[#0056B3]">{hoveredYear.label}</div>
              </div>
            </div>

            <div className="mt-8 grid h-52 grid-cols-7 items-end gap-3 border-b border-slate-200 pb-3 sm:gap-5">
              {TURNOVER_DATA.map((bar) => {
                const heightPct = Math.round((bar.amount / maxTurnover) * 100)
                const active = hoveredYear.year === bar.year
                return (
                  <button
                    key={bar.year}
                    type="button"
                    onMouseEnter={() => setHoveredYear(bar)}
                    onFocus={() => setHoveredYear(bar)}
                    onClick={() => setHoveredYear(bar)}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2 focus:outline-none"
                  >
                    <span className="text-[11px] font-bold text-[#0E2540] opacity-80 group-hover:text-[#0056B3]">
                      {bar.label.replace(' (YTD)', '')}
                    </span>
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[56px] rounded-t-xl transition-all ${
                        active
                          ? 'bg-[#0056B3] shadow-[0_6px_18px_-4px_rgba(0,86,179,0.5)]'
                          : 'bg-[#7CC2F2] group-hover:bg-[#0088D8]'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-3 text-center text-[11.5px] font-semibold text-[#64748B] sm:gap-5">
              {TURNOVER_DATA.map((bar) => (
                <span key={bar.year}>{bar.year}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards Highlight + Sub-pages */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
                Recent Awards &amp; Recognitions
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#475569]">
                Grassroots impact validated by District Collectors, industry chambers, and CSR panels.
              </p>
            </div>
            <Link
              href="/about/awards"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0056B3] hover:text-[#0088D8]"
            >
              <span>View all awards &amp; compliance</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AWARDS_LIST.slice(0, 4).map((award) => (
              <div
                key={award.title}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5"
              >
                <span className="inline-block rounded-full bg-[#E6F4FD] px-2.5 py-0.5 text-[11px] font-bold text-[#0056B3]">
                  {award.year}
                </span>
                <h3 className="mt-3 text-[15.5px] font-bold text-[#0E2540]">{award.title}</h3>
                <p className="mt-1.5 text-[13px] text-[#64748B]">{award.detail}</p>
                <div className="mt-3 text-[12px] font-semibold text-[#0088D8]">
                  Issuer: {award.issuer}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                tag: 'About · Team',
                title: 'The people behind the work',
                desc: 'Leadership, programme leads, field coordinators, and the 7-member governing body.',
                href: '/about/team',
              },
              {
                tag: 'About · Awards',
                title: 'Recognition & compliance',
                desc: 'GuideStar Platinum, FCRA, 80G, CSR-1, NABARD empanelment, and public certificates.',
                href: '/about/awards',
              },
              {
                tag: 'About · History',
                title: '31 years, one milestone at a time',
                desc: 'From the 1995 RIDS founding in Prakasam to 22 districts and 1,915+ villages today.',
                href: '/about/history',
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-[18px] border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0088D8]/60 hover:shadow-md"
              >
                <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                  {card.tag}
                </div>
                <h3 className="mt-2 text-[17px] font-bold text-[#0E2540]">{card.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-[#64748B]">{card.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0056B3]">
                  <span>Read more</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
