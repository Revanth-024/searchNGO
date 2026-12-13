'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import CtaBanner from '@/components/CtaBanner'
import Footer from '@/components/Footer'
import { PartnerModal } from '@/components/Modals'
import Navbar from '@/components/Navbar'

export function PageHero({ breadcrumbs = [], eyebrow, title, lead, children }) {
  return (
    <section className="hero-atmosphere border-b border-slate-200/70 py-12 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium text-[#64748B]">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-[#0056B3]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#0E2540]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F4FD] px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#0056B3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0088D8]" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h1 className="font-editorial mt-4 max-w-[820px] text-[38px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0E2540] sm:text-[48px]">
          {title}
        </h1>

        {lead && (
          <p className="mt-4 max-w-[720px] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
            {lead}
          </p>
        )}

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  )
}

export function SiteLayout({ children, showCta = true }) {
  const [partnerOpen, setPartnerOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0E2540]">
      <Navbar onPartnerClick={() => setPartnerOpen(true)} />
      <main>{children}</main>
      {showCta && <CtaBanner onPartnerClick={() => setPartnerOpen(true)} />}
      <Footer />
      <PartnerModal open={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </div>
  )
}
