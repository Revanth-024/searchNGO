'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Plus, Minus } from 'lucide-react'
import { PageHero, SiteLayout } from '@/components/PageShell'
import { CONTACT_FAQS, OFFICE_LOCATIONS } from '@/data/pagesData'

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'General',
    message: '',
    consent: true,
  })

  return (
    <SiteLayout showCta={false}>
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        eyebrow="Engage · Contact"
        title="Get in touch."
        lead="We’d like to hear from you. Reach our Bapatla headquarters, Guntur regional office, or Hyderabad state team by phone, email, or the inquiry form below."
      />

      {/* Form + Direct Details */}
      <section className="border-b border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-slate-200/90 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 className="font-editorial text-[28px] font-semibold text-[#0E2540]">
                Send us a message
              </h2>
              <p className="mt-1 text-[13.5px] text-[#64748B]">
                Most replies go out within five working days.
              </p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-[#BFDDF7] bg-white p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#0056B3]" />
                  <h3 className="mt-3 text-[18px] font-bold text-[#0E2540]">Message received</h3>
                  <p className="mt-1 text-[13.5px] text-[#475569]">
                    Thank you, {form.name}. Our team will write back to{' '}
                    <strong>{form.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-4 cursor-pointer rounded-lg bg-[#0056B3] px-4 py-2 text-[13px] font-semibold text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Phone (optional)
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                        Inquiry type *
                      </label>
                      <select
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                      >
                        <option>General</option>
                        <option>Partnership/CSR</option>
                        <option>Careers</option>
                        <option>Press/Media</option>
                        <option>Programme</option>
                        <option>Planned giving</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] focus:border-[#0056B3] focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[13px] text-[#475569]">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 accent-[#0056B3]"
                    />
                    <span>
                      I agree to be contacted by SEARCH about this inquiry. (See the{' '}
                      <Link href="/privacy" className="font-semibold text-[#0056B3] underline">
                        Privacy Policy
                      </Link>
                      .)
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#0056B3] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#004494]"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="bento-featured-bg rounded-[22px] border border-[#BFDDF7] p-6 sm:p-7">
              <h2 className="font-editorial text-[24px] font-semibold text-[#0E2540]">
                Reach us directly
              </h2>
              <ul className="mt-5 space-y-4 text-[14px]">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                      Phone
                    </div>
                    <a href="tel:+918885656747" className="font-bold text-[#0E2540]">
                      +91 88856 56747
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                      Email
                    </div>
                    <a href="mailto:info@searchngo.org" className="font-bold text-[#0056B3]">
                      info@searchngo.org
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                      Registered Office
                    </div>
                    <div className="font-medium text-[#0E2540]">
                      SEARCH NGO, #4-2-16, S.N.P. Agraharam, Bapatla, Andhra Pradesh 522101
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                      Office Hours
                    </div>
                    <div className="text-[#475569]">
                      Monday–Saturday, 10am–6pm IST. Closed Sundays and public holidays.
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Office Locations */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <span className="text-[12px] font-bold uppercase tracking-wider text-[#0088D8]">
            Our Network
          </span>
          <h2 className="font-editorial mt-1 text-[30px] font-semibold text-[#0E2540]">
            Office locations
          </h2>
          <p className="mt-1.5 max-w-[660px] text-[14.5px] text-[#475569]">
            SEARCH operates from 7 administrative and field offices for direct, hands-on
            implementation across target villages.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.title}
                className="rounded-[18px] border border-slate-200/90 bg-white p-5 shadow-xs"
              >
                <span className="rounded-full bg-[#E6F4FD] px-2.5 py-0.5 text-[11px] font-bold text-[#0056B3]">
                  {office.tag}
                </span>
                <h3 className="mt-2.5 text-[16px] font-bold text-[#0E2540]">{office.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475569]">
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h2 className="font-editorial text-[30px] font-semibold text-[#0E2540]">
            Frequently asked questions
          </h2>

          <div className="mt-6 space-y-3">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="rounded-[18px] border border-slate-200/90 bg-[#F8FAFC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-bold text-[#0E2540]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#0056B3]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#0088D8]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/70 px-5 py-4 text-[14px] leading-relaxed text-[#475569]">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
