import type { MetadataRoute } from 'next'

const SITE = 'https://immi.community'

const paths = [
  '/',
  '/about',
  '/create',
  '/app',
  '/legal/terms-of-use',
  '/legal/community-guidelines',
  '/legal/privacy-policy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: path === '/' ? SITE : `${SITE}${path}`,
    lastModified: '2026-12-05',
    changeFrequency: path.startsWith('/legal') ? 'yearly' : 'monthly',
    priority: path === '/' ? 1 : path.startsWith('/legal') ? 0.4 : 0.8,
  }))
}
