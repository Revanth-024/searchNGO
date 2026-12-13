'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { PROJECTS_LIST } from '@/data/pagesData'
import { assetPath } from '@/lib/seo'

const FOCUS_FILTERS = ['All', 'NRM', 'WASH', 'Rural Dev', 'Skill Dev', 'Infrastructure']
const DISTRICT_FILTERS = ['All', 'Guntur', 'Prakasam', 'Nandyal', 'Rangareddy']

export default function ProjectsPage() {
  const [focus, setFocus] = useState('All')
  const [district, setDistrict] = useState('All')

  const filtered = PROJECTS_LIST.filter((p) => {
    const matchFocus = focus === 'All' || p.focus === focus
    const matchDist = district === 'All' || p.district === district
    return matchFocus && matchDist
  })

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
        eyebrow="Our Work · Projects"
        title="Projects on the ground."
        lead="Flagship CSR and institutional programmes spanning 22 districts — watershed restorations, school WASH retrofits, Farmer Producer Organisations, public infrastructure, and youth skill centres."
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          {/* Filter Controls */}
          <div className="rounded-[20px] border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-2 text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                  Filter by focus area
                </div>
                <div className="flex flex-wrap gap-2">
                  {FOCUS_FILTERS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFocus(f)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                        focus === f
                          ? 'bg-[#0056B3] text-white'
                          : 'border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#0088D8]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                  Filter by district
                </div>
                <div className="flex flex-wrap gap-2">
                  {DISTRICT_FILTERS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDistrict(d)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                        district === d
                          ? 'bg-[#0E2540] text-white'
                          : 'border border-slate-200 bg-[#F8FAFC] text-[#475569] hover:border-[#0088D8]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 rounded-[20px] border border-slate-200 bg-white p-10 text-center">
              <p className="text-[15px] text-[#475569]">
                No projects match this exact filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFocus('All')
                  setDistrict('All')
                }}
                className="mt-4 cursor-pointer rounded-lg bg-[#0056B3] px-4 py-2 text-[13px] font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-slate-200/90 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#0088D8]/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={assetPath(proj.image)}
                      alt={proj.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0056B3] shadow-xs">
                      {proj.focus}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-[12px] font-semibold text-[#64748B]">
                        {proj.district}, {proj.state} · {proj.status}
                      </div>
                      <h2 className="mt-1.5 text-[17.5px] font-bold leading-snug text-[#0E2540]">
                        {proj.title}
                      </h2>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                      <span className="text-[12px] font-semibold text-[#0E2540]">
                        {proj.beneficiaries}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                        Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Explore Strip */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-slate-200 bg-white p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
                Want to see the geography or browse by domain?
              </h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                Inspect all 22 intervention districts on the interactive map or dive into each focus
                area.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/where-we-work"
                className="rounded-lg bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
              >
                View district map
              </Link>
              <Link
                href="/focus-areas"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
              >
                Browse focus areas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
