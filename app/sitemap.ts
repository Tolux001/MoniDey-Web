import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (!siteUrl || process.env.NEXT_PUBLIC_INDEXING_ENABLED !== 'true') return []
  return ['', '/features', '/about', '/contact', '/privacy', '/terms'].map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : 0.65 }))
}
