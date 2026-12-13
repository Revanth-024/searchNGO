import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { PROJECTS_LIST } from '@/data/pagesData'
import { buildBreadcrumbJsonLd, buildMetadata, assetPath } from '@/lib/seo'

export function generateStaticParams() {
  return PROJECTS_LIST.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const proj = PROJECTS_LIST.find((p) => p.slug === slug)
  if (!proj) return {}
  return buildMetadata({
    title: `${proj.title} (${proj.district}, ${proj.state})`,
    description: proj.lead,
    path: `/projects/${proj.slug}`,
    image: proj.image,
    keywords: [proj.title, proj.district, proj.focus, proj.partner],
  })
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params
  const proj = PROJECTS_LIST.find((p) => p.slug === slug)
  if (!proj) notFound()

  const related = PROJECTS_LIST.filter((p) => proj.related.includes(p.slug))

  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: proj.title, path: `/projects/${proj.slug}` },
        ])}
      />
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: proj.title },
        ]}
        eyebrow={`Our Work · Projects · ${proj.focus}`}
        title={proj.title}
        lead={proj.lead}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'District', val: `${proj.district}, ${proj.state}` },
            { label: 'Focus Area', val: proj.focus },
            { label: 'Status', val: proj.status },
            { label: 'Reach', val: proj.beneficiaries },
          ].map((meta) => (
            <div
              key={meta.label}
              className="rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-xs"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                {meta.label}
              </div>
              <div className="mt-1 text-[14px] font-bold text-[#0E2540]">{meta.val}</div>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-slate-200 shadow-sm">
              <Image
                src={assetPath(proj.image)}
                alt={proj.title}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                The Story
              </span>
              <h2 className="font-editorial mt-1 text-[28px] font-semibold text-[#0E2540]">
                How the work runs on the ground.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-[#334155]">{proj.story}</p>
            </div>

            <blockquote className="rounded-2xl border border-[#BFDDF7] bg-[#F3F9FF] p-6">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                Voices From the Field
              </div>
              <p className="mt-2 text-[16px] italic leading-relaxed text-[#0E2540]">
                &ldquo;{proj.quote}&rdquo;
              </p>
              <footer className="mt-2 text-[13px] font-semibold text-[#0056B3]">
                — {proj.speaker}
              </footer>
            </blockquote>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[20px] border border-slate-200/90 bg-[#F8FAFC] p-6">
              <h3 className="text-[16px] font-bold text-[#0E2540]">Project at a Glance</h3>
              <dl className="mt-4 divide-y divide-slate-200 text-[13.5px]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#64748B]">Start Year</dt>
                  <dd className="font-bold text-[#0E2540]">{proj.foundingYear}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#64748B]">Lead Organisation</dt>
                  <dd className="font-bold text-[#0E2540]">SEARCH</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#64748B]">Geographic Scope</dt>
                  <dd className="text-right font-bold text-[#0E2540]">{proj.scope}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#64748B]">Funding / Partner</dt>
                  <dd className="text-right font-bold text-[#0056B3]">{proj.partner}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[20px] border border-slate-200/90 bg-white p-6 shadow-xs">
              <h3 className="text-[16px] font-bold text-[#0E2540]">Key Outcomes</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {proj.outcomes.map((o) => (
                  <div key={o.label} className="bento-featured-bg rounded-xl border border-[#BFDDF7] p-4">
                    <div className="text-[24px] font-extrabold text-[#0056B3]">{o.value}</div>
                    <div className="mt-0.5 text-[12px] font-semibold text-[#475569]">{o.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/collaborate"
                  className="rounded-lg bg-[#0056B3] px-5 py-2.5 text-center text-[13.5px] font-semibold text-white hover:bg-[#004494]"
                >
                  Partner to support this work
                </Link>
                <Link
                  href={`/focus-areas/${proj.focusSlug}`}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-center text-[13.5px] font-semibold text-[#0E2540] hover:border-[#0056B3]"
                >
                  See more in {proj.focus}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
            <h3 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
              More Work in This Domain
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group rounded-[18px] border border-slate-200 bg-white p-6 hover:border-[#0088D8] hover:shadow-md"
                >
                  <div className="text-[12px] font-bold text-[#0088D8]">
                    {r.focus} · {r.district}, {r.state}
                  </div>
                  <h4 className="mt-1.5 text-[17px] font-bold text-[#0E2540]">{r.title}</h4>
                  <p className="mt-1 text-[13.5px] text-[#475569]">{r.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0056B3]">
                    Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  )
}
