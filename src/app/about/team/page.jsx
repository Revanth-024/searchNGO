import Link from 'next/link'
import { UserCheck } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { GOVERNING_BODY, TEAM_GROUPS } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Leadership & Governing Body',
  description:
    'Meet the leadership team, 46 field technical specialists, and 7-member governing body guiding SEARCH Rural Development Society across 22 districts.',
  path: '/about/team',
})

export default function TeamPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'Team', path: '/about/team' },
        ])}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Team' },
        ]}
        eyebrow="About · Team"
        title="The people behind the work."
        lead="Behind 1,915+ villages reached, 38 Farmer Producer Organisations seeded, and 15 lakh+ people served sits a team of field coordinators, technical specialists, and an independent governing body."
      />

      {/* Team Structure */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_GROUPS.map((group) => (
              <div
                key={group.tag}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-6"
              >
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                  {group.tag}
                </span>
                <h2 className="mt-2.5 text-[18px] font-bold text-[#0E2540]">{group.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governing Body */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[32px] font-semibold text-[#0E2540]">
            Governing Body
          </h2>
          <p className="mt-2 max-w-[640px] text-[15px] text-[#475569]">
            The board members holding SEARCH accountable to its mission, statutory transparency, and
            rural communities.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GOVERNING_BODY.map((member) => (
              <article
                key={member.name}
                className="rounded-[20px] border border-slate-200/90 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-[#0056B3]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#0E2540]">{member.name}</h3>
                    <div className="text-[12.5px] font-semibold text-[#0088D8]">{member.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-[#475569]">{member.bio}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[20px] border border-[#BFDDF7] bg-white p-7 sm:flex-row sm:items-center">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                Join Us
              </div>
              <h3 className="font-editorial mt-1 text-[24px] font-semibold text-[#0E2540]">
                The work expands faster than any single team can carry it.
              </h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                Explore open programme roles, field placements, and seasonal volunteering.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/collaborate#careers"
                className="rounded-lg bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
              >
                See open roles
              </Link>
              <Link
                href="/collaborate#volunteer"
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
              >
                Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
