'use client'

import { useEffect, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import { scrollToHash, scrollToTop } from '../utils/scroll'

// Every route change starts at the top (or at the #anchor the link points to).
export default function ScrollToTop() {
  const pathname = usePathname()
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const t = setTimeout(() => { if (!scrollToHash(hash)) scrollToTop(true) }, 350)
      return () => clearTimeout(t)
    }
    scrollToTop(true)
  }, [pathname])
  return null
}
