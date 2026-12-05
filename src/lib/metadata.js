import { OG_IMAGE, SITE_TITLE, notFound, pages } from '../data/seo'

// Builds the Next.js metadata object for a route: title, description, canonical,
// Open Graph and Twitter cards. Values live in src/data/seo.js.
export function pageMetadata(path) {
  const m = pages[path]
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { type: 'website', locale: 'en_LK', siteName: SITE_TITLE, title: m.title, description: m.description, url: path, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Kavindu Grand Banquet Hall, Weralugama, Kuliyapitiya' }] },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [OG_IMAGE] },
  }
}

export const notFoundMetadata = {
  title: { absolute: notFound.title },
  description: notFound.description,
  robots: { index: false, follow: false },
}
