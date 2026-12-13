'use client'

import { useState } from 'react'
import BeforeAfterSection from '@/components/BeforeAfterSection'
import CtaBanner from '@/components/CtaBanner'
import FiveDomains from '@/components/FiveDomains'
import Footer from '@/components/Footer'
import GeographicFootprint from '@/components/GeographicFootprint'
import HeroSection from '@/components/HeroSection'
import ImpactBento from '@/components/ImpactBento'
import { DomainModal, InfoModal, PartnerModal } from '@/components/Modals'
import Navbar from '@/components/Navbar'

export default function HomePageClient() {
  const [selectedDomain, setSelectedDomain] = useState(null)
  const [partnerOpen, setPartnerOpen] = useState(false)
  const [infoMode, setInfoMode] = useState(null)

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0E2540]">
      <Navbar onPartnerClick={() => setPartnerOpen(true)} />

      <main>
        <HeroSection onPartnerClick={() => setPartnerOpen(true)} />
        <ImpactBento />
        <FiveDomains onSelectDomain={(domain) => setSelectedDomain(domain)} />
        <BeforeAfterSection />
        <GeographicFootprint />
        <CtaBanner
          onPartnerClick={() => setPartnerOpen(true)}
          onReportClick={() => setInfoMode('report')}
        />
      </main>

      <Footer />

      <DomainModal
        domain={selectedDomain}
        onClose={() => setSelectedDomain(null)}
        onPartnerClick={() => setPartnerOpen(true)}
      />
      <PartnerModal open={partnerOpen} onClose={() => setPartnerOpen(false)} />
      <InfoModal mode={infoMode} onClose={() => setInfoMode(null)} />
    </div>
  )
}
