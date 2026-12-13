import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { FOCUS_AREAS_DETAIL, PROJECTS_LIST } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata, assetPath } from '@/lib/seo'

export function generateStaticParams() {
  return FOCUS_AREAS_DETAIL.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const domain = FOCUS_AREAS_DETAIL.find((d) => d.slug === slug)
  if (!domain) return {}
  return buildMetadata({
    title: domain.title,
    description: domain.tagline,
    path: `/focus-areas/${domain.slug}`,
    image: domain.image,
    keywords: [domain.title, domain.shortTitle, ...domain.districts],
  })
}

export default async function FocusAreaDetailPage({ params }) {
  const { slug } = await params
  const domain = FOCUS_AREAS_DETAIL.find((d) => d.slug === slug)
  if (!domain) notFound()

  const related = PROJECTS_LIST.filter((p) => domain.relatedProjects.includes(p.slug))

  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Focus Areas', path: '/focus-areas' },
          { name: domain.title, path: `/focus-areas/${domain.slug}` },
        ])}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Focus Areas', href: '/focus-areas' },
          { label: domain.title },
        ]}
        eyebrow={`Our Work · ${domain.shortTitle}`}
        title={domain.title}
        lead={domain.tagline}
      />

      {/* Outcomes Strip */}
      <section className="border-b border-slate-200/70 bg-white py-10">
        <div className="mx-auto grid max-w-[1220px] grid-cols-2 gap-4 px-5 sm:px-8 lg:grid-cols-4">
          {domain.outcomes.map((o) => (
            <div
              key={o.label}
              className="bento-featured-bg rounded-[18px] border border-[#BFDDF7] p-5"
            >
              <div className="text-[28px] font-extrabold tracking-tight text-[#0056B3] sm:text-[32px]">
                {o.value}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#475569]">{o.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* What We Do + Photo + Key Activities */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 text-[15px] leading-[1.75] text-[#334155] lg:col-span-7">
            <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
              What We Do
            </span>
            <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
              How {domain.shortTitle} runs in a SEARCH village.
            </h2>
            {domain.whatWeDo.map((p) => (
              <p key={p}>{p}</p>
            ))}

            <div className="pt-4">
              <h3 className="text-[16px] font-bold text-[#0E2540]">Key Activities</h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {domain.activities.map((act) => (
                  <li key={act} className="flex items-start gap-2.5 text-[13.5px] text-[#334155]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={assetPath(domain.image)}
                  alt={domain.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                  Active Footprint
                </div>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  Explore district-level deployment across Andhra Pradesh &amp; Telangana:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {domain.districts.map((dist) => (
                    <Link
                      key={dist}
                      href="/where-we-work"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-[12px] font-semibold text-[#0E2540] hover:border-[#0056B3] hover:text-[#0056B3]"
                    >
                      <MapPin className="h-3 w-3 text-[#0088D8]" />
                      {dist}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach (4 Principles) */}
      <section className="border-y border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            Four principles hold the {domain.shortTitle} work up.
          </h2>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {domain.principles.map((pr) => (
              <div
                key={pr.num}
                className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC] p-5"
              >
                <span className="text-[12px] font-bold text-[#0088D8]">{pr.num}</span>
                <h3 className="mt-2.5 text-[16px] font-bold text-[#0E2540]">{pr.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">{pr.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Quote & Related Projects */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-[22px] border border-slate-200 bg-white p-7 shadow-xs lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                Featured Field Story · {domain.featuredProject.location}
              </span>
              <h3 className="font-editorial mt-2 text-[26px] font-semibold text-[#0E2540]">
                {domain.featuredProject.title}
              </h3>
              <blockquote className="mt-4 rounded-xl border border-[#BFDDF7] bg-[#F3F9FF] p-5">
                <p className="text-[15px] italic leading-relaxed text-[#0E2540]">
                  &ldquo;{domain.featuredProject.quote}&rdquo;
                </p>
                <footer className="mt-2 text-[12.5px] font-semibold text-[#0056B3]">
                  — {domain.featuredProject.speaker}
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-6">
              <h4 className="text-[15px] font-bold text-[#0E2540]">Outcomes on the ground</h4>
              <ul className="mt-3 space-y-2.5">
                {domain.featuredProject.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0088D8]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center justify-between">
                <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
                  Related Field Projects
                </h3>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0056B3]"
                >
                  All projects <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                {related.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group rounded-[18px] border border-slate-200 bg-white p-6 transition-all hover:border-[#0088D8] hover:shadow-md"
                  >
                    <div className="flex items-center gap-2 text-[12px] font-bold text-[#0088D8]">
                      <span>{proj.focus}</span>
                      <span>·</span>
                      <span>
                        {proj.district}, {proj.state}
                      </span>
                    </div>
                    <h4 className="mt-2 text-[17px] font-bold text-[#0E2540]">{proj.title}</h4>
                    <p className="mt-1.5 text-[13.5px] text-[#475569]">{proj.summary}</p>
                    <div className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                      Read project <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  )
}
