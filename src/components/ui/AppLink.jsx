'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { scrollToHash } from '../../utils/scroll'

// next/link with two site-specific behaviours:
//  - scroll={false}: ScrollToTop (Lenis) owns scroll position, so Next does not also scroll.
//  - a link to "#anchor" on the page you are already on glides there instead of doing nothing.
export default function AppLink({ href, onClick, ref, ...rest }) {
  const pathname = usePathname()
  const handle = (e) => {
    onClick?.(e)
    if (e.defaultPrevented || typeof href !== 'string') return
    const i = href.indexOf('#')
    if (i === -1) return
    const path = href.slice(0, i).split('?')[0]
    if ((path === '' || path === pathname) && !href.includes('?')) {
      e.preventDefault()
      if (scrollToHash(href.slice(i))) history.pushState(null, '', href)
    }
  }
  return <Link ref={ref} href={href} scroll={false} onClick={handle} {...rest} />
}
