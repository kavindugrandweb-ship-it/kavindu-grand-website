'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import useReveals from '../hooks/useReveals'

// Wraps every page: wires the scroll animations for that page's DOM,
// fades the page in, and moves focus to <main> for keyboard and screen-reader users.
export default function Page({ path, children }) {
  const first = useRef(true)
  useReveals()
  useEffect(() => {
    const main = document.getElementById('main')
    if (!first.current) main?.focus({ preventScroll: true })
    first.current = false
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => clearTimeout(t)
  }, [])
  useLayoutEffect(() => { document.documentElement.dataset.route = path }, [path])
  return (
    <>
      <div className="page-enter">{children}</div>
    </>
  )
}
