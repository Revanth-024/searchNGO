import Link from 'next/link'

export default function CtaBanner({ onPartnerClick, onReportClick }) {
  return (
    <section id="partner" className="bg-[#F8FAFC] pb-16 pt-8 sm:pb-22">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0056B3] via-[#00489A] to-[#003575] px-7 py-12 text-white shadow-[0_24px_50px_-20px_rgba(0,86,179,0.45)] sm:px-12 sm:py-14">
          {/* Subtle Wavy Topographic Contours */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          >
            <path
              d="M0,192 C180,120 340,260 540,190 C740,120 920,250 1200,150"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.5"
            />
            <path
              d="M0,232 C210,160 390,295 610,220 C830,145 980,275 1200,185"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="1.2"
            />
            <path
              d="M0,145 C160,80 350,210 560,140 C770,70 960,205 1200,105"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1"
            />
            <path
              d="M0,272 C240,210 430,315 680,250 C900,195 1040,295 1200,225"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-[580px]">
              <h2 className="font-editorial text-[30px] font-semibold leading-[1.18] tracking-[-0.01em] text-white sm:text-[36px]">
                Be part of the next season.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-blue-100/95">
                Join us in empowering rural communities, regenerating critical water resources, and
                building resilient futures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onPartnerClick}
                className="cursor-pointer rounded-lg bg-white px-6 py-3 text-[14px] font-semibold text-[#0056B3] shadow-sm transition-all hover:bg-blue-50"
              >
                Partner With Us
              </button>
              {onReportClick ? (
                <button
                  type="button"
                  onClick={onReportClick}
                  className="cursor-pointer rounded-lg border border-white/55 bg-transparent px-6 py-3 text-[14px] font-semibold text-white transition-all hover:border-white hover:bg-white/10"
                >
                  View Annual Report
                </button>
              ) : (
                <Link
                  href="/impact/annual-reports"
                  className="rounded-lg border border-white/55 bg-transparent px-6 py-3 text-[14px] font-semibold text-white transition-all hover:border-white hover:bg-white/10"
                >
                  View Annual Report
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
