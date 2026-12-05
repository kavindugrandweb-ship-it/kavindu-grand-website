'use client'

import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

// Page-wide scroll choreography. Elements are fully visible without JS;
// each tween only runs when motion is allowed.
//   [data-split]        word-by-word heading reveal
//   [data-reveal]       fade + rise (data-delay optional)
//   [data-img-reveal]   clip-path wipe, inner [data-img-inner] settles from a slight zoom
//   [data-parallax]     subtle scrubbed drift (value = px)
export default function useReveals() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-split]:not([data-hero])').forEach((h) => {
        const words = h.querySelectorAll('[data-word]')
        gsap.from(words, {
          yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.07,
          scrollTrigger: { trigger: h, start: 'top 88%', toggleActions: 'play none none none' },
        })
      })
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 28, opacity: 0, duration: 1, ease: 'power3.out', delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
        })
      })
      gsap.utils.toArray('[data-img-reveal]').forEach((el) => {
        const inner = el.querySelector('[data-img-inner]')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } })
        tl.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' })
        if (inner) tl.from(inner, { scale: 1.12, duration: 1.4, ease: 'expo.out', clearProps: 'transform' }, 0)
      })
    })
    // Run continuous scrub parallax only on fine-pointer (desktop) devices so mobile touch scrolling stays locked to the compositor without image jumps.
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      gsap.utils.toArray('[data-img-reveal] img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -5, scale: 1.1 }, {
          yPercent: 5, scale: 1.1, ease: 'none',
          scrollTrigger: { trigger: img.closest('[data-img-reveal]'), start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        })
      })
      gsap.utils.toArray('[data-scrub]').forEach((el) => {
        gsap.fromTo(el.querySelectorAll('[data-sw]'), { opacity: 0.18 }, {
          opacity: 1, ease: 'none', stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: 0.4 },
        })
      })
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax || 60)
        gsap.fromTo(el, { y: -amt }, {
          y: amt, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        })
      })
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])
}
