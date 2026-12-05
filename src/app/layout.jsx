import '@fontsource/bodoni-moda/400.css'
import '@fontsource/bodoni-moda/500.css'
import '@fontsource/bodoni-moda/600.css'
import '@fontsource/bodoni-moda/400-italic.css'
import '@fontsource/bodoni-moda/500-italic.css'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-sinhala'
import './globals.css'
import SiteShell from '../components/SiteShell'
import { siteOrigin } from '../lib/siteUrl'
import { SITE_TITLE } from '../data/seo'

export const metadata = {
  metadataBase: new URL(siteOrigin),
  applicationName: SITE_TITLE,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport = { themeColor: '#0F0A0B', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Before first paint: a returning visitor (or reduced-motion user) must never see the curtain flash. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('kg-intro')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('kg-seen')}catch(e){}" }} />
      </head>
      <body>
        <noscript><style>{'.kg-preloader{display:none!important}'}</style></noscript>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
