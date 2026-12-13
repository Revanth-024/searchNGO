'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileText, ShieldCheck, X } from 'lucide-react'

function ModalShell({ title, subtitle, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E2540]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-[22px] border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0E2540]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 className="font-editorial pr-8 text-[26px] font-semibold leading-tight text-[#0E2540]">
          {title}
        </h3>
        {subtitle && <p className="mt-1.5 text-[13.5px] text-[#64748B]">{subtitle}</p>}

        <div className="mt-5">{children}</div>
      </div>
    </div>
  )
}

export function DomainModal({ domain, onClose, onPartnerClick }) {
  if (!domain) return null
  return (
    <ModalShell
      title={`${domain.number} · ${domain.title}`}
      subtitle={domain.metric}
      onClose={onClose}
    >
      <p className="text-[14.5px] leading-relaxed text-[#334155]">{domain.summary}</p>
      <ul className="mt-5 space-y-2.5">
        {domain.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#0E2540]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0088D8]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/focus-areas/${domain.slug}`}
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0056B3] hover:text-[#0088D8]"
        >
          <span>View full programme page</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-[13.5px] font-semibold text-[#475569] hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose()
              onPartnerClick()
            }}
            className="cursor-pointer rounded-lg bg-[#0056B3] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
          >
            Support This Domain
          </button>
        </div>
      </div>
    </ModalShell>
  )
}

export function PartnerModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    org: '',
    email: '',
    interest: 'Watershed & Natural Resource Management',
    notes: '',
  })

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <ModalShell
      title="Partner With SEARCH"
      subtitle="Collaborate through CSR programmes, institutional grants, or field volunteering across AP & Telangana."
      onClose={() => {
        setSubmitted(false)
        onClose()
      }}
    >
      {submitted ? (
        <div className="rounded-2xl border border-[#BFDDF7] bg-[#F3F9FF] p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0056B3]" />
          <h4 className="mt-3 text-[17px] font-bold text-[#0E2540]">
            Thank you for reaching out
          </h4>
          <p className="mt-1.5 text-[13.5px] text-[#475569]">
            Our partnerships team in Bapatla will respond to{' '}
            <span className="font-semibold text-[#0E2540]">{form.email || 'your email'}</span>{' '}
            within 2 business days.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false)
              onClose()
            }}
            className="mt-5 cursor-pointer rounded-lg bg-[#0056B3] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[12.5px] font-semibold text-[#0E2540]">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ananya Reddy"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] text-[#0E2540] focus:border-[#0056B3] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-[#0E2540]">
                Organisation
              </label>
              <input
                type="text"
                value={form.org}
                onChange={(e) => setForm({ ...form, org: e.target.value })}
                placeholder="CSR / Foundation / Agency"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] text-[#0E2540] focus:border-[#0056B3] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#0E2540]">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@organisation.org"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] text-[#0E2540] focus:border-[#0056B3] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#0E2540]">
              Programme Focus
            </label>
            <select
              value={form.interest}
              onChange={(e) => setForm({ ...form, interest: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[14px] text-[#0E2540] focus:border-[#0056B3] focus:outline-none"
            >
              <option>Watershed &amp; Natural Resource Management</option>
              <option>Health, Sanitation &amp; WASH</option>
              <option>Rural Development &amp; Livelihoods</option>
              <option>Education &amp; Skill Development</option>
              <option>Whole-Village Integrated Adoption</option>
            </select>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#0E2540]">Message</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Share your partnership goals or preferred districts..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-[14px] text-[#0E2540] focus:border-[#0056B3] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-[13.5px] font-semibold text-[#475569] hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#0056B3] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
            >
              Submit Inquiry
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  )
}

export function InfoModal({ mode, onClose }) {
  if (!mode) return null

  const isReport = mode === 'report'
  return (
    <ModalShell
      title={isReport ? 'Annual Report & Statutory Compliance' : 'Privacy & Donor Transparency'}
      subtitle={
        isReport
          ? 'SEARCH Rural Development Society — Audited Impact & Governance Summary'
          : 'Data Stewardship & Governance Commitments'
      }
      onClose={onClose}
    >
      {isReport ? (
        <div className="space-y-4 text-[14px] leading-relaxed text-[#334155]">
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#0056B3]" />
            <div>
              <div className="font-bold text-[#0E2540]">Annual Impact Highlights (FY 2024–25)</div>
              <p className="mt-1 text-[13px] text-[#475569]">
                5,69,186+ lives reached across 726+ villages in 22 districts of Andhra Pradesh and
                Telangana; 4,534+ water bodies rejuvenated and 35 watershed projects delivered.
              </p>
            </div>
          </div>
          <ul className="space-y-1.5 text-[13px] text-[#475569]">
            <li>&bull; Society Registration No.: 509/1995 (Andhra Pradesh)</li>
            <li>&bull; 80G Exemption: F.No.CIT(E)/HYD/36(10)/80-G/2015-16</li>
            <li>&bull; FCRA Registration No.: 010190397</li>
            <li>&bull; Head Office: #4-2-16, S.N.P. Agraharam, Bapatla, AP 522101</li>
          </ul>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-[13.5px] leading-relaxed text-[#334155]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0088D8]" />
          <div>
            SEARCH Rural Development Society collects inquiry information solely to coordinate
            rural development partnerships and donor reporting. We never sell or share partner
            contact data with third parties.
          </div>
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-lg bg-[#0056B3] px-5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#004494]"
        >
          Close
        </button>
      </div>
    </ModalShell>
  )
}
