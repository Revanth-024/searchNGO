import { ArrowRight, Droplet, GraduationCap, Landmark, Sprout, Users } from 'lucide-react'
import { DOMAINS } from '@/data/siteData'

const DOMAIN_ICONS = {
  Sprout,
  Droplet,
  Users,
  GraduationCap,
  Landmark,
}

export default function FiveDomains({ onSelectDomain }) {
  return (
    <section id="domains" className="bg-[#F8FAFC] py-16 sm:py-22">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="max-w-[640px]">
          <h2 className="font-editorial text-[32px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#0E2540] sm:text-[38px]">
            Five Domains. One Integrated Mission.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
            Rural transformation succeeds when water, health, livelihoods, learning, and village
            governance move forward together.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.icon]
            return (
              <article
                key={domain.number}
                className="group flex flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-[0_4px_16px_-8px_rgba(14,37,64,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0088D8]/50 hover:shadow-[0_18px_36px_-16px_rgba(0,86,179,0.2)]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF7FE] text-[#0088D8] transition-colors group-hover:bg-[#0088D8] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </div>
                    <span className="text-[12px] font-bold tracking-wider text-slate-300">
                      {domain.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[15.5px] font-bold leading-[1.32] text-[#0E2540]">
                    {domain.title}
                  </h3>

                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#64748B]">{domain.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDomain(domain)}
                  className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#0056B3] transition-colors hover:text-[#0088D8]"
                >
                  <span>Explore Domain</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
