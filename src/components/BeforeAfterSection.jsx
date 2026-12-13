'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { MoveHorizontal } from 'lucide-react'
import tankAfter from '@/assets/tank-after.jpg'
import tankBefore from '@/assets/tank-before.jpg'
import testimonialAvatar from '@/assets/testimonial-avatar.jpg'
import { BEFORE_AFTER_BULLETS } from '@/data/siteData'

export default function BeforeAfterSection() {
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const containerRef = useRef(null)

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const raw = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.max(4, Math.min(96, raw))
    setPosition(clamped)
  }, [])

  const handlePointerDown = (e) => {
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e) => {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e) => {
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((p) => Math.max(4, p - 4))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((p) => Math.min(96, p + 4))
    }
  }

  return (
    <section id="before-after" className="border-y border-slate-200/70 bg-white py-16 sm:py-22">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-[660px]">
          <h2 className="font-editorial text-[32px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#0E2540] sm:text-[38px]">
            One Programme, Made Visible.
          </h2>
          <p className="mt-2.5 text-[15px] text-[#475569]">
            Kothakunta Tank, Chittoor — before &amp; after SEARCH intervention
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative mt-8 aspect-[16/9] max-h-[500px] w-full cursor-ew-resize select-none overflow-hidden rounded-[22px] border border-slate-200 bg-slate-100 shadow-[0_20px_50px_-20px_rgba(14,37,64,0.22)] touch-none"
        >
          {/* After Image (Full Background) */}
          <Image
            src={tankAfter}
            alt="Kothakunta Tank after watershed recharge showing full reservoir and lush green fields"
            fill
            sizes="(max-width: 1220px) 100vw, 1220px"
            draggable={false}
            className="pointer-events-none object-cover object-center"
          />

          {/* Before Image (Clipped to Left of Slider) */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image
              src={tankBefore}
              alt="Kothakunta Tank before restoration showing arid and degraded terrain"
              fill
              sizes="(max-width: 1220px) 100vw, 1220px"
              draggable={false}
              className="object-cover object-center"
            />
          </div>

          {/* Corner Badges */}
          <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#0E2540]/80 px-3.5 py-1.5 text-[12px] font-semibold text-white backdrop-blur-sm">
            Before (Dry &amp; degraded)
          </div>
          <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#0056B3]/90 px-3.5 py-1.5 text-[12px] font-semibold text-white backdrop-blur-sm">
            After (Recharged watershed)
          </div>

          {/* Vertical Divider Line + Center Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-[2.5px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            style={{ left: `${position}%` }}
          >
            <button
              type="button"
              role="slider"
              aria-label="Compare before and after restoration of Kothakunta Tank"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              onKeyDown={handleKeyDown}
              className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-[3px] border-white bg-[#0056B3] text-white shadow-[0_6px_20px_rgba(14,37,64,0.4)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0088D8]/60"
            >
              <MoveHorizontal className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Outcomes Bullets + Testimonial Quote */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <ul className="space-y-2.5 lg:col-span-7">
            {BEFORE_AFTER_BULLETS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-[#334155]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0088D8]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-5">
            <blockquote className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 shadow-xs">
              <Image
                src={testimonialAvatar}
                alt="District Administration representative portrait"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
              />
              <div>
                <p className="text-[14.5px] font-medium leading-snug text-[#0E2540]">
                  &ldquo;India&apos;s model project in watershed restoration — transforming seasonal
                  dry beds into dependable community water assets.&rdquo;
                </p>
                <footer className="mt-1.5 text-[12.5px] font-semibold text-[#64748B]">
                  — District Administration, Chittoor
                </footer>
              </div>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
