import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { HISTORY_TIMELINE } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: '31-Year History & Milestones (1995–2026)',
  description:
    'From its 1995 founding as RIDS in Prakasam to SEARCH across 22 districts and 1,915+ villages — explore three decades of watershed and rural institution milestones.',
  path: '/about/history',
})

export default function HistoryPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'History', path: '/about/history' },
        ])}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'History' },
        ]}
        eyebrow="About · History"
        title="31 years of patient work."
        lead="From a single watershed in Prakasam in 1995 to 22 districts and 1,915+ villages today. These milestones trace SEARCH's growth, partnerships, and recognitions."
      />

      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            The arc of the work, year by year.
          </h2>

          <div className="mt-8 space-y-6 border-l-2 border-[#BFDDF7] pl-6 sm:pl-8">
            {HISTORY_TIMELINE.map((item) => (
              <div
                key={item.year}
                className="relative rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <span className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#0056B3] sm:-left-[41px]" />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#0056B3] px-3 py-0.5 text-[12px] font-bold text-white">
                    {item.year}
                  </span>
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-[19px] font-bold text-[#0E2540]">{item.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#475569]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="bento-featured-bg rounded-[22px] border border-[#BFDDF7] p-8">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              Looking Forward
            </span>
            <h2 className="font-editorial mt-2 text-[28px] font-semibold text-[#0E2540]">
              The next five years.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.75] text-[#334155]">
              Climate-resilient farming, district-level Farmer Producer Organisation federations,
              and a shared digital MIS for community institutions are the three priorities of our
              next five-year strategic plan. Each builds directly on the last thirty-one years of
              village partnerships.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/focus-areas"
                className="rounded-lg bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
              >
                Explore Focus Areas
              </Link>
              <Link
                href="/projects"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
              >
                Browse Field Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
