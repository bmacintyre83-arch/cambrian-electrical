import type { MetadataRoute } from 'next'
import { UPCOMING_KITS } from '@/lib/kits'
import { kitPagePublic } from '@/lib/kit-access'
import { SITE_URL } from '@/lib/site'

const PAGES: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/app', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/electrical', priority: 0.9, changeFrequency: 'weekly' },
  ...UPCOMING_KITS.filter((kit) => kitPagePublic(kit.slug)).map((kit) => ({
    path: `/trades/${kit.slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  { path: '/support', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
