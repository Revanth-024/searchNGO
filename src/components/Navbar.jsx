'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import logoImg from '@/assets/logo.webp'
import { NAV_LINKS } from '@/data/siteData'

export default function Navbar({ onPartnerClick }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (item) => {
    if (pathname === item.href) return true
    if (item.href !== '/' && pathname.startsWith(item.href)) return true
    if (item.children) {
      return item.children.some((c) => pathname === c.href || pathname.startsWith(c.href + '/'))
    }
    return false
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between px-5 sm:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0056B3]"
          aria-label="SEARCH Rural Development Society Home"
        >
          <Image
            src={logoImg}
            alt="SEARCH — Empowering Communities"
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = isActive(item)
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[14px] font-medium transition-colors ${
                    active ? 'text-[#0056B3]' : 'text-[#334155] hover:text-[#0056B3]'
                  }`}
                >
                  {item.label}
                </Link>
              )
            }

            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors ${
                    active ? 'text-[#0056B3]' : 'text-[#334155] hover:text-[#0056B3]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" />
                </Link>

                <div className="invisible absolute left-0 top-full w-60 pt-1 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(14,37,64,0.2)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                          pathname === child.href
                            ? 'bg-[#EEF6FF] text-[#0056B3]'
                            : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0056B3]'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {onPartnerClick ? (
            <button
              type="button"
              onClick={onPartnerClick}
              className="hidden cursor-pointer rounded-full bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(0,86,179,0.45)] transition-all hover:bg-[#004494] hover:shadow-[0_8px_22px_-4px_rgba(0,86,179,0.55)] sm:inline-flex"
            >
              Partner With Us
            </button>
          ) : (
            <Link
              href="/collaborate"
              className="hidden rounded-full bg-[#0056B3] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(0,86,179,0.45)] transition-all hover:bg-[#004494] sm:inline-flex"
            >
              Partner With Us
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0E2540] transition-colors hover:bg-slate-50 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200/80 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
            {NAV_LINKS.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[15px] font-semibold text-[#0E2540] transition-colors hover:bg-[#F1F5F9] hover:text-[#0056B3]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mb-1 ml-3 border-l border-slate-200 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-md px-2.5 py-1.5 text-[13.5px] text-[#475569] hover:text-[#0056B3]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/collaborate"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full rounded-full bg-[#0056B3] px-5 py-2.5 text-center text-[14px] font-semibold text-white"
            >
              Partner With Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
