'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Preloader from './Preloader'
import Header from './Header'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import StickyBookBar from './StickyBookBar'
import ScrollToTop from './ScrollToTop'
import Snowfall from './Snowfall'
import { ReadyProvider } from './ReadyContext'
import useSmoothScroll from '../hooks/useSmoothScroll'

const seen = () => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('kg-intro') === '1'
  } catch { return false }
}

// Persistent chrome around every route: header, footer, WhatsApp button, smooth scroll, first-visit curtain.
export default function SiteShell({ children }) {
  const pathname = usePathname()
  // Server and first client render agree (curtain on the Home landing only). A returning visitor,
  // or someone who prefers reduced motion, has it removed in a layout effect, before first paint.
  const [skip, setSkip] = useState(pathname !== '/')
  const [ready, setReady] = useState(skip)
  const [showPre, setShowPre] = useState(!skip)
  const curtainOnArrival = useRef(!skip)
  useLayoutEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- must read sessionStorage after hydration; layout effect runs before paint
    if (curtainOnArrival.current && seen()) { setSkip(true); setReady(true); setShowPre(false) }
  }, [])
  const lift = useCallback(() => { setReady(true); try { sessionStorage.setItem('kg-intro', '1') } catch { /* private mode */ } }, [])
  const done = useCallback(() => setShowPre(false), [])
  useSmoothScroll()
  return (
    <ReadyProvider value={ready}>
      {showPre && <Preloader onLift={lift} onDone={done} />}
      <ScrollToTop />
      <Snowfall />
      <div className="grain" aria-hidden="true" />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-3 focus:text-ink">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="w-full max-w-full overflow-x-clip">{children}</main>
      <Footer />
      <WhatsAppButton />
      <StickyBookBar />
    </ReadyProvider>
  )
}
