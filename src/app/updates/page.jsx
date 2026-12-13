import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { AWARDS_LIST, PROJECTS_LIST } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Field Updates & Milestones',
  description:
    'Recent rural development milestones, active CSR programmes, and district recognitions across Andhra Pradesh and Telangana.',
  path: '/updates',
})

export default function UpdatesPage() {
  const activeProjects = PROJECTS_LIST.filter((p) => p.status.includes('Active'))

  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Updates', path: '/updates' },
        ])}
      />
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Updates' }]}
        eyebrow="From the Field"
        title="Updates & milestones."
        lead="Recent work, district recognitions, and ongoing milestones from the communities SEARCH partners with across Andhra Pradesh and Telangana."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
          >
            <span>Follow SEARCH on LinkedIn</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            href="/projects"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
          >
            Explore Active Projects
          </Link>
        </div>
      </PageHero>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            Active Field Programmes (2024–Present)
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {activeProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group rounded-[20px] border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all hover:border-[#0088D8] hover:bg-white hover:shadow-md"
              >
                <span className="rounded-full bg-[#E6F4FD] px-3 py-0.5 text-[11px] font-bold text-[#0056B3]">
                  {p.status}
                </span>
                <h3 className="mt-3 text-[17.5px] font-bold text-[#0E2540]">{p.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">{p.summary}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                  Read field story <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <h2 className="font-editorial mt-14 text-[30px] font-semibold text-[#0E2540]">
            Recent Recognitions
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {AWARDS_LIST.slice(0, 4).map((a) => (
              <div
                key={a.title}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5"
              >
                <div className="text-[12px] font-bold text-[#0088D8]">
                  {a.year} · {a.issuer}
                </div>
                <h3 className="mt-1.5 text-[16.5px] font-bold text-[#0E2540]">{a.title}</h3>
                <p className="mt-1 text-[13.5px] text-[#475569]">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
