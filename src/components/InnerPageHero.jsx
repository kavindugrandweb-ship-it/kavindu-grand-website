'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Img from './ui/Img'
import SplitHeading from './ui/SplitHeading'
import Breadcrumb from './Breadcrumb'

gsap.registerPlugin(ScrollTrigger)

// Shared hero for every inner page: photograph, breadcrumb, title and a short line of text.
export default function InnerPageHero({ eyebrow, title, text, img, pos = '50% 50%', trail }) {
  const root = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.from('[data-hero-img]', { scale: 1.14, duration: 2.2 }, 0)
          .from('[data-hero-crumb]', { opacity: 0, y: 14, duration: 0.9 }, 0.25)
          .from('[data-hero] [data-word]', { yPercent: 115, duration: 1.1, stagger: 0.08 }, 0.4)
          .from('[data-hero-sub]', { opacity: 0, y: 18, duration: 1 }, 0.9)
      }, root)
      return () => ctx.revert()
    })
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const ctx = gsap.context(() => {
        gsap.to('[data-hero-img]', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.4 } })
      }, root)
      return () => ctx.revert()
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} className="theme-dark relative isolate flex min-h-[62svh] items-end overflow-hidden bg-ink pt-32 text-ivory md:min-h-[68svh] md:pt-40">
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        <div data-hero-img="" className="h-full w-full lg:h-[112%]"><Img id={img} alt="" sizes="100vw" pos={pos} eager /></div>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_13/0.92)_0%,rgb(11_11_13/0.6)_45%,rgb(11_11_13/0.5)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.5),transparent_60%)]" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 -z-10 border border-gold/35 md:inset-6" />
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-14 md:px-14 md:pb-20">
        <Breadcrumb trail={trail} />
        <p className="ornament mb-4 mt-7 !gap-3 text-[0.72rem] font-semibold tracking-[0.28em] uppercase"><i aria-hidden="true" /><span>{eyebrow}</span></p>
        <SplitHeading as="h1" hero text={title} className="max-w-4xl text-[2.6rem] font-medium leading-[1.06] sm:text-6xl lg:text-[4.4rem]" />
        {text && <p data-hero-sub="" className="mt-6 max-w-[36rem] text-[1.02rem] leading-relaxed text-ivory/85 md:text-lg">{text}</p>}
      </div>
    </section>
  )
}
