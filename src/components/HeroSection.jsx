import Image from 'next/image'
import { MapPin } from 'lucide-react'
import heroWatershed from '@/assets/hero-watershed.jpg'

export default function HeroSection({ onPartnerClick }) {
  return (
    <section id="hero" className="hero-atmosphere relative overflow-hidden py-14 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-5">
          <h1 className="font-editorial text-[42px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0E2540] sm:text-[52px] lg:text-[54px]">
            Whole-village change that lasts.
          </h1>

          <p className="mt-5 text-[16px] font-semibold leading-[1.5] text-[#0E2540] sm:text-[17px]">
            Land and water, health, livelihoods, and skills — together.
          </p>

          <p className="mt-3.5 max-w-[460px] text-[15px] leading-[1.68] text-[#475569]">
            Working alongside rural and tribal communities across India to restore ecosystems,
            secure clean water, and empower resilient local livelihoods.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#domains"
              className="inline-flex items-center justify-center rounded-lg bg-[#0056B3] px-6 py-3 text-[14px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,86,179,0.5)] transition-all hover:bg-[#004494] hover:-translate-y-0.5"
            >
              View Our Work
            </a>
            <button
              type="button"
              onClick={onPartnerClick}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-[14px] font-semibold text-[#0E2540] shadow-xs transition-all hover:border-[#0056B3] hover:text-[#0056B3]"
            >
              Partner With Us
            </button>
          </div>
        </div>

        {/* Right Aerial Photograph */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_24px_60px_-18px_rgba(14,37,64,0.2)]">
            <Image
              src={heroWatershed}
              alt="Aerial view of a rejuvenated green village watershed lake in Kothacheruvu, Chittoor District"
              priority
              className="aspect-[16/10] w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E2540]/25 to-transparent" />
            <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-3.5 py-1.5 text-[11.5px] font-medium text-[#0E2540] shadow-sm backdrop-blur-sm sm:bottom-4 sm:right-4">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0088D8]" />
              <span>Kothacheruvu, Chittoor District — Rejuvenated Watershed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
