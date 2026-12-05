// Per-page SEO metadata. Pure data + helpers (no browser or Vite APIs) so the build script
// (scripts/postbuild.mjs) and the React <Seo /> component use exactly the same values.
import { site, faqs } from './siteContent.js'

export const SITE_TITLE = 'Kavindu Grand Banquet Hall'
export const OG_IMAGE = '/og-image.jpg'

// Titles stay near 60 characters and descriptions near 155, each naming Weralugama or Kuliyapitiya so local searches match.
export const pages = {
  '/': {
    title: 'Kavindu Grand Banquet Hall | Weralugama, Kuliyapitiya',
    description: `Air-conditioned banquet hall in Weralugama, Kuliyapitiya for weddings and homecomings. Up to ${site.capacity} guests, a garden for outdoor functions and a wedding package.`,
    crumb: 'Home',
  },
  '/about': {
    title: 'About Us | Kavindu Grand Banquet Hall, Weralugama',
    description: 'Meet Kavindu Grand, a banquet hall in Weralugama, Kuliyapitiya created for weddings and family celebrations. Discover the venue and why families choose us.',
    crumb: 'About',
  },
  '/hall': {
    title: `Air-Conditioned Banquet Hall, Up to ${site.capacity} Guests | Kavindu Grand`,
    description: `Air-conditioned banquet hall in Weralugama, Kuliyapitiya for up to ${site.capacity} guests, plus a garden for outdoor functions (up to 100 guests), parking and a free photo location.`,
    crumb: 'Hall',
  },
  '/events': {
    title: 'Weddings, Homecomings & Events | Kavindu Grand Kuliyapitiya',
    description: 'Host your wedding, reception, homecoming, outdoor function, engagement, birthday or corporate event at Kavindu Grand Banquet Hall, Weralugama, Kuliyapitiya.',
    crumb: 'Events',
  },
  '/packages': {
    title: 'Wedding Package & Custom Event Packages | Kavindu Grand',
    description: 'All-inclusive wedding package from Rs. 4,500 per guest (200+ guests) at Kavindu Grand, Weralugama, Kuliyapitiya, plus custom packages for smaller events.',
    crumb: 'Packages',
  },
  '/gallery': {
    title: 'Photo Gallery | Kavindu Grand Banquet Hall, Kuliyapitiya',
    description: 'Browse photographs of weddings, stages, decor, outdoor functions and the banquet hall at Kavindu Grand in Weralugama, Kuliyapitiya, Sri Lanka.',
    crumb: 'Gallery',
  },
  '/contact': {
    title: 'Contact & Enquiry | Kavindu Grand, Weralugama, Kuliyapitiya',
    description: 'Contact Kavindu Grand Banquet Hall in Weralugama, Kuliyapitiya. Send an enquiry by email, call or WhatsApp, read guest reviews, and find us on the map.',
    crumb: 'Contact',
  },
}

export const notFound = {
  title: 'Page Not Found | Kavindu Grand Banquet Hall',
  description: 'The page you were looking for could not be found.',
}

const c = site.contact

// Verified details only. Nothing here is invented: every field comes from siteContent.js.
export function venueJsonLd(origin) {
  const feature = (name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })
  return {
    '@context': 'https://schema.org',
    '@type': ['EventVenue', 'LocalBusiness'],
    '@id': origin + '/#venue',
    name: site.hallName,
    description: `Air-conditioned banquet hall in Weralugama, Kuliyapitiya, Sri Lanka, for weddings, homecomings and celebrations, with a garden for outdoor functions.`,
    url: origin + '/',
    image: origin + OG_IMAGE,
    telephone: c.phone.replace(/\s/g, ''),
    email: c.email,
    maximumAttendeeCapacity: site.capacity,
    hasMap: c.directionsUrl,
    sameAs: [site.social.facebook].filter(Boolean),
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.addressLines[0],
      addressLocality: 'Kuliyapitiya',
      addressRegion: 'North Western Province',
      postalCode: '60200',
      addressCountry: 'LK',
    },
    amenityFeature: [feature('Air conditioning'), feature('On-site parking'), feature('Outdoor garden for functions'), feature('Free photo location')],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '22:00',
    },
  }
}

// The wedding package and its venue-quoted starting rate (from the venue's flyer: Rs. 4,500 per guest, 200+ guests).
export function packageJsonLd(origin) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Special Wedding Package',
    serviceType: 'Wedding, homecoming and large event package',
    description: 'All-inclusive package for weddings, homecomings and large events of 200+ guests at Kavindu Grand Banquet Hall, Weralugama, Kuliyapitiya.',
    provider: { '@id': origin + '/#venue' },
    areaServed: { '@type': 'City', name: 'Kuliyapitiya' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'LKR',
      priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'LKR', minPrice: 4500, unitText: 'per guest' },
    },
  }
}

export function breadcrumbJsonLd(path, origin) {
  const items = [{ name: 'Home', path: '/' }]
  if (path !== '/' && pages[path]) items.push({ name: pages[path].crumb, path })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: origin + it.path })),
  }
}

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function jsonLdFor(path, origin) {
  const list = [breadcrumbJsonLd(path, origin)]
  if (path === '/') list.unshift(venueJsonLd(origin))
  if (path === '/packages') list.push(venueJsonLd(origin), packageJsonLd(origin))
  if (path === '/contact') list.push(faqJsonLd())
  return list
}
