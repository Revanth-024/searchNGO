'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Eye, X } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { GALLERY_ITEMS } from '@/data/pagesData'
import { assetPath } from '@/lib/seo'

const FILTERS = [
  'All Photos',
  'Watersheds & Ecology',
  'Water & WASH',
  'Livelihoods & FPOs',
  'Education & Skills',
  'Infrastructure',
]

export default function GalleryPage() {
  const [category, setCategory] = useState('All Photos')
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const visibleItems =
    category === 'All Photos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category)

  const activeItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null

  return (
    <SiteLayout>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Impact Gallery' }]}
        eyebrow="Impact"
        title="Impact in focus."
        lead="Explore real photographs capturing SEARCH NGO’s 31 years of operations on the ground — spanning desilted reservoirs, community training halls, sanitation improvements, and active livelihoods in Andhra Pradesh and Telangana."
      />

      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setCategory(f)
                  setLightboxIdx(null)
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  category === f
                    ? 'bg-[#0056B3] text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-[#475569] hover:border-[#0088D8]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group cursor-pointer overflow-hidden rounded-[20px] border border-slate-200/90 bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:border-[#0088D8]/60 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={assetPath(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#0E2540]/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                    <Eye className="h-3 w-3" /> View
                  </span>
                </div>

                <div className="p-5">
                  <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#0088D8]">
                    {item.location}
                  </div>
                  <h2 className="mt-1 text-[16.5px] font-bold text-[#0E2540]">{item.title}</h2>
                  <p className="mt-1 text-[13px] text-[#64748B]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E2540]/85 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-[820px] overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0E2540] shadow-md hover:bg-slate-100"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-slate-100">
              <Image
                src={assetPath(activeItem.image)}
                alt={activeItem.title}
                fill
                sizes="820px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
                  {activeItem.category} · {activeItem.location}
                </div>
                <h3 className="mt-1 text-[20px] font-bold text-[#0E2540]">{activeItem.title}</h3>
                <p className="mt-1 text-[13.5px] text-[#475569]">{activeItem.caption}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-[#0E2540] hover:bg-slate-50"
                  aria-label="Previous photo"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % visibleItems.length)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-[#0E2540] hover:bg-slate-50"
                  aria-label="Next photo"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </SiteLayout>
  )
}
