import { FOCUS_AREAS_DETAIL, PROJECTS_LIST } from '@/data/pagesData'
import { SITE_URL } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap() {
  const lastModified = new Date('2026-12-13')

  const staticRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/about/team', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about/awards', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about/history', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/focus-areas', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/projects', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/impact', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/impact/annual-reports', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/where-we-work', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/updates', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/gallery', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/collaborate', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.4, changeFrequency: 'yearly' },
  ]

  const domainRoutes = FOCUS_AREAS_DETAIL.map((d) => ({
    path: `/focus-areas/${d.slug}`,
    priority: 0.85,
    changeFrequency: 'monthly',
  }))

  const projectRoutes = PROJECTS_LIST.map((p) => ({
    path: `/projects/${p.slug}`,
    priority: 0.85,
    changeFrequency: 'monthly',
  }))

  return [...staticRoutes, ...domainRoutes, ...projectRoutes].map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
