import { Bath, Clock, Droplets, Home, MapPin, Waves } from 'lucide-react'
import { IMPACT_TILES } from '@/data/siteData'

const ICON_MAP = {
  MapPin,
  Home,
  Clock,
  Waves,
  Bath,
  Droplets,
}

export default function ImpactBento() {
  return (
    <section id="impact" className="border-y border-slate-200/70 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Featured Large Card */}
          <div className="bento-featured-bg flex flex-col justify-between rounded-[20px] border border-[#BFDDF7] p-7 shadow-[0_10px_30px_-14px_rgba(0,86,179,0.14)] sm:p-8 lg:col-span-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#E6F4FD] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#0056B3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0088D8]" />
              Cumulative Reach
            </div>

            <div className="my-6 lg:my-0">
              <div className="text-[40px] font-extrabold leading-none tracking-[-0.03em] text-[#0056B3] sm:text-[46px]">
                5,69,186+
              </div>
              <div className="mt-2.5 text-[18px] font-bold text-[#0E2540]">Lives Impacted</div>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#475569]">
                across rural &amp; tribal households
              </p>
            </div>

            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-[#0056B3] to-[#0088D8]" />
          </div>

          {/* 6 Smaller Tiles (3x2 grid) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8 lg:gap-4">
            {IMPACT_TILES.map((tile) => {
              const Icon = ICON_MAP[tile.icon]
              return (
                <div
                  key={tile.id}
                  className="group flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white p-5 transition-all hover:border-[#0088D8]/50 hover:shadow-[0_12px_28px_-14px_rgba(0,86,179,0.18)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0088D8] transition-colors group-hover:bg-[#0088D8] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>

                  <div className="mt-5">
                    <div className="text-[22px] font-bold tracking-[-0.02em] text-[#0E2540]">
                      {tile.value}
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium text-[#64748B]">
                      {tile.label}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
