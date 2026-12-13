'use client'

import { useState } from 'react'
import { AP_TG_DISTRICTS } from '@/data/apTelanganaPaths'
import { DISTRICTS_DATA } from '@/data/siteData'

// Color palette matching the original mockup map (soft teal, sky blue, royal blue)
const DISTRICT_STYLE_MAP = {
  // Telangana — northern sky blues & teals
  adilabad: { shade: '#53A3E0', activeId: 'adilabad' },
  nirmal: { shade: '#53A3E0', activeId: 'adilabad' },
  'komaram-bheem': { shade: '#3B91D4', activeId: 'adilabad' },
  mancherial: { shade: '#6BC4B8', activeId: 'adilabad' },
  nizamabad: { shade: '#3B91D4', activeId: 'nizamabad' },
  kamareddy: { shade: '#53A3E0', activeId: 'nizamabad' },
  jagtial: { shade: '#53A3E0', activeId: 'karimnagar' },
  karimnagar: { shade: '#3B91D4', activeId: 'karimnagar' },
  peddapalli: { shade: '#53A3E0', activeId: 'karimnagar' },
  'rajanna-sircilla': { shade: '#6BC4B8', activeId: 'karimnagar' },
  // Central & Eastern Telangana — soft teals & sky blues
  'jayashankar-bhupalapally': { shade: '#96D9CE', activeId: 'warangal' },
  mulugu: { shade: '#96D9CE', activeId: 'warangal' },
  'warangal-rural': { shade: '#96D9CE', activeId: 'warangal' },
  'warangal-urban': { shade: '#7BCFC2', activeId: 'warangal' },
  jangaon: { shade: '#96D9CE', activeId: 'warangal' },
  mahabubabad: { shade: '#96D9CE', activeId: 'khammam' },
  khammam: { shade: '#96D9CE', activeId: 'khammam' },
  'bhadradri-kothagudem': { shade: '#96D9CE', activeId: 'khammam' },
  siddipet: { shade: '#96D9CE', activeId: 'medak' },
  medak: { shade: '#96D9CE', activeId: 'medak' },
  sangareddy: { shade: '#96D9CE', activeId: 'medak' },
  'medchal-malkajgiri': { shade: '#7BCFC2', activeId: 'rangareddy' },
  hyderabad: { shade: '#53A3E0', activeId: 'rangareddy' },
  'ranga-reddy': { shade: '#96D9CE', activeId: 'rangareddy' },
  vikarabad: { shade: '#96D9CE', activeId: 'rangareddy' },
  'yadadri-bhuvanagiri': { shade: '#96D9CE', activeId: 'nalgonda' },
  nalgonda: { shade: '#96D9CE', activeId: 'nalgonda' },
  suryapet: { shade: '#96D9CE', activeId: 'nalgonda' },
  mahabubnagar: { shade: '#96D9CE', activeId: 'mahbubnagar' },
  narayanpet: { shade: '#96D9CE', activeId: 'mahbubnagar' },
  wanaparthy: { shade: '#96D9CE', activeId: 'mahbubnagar' },
  'jogulamba-gadwal': { shade: '#96D9CE', activeId: 'mahbubnagar' },
  nagarkurnool: { shade: '#96D9CE', activeId: 'mahbubnagar' },

  // Andhra Pradesh — coastal & Rayalaseema blues + teals matching the original map
  srikakulam: { shade: '#96D9CE', activeId: 'srikakulam' },
  'parvathipuram-manyam': { shade: '#53A3E0', activeId: 'vizianagaram' },
  vizianagaram: { shade: '#53A3E0', activeId: 'vizianagaram' },
  visakhapatnam: { shade: '#3B91D4', activeId: 'visakhapatnam' },
  anakapalli: { shade: '#1466B8', activeId: 'visakhapatnam' },
  'alluri-sitharama-raju': { shade: '#1466B8', activeId: 'visakhapatnam' },
  kakinada: { shade: '#1466B8', activeId: 'east-godavari' },
  'east-godavari': { shade: '#1466B8', activeId: 'east-godavari' },
  konaseema: { shade: '#1466B8', activeId: 'east-godavari' },
  eluru: { shade: '#3B91D4', activeId: 'west-godavari' },
  'west-godavari': { shade: '#53A3E0', activeId: 'west-godavari' },
  ntr: { shade: '#53A3E0', activeId: 'krishna' },
  krishna: { shade: '#53A3E0', activeId: 'krishna' },
  palnadu: { shade: '#53A3E0', activeId: 'guntur' },
  guntur: { shade: '#3B91D4', activeId: 'guntur' },
  bapatla: { shade: '#3B91D4', activeId: 'guntur' },
  prakasam: { shade: '#1466B8', activeId: 'prakasam' },
  'sri-potti-sriramulu-nellore': { shade: '#96D9CE', activeId: 'nellore' },
  kurnool: { shade: '#53A3E0', activeId: 'kurnool' },
  nandyal: { shade: '#53A3E0', activeId: 'kurnool' },
  anantapuramu: { shade: '#53A3E0', activeId: 'anantapur' },
  'sri-sathya-sai': { shade: '#53A3E0', activeId: 'anantapur' },
  ysr: { shade: '#53A3E0', activeId: 'kadapa' },
  annamayya: { shade: '#53A3E0', activeId: 'kadapa' },
  tirupati: { shade: '#1466B8', activeId: 'chittoor' },
  chittoor: { shade: '#1466B8', activeId: 'chittoor' },
}

export default function GeographicFootprint() {
  const [stateFilter, setStateFilter] = useState('All')
  const [hoveredShapeId, setHoveredShapeId] = useState('chittoor')
  const [activeDistrictId, setActiveDistrictId] = useState('chittoor')

  const activeDistrict =
    DISTRICTS_DATA.find((d) => d.id === activeDistrictId) || DISTRICTS_DATA[DISTRICTS_DATA.length - 1]
  const hoveredShape = AP_TG_DISTRICTS.find((s) => s.id === hoveredShapeId)

  const handleFilterChange = (filter) => {
    setStateFilter(filter)
    if (filter === 'Andhra Pradesh' && hoveredShape?.state !== 'Andhra Pradesh') {
      setHoveredShapeId('chittoor')
      setActiveDistrictId('chittoor')
    } else if (filter === 'Telangana' && hoveredShape?.state !== 'Telangana') {
      setHoveredShapeId('warangal-urban')
      setActiveDistrictId('warangal')
    }
  }
  const handleSelectShape = (shape) => {
    const meta = DISTRICT_STYLE_MAP[shape.id]
    setHoveredShapeId(shape.id)
    if (meta?.activeId) {
      setActiveDistrictId(meta.activeId)
    }
  }

  return (
    <section id="footprint" className="bg-[#F8FAFC] py-16 sm:py-22">
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Stats & Narrative */}
        <div className="lg:col-span-6">
          <h2 className="font-editorial text-[32px] font-semibold leading-[1.18] tracking-[-0.015em] text-[#0E2540] sm:text-[38px]">
            22 Districts, Two States, One Ecosystem.
          </h2>

          <p className="mt-4 max-w-[500px] text-[15px] leading-[1.7] text-[#475569]">
            From the Eastern Ghats and coastal river deltas to the Rayalaseema rain shadow and
            Telangana&apos;s dryland basins, SEARCH works across 22 intervention districts to rebuild
            lasting ecological and community resilience.
          </p>

          <div className="mt-8 flex flex-wrap gap-10">
            <div>
              <div className="text-[32px] font-extrabold tracking-[-0.02em] text-[#0056B3] sm:text-[36px]">
                5,69,186+
              </div>
              <div className="mt-0.5 text-[13.5px] font-medium text-[#64748B]">
                rural lives reached
              </div>
            </div>

            <div>
              <div className="text-[32px] font-extrabold tracking-[-0.02em] text-[#0056B3] sm:text-[36px]">
                726+
              </div>
              <div className="mt-0.5 text-[13.5px] font-medium text-[#64748B]">villages served</div>
            </div>
          </div>

          {/* Interactive State Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {['All', 'Andhra Pradesh', 'Telangana'].map((filter) => {
              const active = stateFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                    active
                      ? 'bg-[#0056B3] text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-[#475569] hover:border-[#0088D8] hover:text-[#0056B3]'
                  }`}
                >
                  {filter === 'All' ? 'All 22 Districts' : filter}
                </button>
              )
            })}
          </div>

          {/* Active District Readout */}
          <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-[13px] shadow-xs">
            <span
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor:
                  DISTRICT_STYLE_MAP[hoveredShapeId]?.shade || activeDistrict.shade,
              }}
            />
            <span className="font-bold text-[#0E2540]">
              {hoveredShape ? hoveredShape.name : activeDistrict.name}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-[#475569]">{activeDistrict.state}</span>
            <span className="text-slate-400">·</span>
            <span className="font-semibold text-[#0056B3]">
              {activeDistrict.villages} villages · {activeDistrict.projects} watershed projects
            </span>
          </div>
        </div>

        {/* Right Authentic Geographic Map of Andhra Pradesh & Telangana */}
        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[470px]">
            <svg
              viewBox="0 0 460 470"
              className="h-auto w-full drop-shadow-[0_14px_30px_rgba(0,86,179,0.12)]"
              role="img"
              aria-label="Geographic district map of Andhra Pradesh and Telangana"
            >
              {AP_TG_DISTRICTS.map((shape) => {
                const styleInfo = DISTRICT_STYLE_MAP[shape.id] || {
                  shade: '#96D9CE',
                  activeId: 'chittoor',
                }
                const isSelectedCluster =
                  hoveredShapeId === shape.id || activeDistrictId === styleInfo.activeId
                const dimmed = stateFilter !== 'All' && shape.state !== stateFilter

                return (
                  <path
                    key={shape.id}
                    d={shape.d}
                    fill={styleInfo.shade}
                    fillOpacity={dimmed ? 0.2 : isSelectedCluster ? 1 : 0.9}
                    stroke="#FFFFFF"
                    strokeWidth={hoveredShapeId === shape.id ? 1.8 : 1.05}
                    strokeLinejoin="round"
                    role="button"
                    tabIndex={0}
                    data-district={shape.id}
                    aria-label={`${shape.name}, ${shape.state}`}
                    aria-pressed={hoveredShapeId === shape.id}
                    className="cursor-pointer transition-all duration-150 hover:brightness-95 focus:outline-none"
                    onMouseEnter={() => handleSelectShape(shape)}
                    onFocus={() => handleSelectShape(shape)}
                    onClick={() => handleSelectShape(shape)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectShape(shape)
                      }
                    }}
                  />
                )
              })}
            </svg>

            {/* Map Legend */}
            <div className="mt-2 flex items-center justify-center gap-5 text-[11.5px] font-medium text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#96D9CE]" />
                Community Outreach
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#53A3E0]" />
                Integrated Clusters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1466B8]" />
                Core Watershed Hubs
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
