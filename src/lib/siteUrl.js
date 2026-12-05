// Public origin of the site. Used for canonical URLs, Open Graph, the sitemap and structured data.
// Set SITE_URL (for example https://www.kavindugrand.lk) in the hosting environment.
export const siteOrigin = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://www.your-domain.example'
).replace(/\/$/, '')
