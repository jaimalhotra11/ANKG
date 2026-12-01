import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/portal', '/admin', '/login'],
      },
    ],
    sitemap: 'https://ankgassociates.com/sitemap.xml',
    host: 'https://ankgassociates.com',
  }
}
