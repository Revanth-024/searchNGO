export const NAV_LINKS = [
  {
    label: 'Who We Are',
    href: '/about',
    children: [
      { label: 'About SEARCH', href: '/about' },
      { label: 'Leadership & Team', href: '/about/team' },
      { label: 'Awards & Compliance', href: '/about/awards' },
      { label: '31-Year History', href: '/about/history' },
    ],
  },
  {
    label: 'Our Work',
    href: '/focus-areas',
    children: [
      { label: 'Five Focus Areas', href: '/focus-areas' },
      { label: 'Field Projects', href: '/projects' },
      { label: 'Where We Work (22 Districts)', href: '/where-we-work' },
    ],
  },
  {
    label: 'Impact',
    href: '/impact',
    children: [
      { label: 'Impact in Numbers', href: '/impact' },
      { label: 'Annual Reports', href: '/impact/annual-reports' },
    ],
  },
  { label: 'Stories', href: '/updates' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Partner', href: '/collaborate' },
]

export const IMPACT_TILES = [
  {
    id: 'districts',
    value: '22 Districts',
    label: 'Two States: AP & Telangana',
    icon: 'MapPin',
  },
  {
    id: 'villages',
    value: '726+',
    label: 'Villages',
    icon: 'Home',
  },
  {
    id: 'years',
    value: '15+',
    label: 'Years of Impact',
    icon: 'Clock',
  },
  {
    id: 'water-bodies',
    value: '4,534+',
    label: 'Water Bodies Rejuvenated',
    icon: 'Waves',
  },
  {
    id: 'toilets',
    value: '4,655+',
    label: 'Toilets Built',
    icon: 'Bath',
  },
  {
    id: 'watersheds',
    value: '35',
    label: 'Watershed Projects',
    icon: 'Droplets',
  },
]

export const DOMAINS = [
  {
    number: '01',
    slug: 'natural-resource-management',
    title: 'Natural Resource Management',
    summary:
      'Restoring village watersheds, desilting tanks, and regenerating soils for long-term water security.',
    icon: 'Sprout',
    highlights: [
      'Desilting and bund strengthening across 4,534+ rural water bodies',
      'Check dams, farm ponds, and ridge-to-valley soil moisture conservation',
      'Community-led groundwater monitoring and catchment afforestation',
    ],
    metric: '35 Integrated Watershed Projects',
  },
  {
    number: '02',
    slug: 'water-sanitation-hygiene',
    title: 'Health, Sanitation & WASH',
    summary:
      'Strengthening community sanitation, safe drinking water access, and rural hygiene infrastructure.',
    icon: 'Droplet',
    highlights: [
      '4,655+ household and school sanitation units constructed with local masons',
      'Safe drinking water filtration and greywater management systems',
      'Adolescent health, maternal nutrition, and school WASH behaviour campaigns',
    ],
    metric: '4,655+ Sanitation Units Built',
  },
  {
    number: '03',
    slug: 'rural-development',
    title: 'Rural Development & Livelihoods',
    summary:
      'Empowering farmers, women collectives, and FPOs with climate-resilient livelihood models.',
    icon: 'Users',
    highlights: [
      'Farmer Producer Organisations (FPOs) and sustainable millet & crop value chains',
      'Women Self-Help Group micro-enterprise and revolving credit support',
      'Dairy, backyard poultry, and climate-adaptive horticulture training',
    ],
    metric: '5,69,186+ Lives Impacted',
  },
  {
    number: '04',
    slug: 'skill-development',
    title: 'Education & Skill Development',
    summary:
      'Equipping rural youth and students with foundational learning, digital literacy, and vocational skills.',
    icon: 'GraduationCap',
    highlights: [
      'School infrastructure upgrades, libraries, and STEM learning labs',
      'Job-oriented vocational and technical training for rural youth',
      'Bridge education and scholarship support for first-generation learners',
    ],
    metric: '8,400+ Youth & Livelihood Trainees',
  },
  {
    number: '05',
    slug: 'infrastructure-development',
    title: 'Institution Development',
    summary:
      'Building self-reliant village institutions, watershed committees, and participatory local governance.',
    icon: 'Landmark',
    highlights: [
      'Training Village Watershed Committees and Water User Associations',
      'Strengthening Gram Panchayat planning and public infrastructure',
      'Long-term community asset maintenance funds for post-project sustainability',
    ],
    metric: '726+ Village Institutions Strengthened',
  },
]

export const BEFORE_AFTER_BULLETS = [
  'Comprehensive tank desilting and earthen bund strengthening to expand storage capacity',
  'Catchment area treatment and feeder channel restoration for monsoon runoff capture',
  'Recharged village groundwater table, reviving surrounding agricultural borewells',
  'Year-round irrigation security enabling multi-crop farming for local smallholder families',
]

export const DISTRICTS_DATA = [
  { id: 'adilabad', name: 'Adilabad', state: 'Telangana', villages: 28, projects: 3, shade: '#53A3E0' },
  { id: 'nizamabad', name: 'Nizamabad', state: 'Telangana', villages: 31, projects: 2, shade: '#3B91D4' },
  { id: 'karimnagar', name: 'Karimnagar', state: 'Telangana', villages: 34, projects: 3, shade: '#3B91D4' },
  { id: 'warangal', name: 'Warangal', state: 'Telangana', villages: 39, projects: 4, shade: '#96D9CE' },
  { id: 'khammam', name: 'Khammam', state: 'Telangana', villages: 42, projects: 3, shade: '#96D9CE' },
  { id: 'medak', name: 'Medak', state: 'Telangana', villages: 64, projects: 2, shade: '#96D9CE' },
  { id: 'rangareddy', name: 'Rangareddy', state: 'Telangana', villages: 38, projects: 3, shade: '#96D9CE' },
  { id: 'nalgonda', name: 'Nalgonda', state: 'Telangana', villages: 44, projects: 4, shade: '#96D9CE' },
  { id: 'mahbubnagar', name: 'Mahbubnagar', state: 'Telangana', villages: 48, projects: 5, shade: '#96D9CE' },
  { id: 'srikakulam', name: 'Srikakulam', state: 'Andhra Pradesh', villages: 24, projects: 2, shade: '#96D9CE' },
  { id: 'vizianagaram', name: 'Vizianagaram', state: 'Andhra Pradesh', villages: 22, projects: 2, shade: '#53A3E0' },
  { id: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', villages: 29, projects: 3, shade: '#3B91D4' },
  { id: 'east-godavari', name: 'East Godavari', state: 'Andhra Pradesh', villages: 78, projects: 2, shade: '#1466B8' },
  { id: 'west-godavari', name: 'West Godavari', state: 'Andhra Pradesh', villages: 75, projects: 2, shade: '#53A3E0' },
  { id: 'krishna', name: 'Krishna', state: 'Andhra Pradesh', villages: 88, projects: 2, shade: '#53A3E0' },
  { id: 'guntur', name: 'Guntur & Bapatla', state: 'Andhra Pradesh', villages: 132, projects: 5, shade: '#3B91D4' },
  { id: 'prakasam', name: 'Prakasam', state: 'Andhra Pradesh', villages: 84, projects: 3, shade: '#1466B8' },
  { id: 'nellore', name: 'SPSR Nellore', state: 'Andhra Pradesh', villages: 71, projects: 2, shade: '#96D9CE' },
  { id: 'kurnool', name: 'Kurnool', state: 'Andhra Pradesh', villages: 37, projects: 4, shade: '#53A3E0' },
  { id: 'anantapur', name: 'Anantapuramu', state: 'Andhra Pradesh', villages: 124, projects: 5, shade: '#53A3E0' },
  { id: 'kadapa', name: 'YSR Kadapa', state: 'Andhra Pradesh', villages: 62, projects: 4, shade: '#53A3E0' },
  { id: 'chittoor', name: 'Chittoor', state: 'Andhra Pradesh', villages: 96, projects: 5, shade: '#1466B8' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Our Work',
    links: [
      { label: 'Who We Are', href: '/about' },
      { label: 'Leadership & Team', href: '/about/team' },
      { label: 'Field Projects', href: '/projects' },
      { label: 'Where We Work', href: '/where-we-work' },
      { label: 'Stories & Updates', href: '/updates' },
      { label: 'Impact Gallery', href: '/gallery' },
    ],
  },
  {
    title: 'Domains',
    links: [
      { label: 'Natural Resource Management', href: '/focus-areas/natural-resource-management' },
      { label: 'Water, Sanitation & WASH', href: '/focus-areas/water-sanitation-hygiene' },
      { label: 'Rural Development & Livelihoods', href: '/focus-areas/rural-development' },
      { label: 'Skill Development & Education', href: '/focus-areas/skill-development' },
      { label: 'Infrastructure Development', href: '/focus-areas/infrastructure-development' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Impact in Numbers', href: '/impact' },
      { label: 'Annual Reports', href: '/impact/annual-reports' },
      { label: 'Awards & Compliance', href: '/about/awards' },
      { label: '31-Year History', href: '/about/history' },
      { label: 'Partner / Collaborate', href: '/collaborate' },
    ],
  },
  {
    title: 'Privacy',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
]
