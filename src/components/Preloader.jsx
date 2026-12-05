'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { asset } from '../utils/img'
import { Medallion, OrnamentDivider } from './ui/Ornament'

const RING_R = 112
const RING_C = 2 * Math.PI * RING_R

// Bespoke luxury preloader: circular gold progress crest + split-curtain palace reveal.
export default function Preloader({ onLift, onDone }) {
  const root = useRef(null)
  const ringRef = useRef(null)
  const [pct, setPct] = useState(0)
  const [assetsReady, setAssetsReady] = useState(false)
  const lifted = useRef(false)

  // Track real asset loading (fonts + eager images + window load) with a safety cap.
  useEffect(() => {
    let cancelled = false
    const start = performance.now()
    const MIN_MS = 1000
    const MAX_MS = 6000

    const imgs = Array.from(document.images).filter((img) => img.loading !== 'lazy')
    const totalSteps = imgs.length + 2
    let completed = 0
    let target = 10

    const bump = () => {
      completed += 1
      target = Math.min(96, Math.round((completed / totalSteps) * 95))
    }

    const markAllLoaded = () => {
      if (cancelled) return
      target = 100
      const wait = Math.max(0, MIN_MS - (performance.now() - start))
      setTimeout(() => {
        if (!cancelled) setAssetsReady(true)
      }, wait)
    }

    const imgPromises = imgs.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete) {
            bump()
            resolve()
            return
          }
          const done = () => {
            bump()
            resolve()
          }
          img.addEventListener('load', done, { once: true })
          img.addEventListener('error', done, { once: true })
        }),
    )

    const fontPromise = (document.fonts?.ready || Promise.resolve()).then(bump).catch(bump)

    const loadPromise = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        bump()
        resolve()
        return
      }
      window.addEventListener(
        'load',
        () => {
          bump()
          resolve()
        },
        { once: true },
      )
    })

    Promise.all([...imgPromises, fontPromise, loadPromise]).then(markAllLoaded)
    const fallback = setTimeout(markAllLoaded, MAX_MS)

    let current = 0
    let rafId = 0
    const tick = () => {
      if (cancelled) return
      current += (target - current) * 0.11
      if (target === 100 && current > 99.3) current = 100
      setPct(Math.min(100, Math.round(current)))
      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(RING_C * (1 - current / 100))
      }
      if (current < 100 || target < 100) {
        rafId = requestAnimationFrame(tick)
      }
    }
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelled = true
      clearTimeout(fallback)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Entrance choreography.
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      gsap.from('[data-pl-crest]', { opacity: 0, scale: 0.9, duration: 1, ease: 'expo.out' })
      gsap.from('[data-pl-text]', { opacity: 0, y: 14, duration: 0.85, delay: 0.18, stagger: 0.08, ease: 'expo.out' })
    }, root)
    return () => {
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [])

  // Split-curtain exit once assets are ready and ring reaches 100%.
  useLayoutEffect(() => {
    if (!assetsReady || pct < 100 || lifted.current) return
    lifted.current = true
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = ''
          onDone()
        },
      })
      tl.to('[data-pl-content]', { opacity: 0, scale: 0.96, duration: 0.45, ease: 'power2.in' }, 0.08)
        .fromTo('[data-pl-seam]', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.45, ease: 'expo.out' }, 0.18)
        .add(onLift, 0.5)
        .to('[data-pl-left]', { xPercent: -100, duration: 1.05, ease: 'expo.inOut' }, 0.5)
        .to('[data-pl-right]', { xPercent: 100, duration: 1.05, ease: 'expo.inOut' }, 0.5)
        .to('[data-pl-seam]', { opacity: 0, duration: 0.35 }, 0.55)
    }, root)
    return () => ctx.revert()
  }, [assetsReady, pct, onLift, onDone])

  return (
    <div ref={root} aria-hidden="true" className="kg-preloader fixed inset-0 z-[60] overflow-hidden text-ivory">
      {/* Split palace doors */}
      <div
        data-pl-left=""
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[radial-gradient(circle_at_100%_45%,#6E0910_0%,#340408_55%,#090607_100%)]"
      >
        <div className="motif-pattern pointer-events-none absolute inset-0 opacity-45" />
      </div>
      <div
        data-pl-right=""
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[radial-gradient(circle_at_0%_45%,#6E0910_0%,#340408_55%,#090607_100%)]"
      >
        <div className="motif-pattern pointer-events-none absolute inset-0 opacity-45" />
      </div>

      {/* Center gold parting seam */}
      <span
        data-pl-seam=""
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 scale-y-0 bg-gradient-to-b from-transparent via-gold to-transparent opacity-0"
      />

      {/* Center crest + progress ring */}
      <div data-pl-content="" className="relative z-20 grid h-full w-full place-items-center px-6">
        <div className="pointer-events-none absolute inset-4 border border-gold/25 md:inset-7" />
        <Medallion className="pointer-events-none absolute w-[26rem] text-gold/[0.05] md:w-[34rem]" />

        <div className="relative flex flex-col items-center text-center">
          <div data-pl-crest="" className="relative grid size-[248px] place-items-center sm:size-[272px]">
            <svg viewBox="0 0 248 248" className="absolute inset-0 size-full -rotate-90">
              <circle cx="124" cy="124" r={RING_R} fill="none" stroke="rgb(212 175 55 / 0.16)" strokeWidth="1" />
              <circle
                cx="124"
                cy="124"
                r={RING_R - 8}
                fill="none"
                stroke="rgb(212 175 55 / 0.18)"
                strokeWidth="0.75"
                strokeDasharray="3 6"
                className="origin-center animate-[spin_28s_linear_infinite]"
              />
              <circle
                ref={ringRef}
                cx="124"
                cy="124"
                r={RING_R}
                fill="none"
                stroke="url(#kg-gold-ring)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C}
              />
              <defs>
                <linearGradient id="kg-gold-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B08D32" />
                  <stop offset="50%" stopColor="#F2DF9B" />
                  <stop offset="100%" stopColor="#D4AF37" />
                </linearGradient>
              </defs>
            </svg>

            <img
              src={asset('logo.png')}
              alt=""
              width="1389"
              height="595"
              className="relative h-auto w-[155px] sm:w-[172px]"
            />
          </div>

          <OrnamentDivider className="mt-6 w-40 text-gold/75" />

          <p data-pl-text="" className="mt-4 text-[0.66rem] font-semibold tracking-[0.34em] text-champagne/90 uppercase">
            Kuliyapitiya &middot; Sri Lanka
          </p>

          <p data-pl-text="" className="mt-2 font-display text-2xl italic tracking-wide text-gold">
            {String(pct).padStart(2, '0')}%
          </p>
        </div>
      </div>
    </div>
  )
}
