'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from './ui/AppLink'
import { Menu, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { nav } from '../data/siteContent'
import { asset } from '../utils/img'
import Button from './ui/Button'
import TopContactBar from './TopContactBar'
import MobileNavigation from './MobileNavigation'

gsap.registerPlugin(ScrollTrigger)

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const pathname = usePathname()
  const close = useCallback(() => setOpen(false), [])

  // Solid header + scroll progress, both driven by ScrollTrigger (no scroll listeners).
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const st = ScrollTrigger.create({ start: 80, end: 'max', onToggle: (s) => setSolid(s.isActive) })
    let progress
    if (bar.current && !reduce) {
      progress = gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } })
    }
    return () => { st.kill(); progress?.scrollTrigger?.kill(); progress?.kill() }
  }, [pathname])

  const linkCls = (isActive) => `link-line py-1 text-[0.74rem] font-medium tracking-[0.18em] uppercase xl:text-[0.76rem] ${isActive ? 'text-gold' : 'text-ivory'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 ${solid && !open ? 'bg-garnet/92 shadow-[0_1px_0_rgb(212_175_55/0.35)] backdrop-blur-md' : open ? 'bg-transparent' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}>
      <div className="relative z-10"><TopContactBar collapsed={solid} /></div>
      <div className="relative z-10 mx-auto flex h-[68px] max-w-[1400px] items-center justify-between pl-7 pr-5 sm:px-8 md:h-[72px] md:px-10">
        <Link href="/" onClick={close} aria-label="Kavindu Grand Banquet Hall, home" className="block shrink-0">
          <img src={asset('logo.png')} alt="Kavindu Grand Banquet Hall" width="1389" height="595" className="h-[46px] w-auto md:h-[52px]" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {nav.map((n) => { const active = n.to === '/' ? pathname === '/' : pathname === n.to || pathname.startsWith(n.to + '/'); return <Link key={n.to} href={n.to} aria-current={active ? 'page' : undefined} className={linkCls(active)}>{n.label}</Link> })}
          <Button href="/contact#enquiry" variant="ruby" arrow={false} className="!min-h-11 !px-5">Check Your Date</Button>
        </nav>

        <button type="button" className="grid size-12 place-items-center text-ivory lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </div>
      <span ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left scale-x-0 bg-[linear-gradient(90deg,#8E0D14,#EBD58A,#8E0D14)]" />
      <MobileNavigation open={open} onClose={close} />
    </header>
  )
}
