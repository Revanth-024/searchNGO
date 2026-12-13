import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import GeographicFootprint from '@/components/GeographicFootprint'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { WHERE_WE_WORK_AP, WHERE_WE_WORK_TG } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Where We Work — 22 Districts Across AP & Telangana',
  description:
    'Interactive geographic footprint across 17 districts in Andhra Pradesh and 5 districts in Telangana, reaching 1,915+ villages in dryland and coastal corridors.',
  path: '/where-we-work',
})

export default function WhereWeWorkPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Where We Work', path: '/where-we-work' },
        ])}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Where We Work' }]}
        eyebrow="Our Work · Where We Work"
        title="22 districts. Two states. One ecosystem."
        lead="From the Eastern Ghats to the Rayalaseema rain shadow, SEARCH operates in 22 districts across Andhra Pradesh and Telangana. Hover any district on the map for village coverage, or explore the full directory below."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bento-featured-bg rounded-2xl border border-[#BFDDF7] p-5">
            <div className="text-[28px] font-extrabold text-[#0056B3]">1,915+</div>
            <div className="text-[13px] font-semibold text-[#475569]">
              Villages reached across both states
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-[28px] font-extrabold text-[#0E2540]">17 Districts</div>
            <div className="text-[13px] font-semibold text-[#64748B]">
              Andhra Pradesh · 5 flagship projects
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="text-[28px] font-extrabold text-[#0E2540]">5 Districts</div>
            <div className="text-[13px] font-semibold text-[#64748B]">
              Telangana · 3 flagship projects
            </div>
          </div>
        </div>
      </PageHero>

      {/* Interactive SVG Map Component */}
      <GeographicFootprint />

      {/* Andhra Pradesh 17 Districts */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
              Andhra Pradesh
            </h2>
            <span className="text-[13px] font-bold text-[#0056B3]">17 districts</span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHERE_WE_WORK_AP.map((d) => (
              <Link
                key={d.name}
                href={d.projectLink}
                className="group flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5 transition-all hover:border-[#0088D8] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#0E2540]">{d.name}</h3>
                    <span className="text-[12.5px] font-bold text-[#0056B3]">
                      {d.villages} villages
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {d.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">{d.summary}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0056B3]">
                  Browse projects <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Telangana 5 Districts */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">Telangana</h2>
            <span className="text-[13px] font-bold text-[#0088D8]">5 districts</span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHERE_WE_WORK_TG.map((d) => (
              <Link
                key={d.name}
                href={d.projectLink}
                className="group flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white p-5 transition-all hover:border-[#0088D8] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-[#0E2540]">{d.name}</h3>
                    <span className="text-[12.5px] font-bold text-[#0056B3]">
                      {d.villages} villages
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {d.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">{d.summary}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0056B3]">
                  Browse projects <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          {/* Why This Geography */}
          <div className="mt-12 rounded-[22px] border border-slate-200 bg-white p-7 sm:p-9">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              Programme Reach
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-semibold text-[#0E2540]">
              Why this geography.
            </h2>
            <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-[#475569]">
              <p>
                SEARCH did not pick 22 districts across two states by accident. The geography forms
                a single dryland belt — the rain-shadow districts of Rayalaseema, the cyclone-prone
                Bay-of-Bengal coast, and interior Telangana mandals. Watershed contiguity, not state
                borders, sets the operating boundary.
              </p>
              <p>
                Our deepest village footprint sits in Guntur (132 villages), Anantapur (124
                villages), Chittoor (96 villages), and Krishna (88 villages) — where SEARCH has
                anchored long-running watershed and community livelihood institutions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
