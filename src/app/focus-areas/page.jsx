import Link from 'next/link'
import { ArrowRight, Droplet, GraduationCap, Landmark, Sprout, Users } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { FOCUS_AREAS_DETAIL } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Five Focus Areas — Integrated Rural Mission',
  description:
    'Explore SEARCH’s five interlocking domains: Natural Resource Management, WASH, Rural Livelihoods & FPOs, Skill Development, and Public Infrastructure.',
  path: '/focus-areas',
})

const ICONS = [Sprout, Droplet, Users, GraduationCap, Landmark]

const CROSS_CUTTING = [
  {
    num: '01',
    title: 'Climate resilience',
    body: 'Every programme is stress-tested against a delayed monsoon, a heatwave, and flash flooding. Climate resilience sets the design parameters across all five domains.',
  },
  {
    num: '02',
    title: 'Gender equity',
    body: 'Women lead the federations, co-design school WASH spaces, and serve on FPO boards — embedded as a design principle rather than a standalone workshop.',
  },
  {
    num: '03',
    title: 'Tribal & Adivasi inclusion',
    body: 'In the Eastern Ghats and forest-fringe mandals, programme design adapts to traditional governance, land rights, and local language.',
  },
  {
    num: '04',
    title: 'Digital MIS for village institutions',
    body: 'Federations, FPOs, and Water User Groups maintain bookkeeping on a shared digital MIS so the audit trail belongs to the village.',
  },
]

export default function FocusAreasPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Focus Areas', path: '/focus-areas' },
        ])}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Focus Areas' }]}
        eyebrow="Our Work"
        title="Five domains. One mission."
        lead="SEARCH organises its work around five interlocking domains — watershed restoration, safe sanitation (WASH), rural livelihoods, youth skilling, and public infrastructure. Durable change comes from holding all five together in the same village."
      />

      {/* Why These Five */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              Why These Five
            </span>
            <h2 className="font-editorial mt-2 text-[32px] font-semibold leading-tight text-[#0E2540]">
              Water, land, livelihoods, skills, and infrastructure — in that order.
            </h2>
          </div>
          <div className="space-y-4 text-[15px] leading-[1.75] text-[#475569] lg:col-span-7">
            <p>
              The dryland economy of Andhra Pradesh and Telangana is not a poverty problem with five
              separate causes. It is a single, cascading cycle. When the watershed empties out, soil
              follows; when soil fails, livelihoods fail; when livelihoods fail, the next generation
              migrates out.
            </p>
            <p>
              SEARCH works that cascade in reverse — starting with watershed health, layering safe
              drinking water and school sanitation, anchoring women&apos;s federations and FPOs, and
              building placement-linked skilling and resilient public buildings in the same village.
            </p>
          </div>
        </div>
      </section>

      {/* The Five Focus Areas */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
            Explore each domain.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FOCUS_AREAS_DETAIL.map((domain, idx) => {
              const Icon = ICONS[idx] || Sprout
              return (
                <Link
                  key={domain.slug}
                  href={`/focus-areas/${domain.slug}`}
                  className="group flex flex-col justify-between rounded-[20px] border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#0088D8]/60 hover:shadow-[0_18px_36px_-16px_rgba(0,86,179,0.2)]"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0088D8] transition-colors group-hover:bg-[#0088D8] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[12px] font-bold tracking-wider text-slate-300">
                        {domain.number}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[18px] font-bold text-[#0E2540]">{domain.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                      {domain.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-[12.5px] font-semibold text-[#64748B]">
                      {domain.outcomes[0].value} {domain.outcomes[0].label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cross-cutting Themes */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            Four threads that run through every focus area.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CROSS_CUTTING.map((theme) => (
              <div
                key={theme.num}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <span className="text-[12px] font-bold text-[#0088D8]">{theme.num}</span>
                <h3 className="mt-2.5 text-[16.5px] font-bold text-[#0E2540]">{theme.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">{theme.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
