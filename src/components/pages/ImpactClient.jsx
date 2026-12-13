'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Droplet, Flame, GraduationCap, Landmark, Sprout, Users } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import {
  CERTIFIED_OUTCOMES_TABS,
  FOCUS_AREAS_DETAIL,
  IMPACT_HEADLINE_STATS,
  WHERE_WE_WORK_AP,
} from '@/data/pagesData'

const TAB_ICONS = {
  water: Droplet,
  energy: Flame,
  livelihoods: Users,
  skilling: GraduationCap,
  infra: Landmark,
}

export default function ImpactPage() {
  const [activeTabId, setActiveTabId] = useState('water')
  const activeTab =
    CERTIFIED_OUTCOMES_TABS.find((t) => t.id === activeTabId) || CERTIFIED_OUTCOMES_TABS[0]

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Impact' }]}
        eyebrow="Our Work · Impact"
        title="Impact in numbers."
        lead="Thirty-one years on, the work shows up in the watershed, the wells, the schools, and household balance sheets — these audited totals reflect what village institutions hold today."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {IMPACT_HEADLINE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs"
            >
              <div className="text-[24px] font-extrabold tracking-tight text-[#0056B3] sm:text-[28px]">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[12.5px] font-semibold text-[#475569]">{stat.label}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Impact by Focus Area */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
            Where the numbers come from.
          </h2>
          <p className="mt-2 max-w-[640px] text-[15px] text-[#475569]">
            Each domain reports its own audited outcomes — restored watersheds, sanitation blocks,
            women-led federations, placed trainees, and upgraded schools.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS_DETAIL.map((domain) => (
              <Link
                key={domain.slug}
                href={`/focus-areas/${domain.slug}`}
                className="group flex flex-col justify-between rounded-[20px] border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all hover:border-[#0088D8] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#0088D8]">{domain.number}</span>
                    <Sprout className="h-4 w-4 text-[#0088D8]" />
                  </div>
                  <h3 className="mt-2 text-[18px] font-bold text-[#0E2540]">{domain.title}</h3>
                  <dl className="mt-4 space-y-2 border-t border-slate-200/80 pt-3">
                    {domain.outcomes.slice(0, 3).map((o) => (
                      <div key={o.label} className="flex items-baseline justify-between gap-2 text-[13.5px]">
                        <dt className="text-[#64748B]">{o.label}</dt>
                        <dd className="font-bold text-[#0056B3]">{o.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                  Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Certified Outcomes Tabs */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
            Our Certified Outcomes
          </span>
          <h2 className="font-editorial mt-1 text-[32px] font-semibold text-[#0E2540]">
            Emphasizing Outcomes &amp; Impact
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {CERTIFIED_OUTCOMES_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id] || Droplet
              const active = activeTabId === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                    active
                      ? 'bg-[#0056B3] text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-[#0088D8]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 rounded-[22px] border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
            <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
              {activeTab.heading}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeTab.metrics.map((m) => (
                <div
                  key={m.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5"
                >
                  <div className="text-[24px] font-extrabold text-[#0056B3]">{m.value}</div>
                  <div className="mt-1 text-[14.5px] font-bold text-[#0E2540]">{m.title}</div>
                  <p className="mt-1 text-[13px] text-[#64748B]">{m.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#BFDDF7] bg-[#F3F9FF] px-5 py-4 text-[13.5px] text-[#0E2540]">
              <span className="font-bold text-[#0056B3]">Key Highlights &amp; Insights: </span>
              {activeTab.highlight}
            </div>
          </div>
        </div>
      </section>

      {/* Top 8 Districts & Stories */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
                22 districts, two states.
              </h2>
              <p className="mt-1.5 text-[14.5px] text-[#475569]">
                Our deepest active footprints by village count.
              </p>
            </div>
            <Link
              href="/where-we-work"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0056B3]"
            >
              View district map <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {WHERE_WE_WORK_AP.slice(0, 8).map((d) => (
              <Link
                key={d.name}
                href={d.projectLink}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5 transition-colors hover:border-[#0088D8] hover:bg-white"
              >
                <div className="text-[16px] font-bold text-[#0E2540]">{d.name}</div>
                <div className="mt-1 text-[13px] font-semibold text-[#0056B3]">
                  {d.villages} villages · AP
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            <blockquote className="rounded-[20px] border border-[#BFDDF7] bg-[#F3F9FF] p-6">
              <p className="text-[16px] font-medium leading-relaxed text-[#0E2540]">
                &ldquo;The new facilities at the PHC have completely transformed local healthcare
                delivery.&rdquo;
              </p>
              <footer className="mt-3 flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#64748B]">— Local Resident, Rangareddy</span>
                <Link
                  href="/projects/amazon-infrastructure-rangareddy"
                  className="font-semibold text-[#0056B3]"
                >
                  Read the project →
                </Link>
              </footer>
            </blockquote>

            <blockquote className="rounded-[20px] border border-[#BFDDF7] bg-[#F3F9FF] p-6">
              <p className="text-[16px] font-medium leading-relaxed text-[#0E2540]">
                &ldquo;Restoring our community lands with native trees brings life back to our
                village.&rdquo;
              </p>
              <footer className="mt-3 flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#64748B]">
                  — Community Leader, Rangareddy
                </span>
                <Link
                  href="/projects/aws-green-cover-rangareddy"
                  className="font-semibold text-[#0056B3]"
                >
                  Read the project →
                </Link>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
