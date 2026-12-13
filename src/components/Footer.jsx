import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import logoImg from '@/assets/logo.webp'
import { FOOTER_COLUMNS } from '@/data/siteData'

export default function Footer() {
  return (
    <footer className="bg-[#0E2540] text-slate-300">
      <div className="mx-auto max-w-[1220px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Contact Details */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm"
            >
              <Image
                src={logoImg}
                alt="SEARCH Rural Development Society"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <div className="mt-5 text-[14.5px] font-bold text-white">
              SEARCH Rural Development Society
            </div>

            <ul className="mt-4 space-y-2.5 text-[13px] text-slate-300/90">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a href="tel:+918885656747" className="transition-colors hover:text-white">
                  +91 88856 56747
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a href="mailto:info@searchngo.org" className="transition-colors hover:text-white">
                  info@searchngo.org
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>#4-2-16, S.N.P. Agraharam, Bapatla, Andhra Pradesh 522101</span>
              </li>
            </ul>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] font-bold tracking-wide text-white">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-slate-300/85 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-slate-400 sm:flex-row sm:items-center">
          <p>Copyright &copy; 2026 SEARCH Rural Development Society. All rights reserved.</p>
          <p>Society Reg. No. 509/1995 &middot; 80G &amp; FCRA Compliant</p>
        </div>
      </div>
    </footer>
  )
}
