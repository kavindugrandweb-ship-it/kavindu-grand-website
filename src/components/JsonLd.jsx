import { jsonLdFor } from '../data/seo'
import { siteOrigin } from '../lib/siteUrl'

// Server component: verified LocalBusiness/EventVenue, breadcrumb and FAQ structured data,
// written into the page's static HTML so crawlers read it without running JavaScript.
export default function JsonLd({ path }) {
  return jsonLdFor(path, siteOrigin).map((obj, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj).replace(/</g, '\\u003c') }} />
  ))
}
