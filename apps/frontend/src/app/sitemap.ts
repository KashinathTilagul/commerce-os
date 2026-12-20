import type { MetadataRoute } from 'next'

const origin = 'https://commerce.abata.tech'
// The sitemap is built once per deploy, so this is the deploy date.
const lastModified = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/product', '/integrations', '/security', '/docs', '/demo', '/about', '/contact', '/privacy', '/terms']
  return paths.map((path) => ({
    url: `${origin}${path || '/'}`,
    lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.6,
  }))
}
