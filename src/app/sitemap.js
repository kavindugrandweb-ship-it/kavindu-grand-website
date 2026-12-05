import { pages } from '../data/seo'
import { siteOrigin } from '../lib/siteUrl'

export default function sitemap() {
  const lastModified = new Date()
  return Object.keys(pages).map((p) => ({ url: siteOrigin + (p === '/' ? '/' : p), lastModified, priority: p === '/' ? 1 : 0.8 }))
}
