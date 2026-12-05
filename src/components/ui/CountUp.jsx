'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Number that counts up once when scrolled into view. The final value is in the
// markup, so it reads correctly without JavaScript and under reduced motion.
export default function CountUp({ to, suffix = '', className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const o = { v: 0 }
      el.textContent = `0${suffix}`
      const tween = gsap.to(o, {
        v: to, duration: 2.2, ease: 'power3.out',
        onUpdate: () => { el.textContent = `${Math.round(o.v)}${suffix}` },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      })
      return () => { tween.scrollTrigger?.kill(); tween.kill(); el.textContent = `${to}${suffix}` }
    })
    return () => mm.revert()
  }, [to, suffix])
  return <span ref={ref} className={`[font-variant-numeric:lining-nums_tabular-nums] ${className}`}>{to}{suffix}</span>
}
