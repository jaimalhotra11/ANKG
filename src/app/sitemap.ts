import type { MetadataRoute } from 'next'
import { serviceCategories } from '@/lib/services'
import { posts } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ankgassociates.com'
  const now = new Date()

  const serviceUrls = serviceCategories.flatMap((c) => [
    { url: `${base}/services/${c.slug}`, priority: 0.8, freq: 'monthly' as const },
    ...(c.subServices || []).map((s) => ({
      url: `${base}/services/${c.slug}/${s.slug}`,
      priority: 0.6,
      freq: 'monthly' as const,
    })),
  ])

  const pages = [
    { url: base, priority: 1.0, freq: 'weekly' as const },
    { url: `${base}/about/firm`, priority: 0.9, freq: 'monthly' as const },
    { url: `${base}/about/partners`, priority: 0.9, freq: 'monthly' as const },
    { url: `${base}/about/values`, priority: 0.7, freq: 'monthly' as const },
    { url: `${base}/services`, priority: 0.9, freq: 'monthly' as const },
    ...serviceUrls,
    { url: `${base}/blog`, priority: 0.8, freq: 'weekly' as const },
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, priority: 0.6, freq: 'monthly' as const })),
    { url: `${base}/compliance-calendar`, priority: 0.9, freq: 'monthly' as const },
    { url: `${base}/career`, priority: 0.7, freq: 'monthly' as const },
    { url: `${base}/contact`, priority: 0.8, freq: 'yearly' as const },
    { url: `${base}/privacy`, priority: 0.3, freq: 'yearly' as const },
  ]

  return pages.map((p) => ({
    url: p.url,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }))
}
