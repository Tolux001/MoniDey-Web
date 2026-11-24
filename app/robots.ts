import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const indexable = process.env.NEXT_PUBLIC_INDEXING_ENABLED === 'true'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  return { rules: { userAgent: '*', allow: indexable ? '/' : undefined, disallow: indexable ? undefined : '/' }, ...(indexable && siteUrl ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl } : {}) }
}
