'use client'

import { useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from './ui/AppLink'
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import gsap from 'gsap'
import { nav, site, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'
import { getLenis } from '../utils/scroll'
import Button from './ui/Button'
import Social from './ui/Social'
import { Medallion } from './ui/Ornament'

// Full-screen luxury mobile navigation drawer with editorial numbering and concierge card.
export default function MobileNavigation({ open, onClose }) {
  const pathname = usePathname()
  const menu = useRef(null)
  const tl = useRef(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const t = gsap.timeline({
        paused: true,
        defaults: { ease: 'expo.out' },
        onReverseComplete: () => gsap.set(menu.current, { visibility: 'hidden' }),
      })
      t.set(menu.current, { visibility: 'visible' })
        .fromTo(
          menu.current,
          { clipPath: 'circle(0px at calc(100% - 2.1rem) 2.1rem)' },
          { clipPath: 'circle(160vmax at calc(100% - 2.1rem) 2.1rem)', duration: reduce ? 0.01 : 0.75, ease: 'expo.inOut' },
          0,
        )
      if (!reduce) {
        t.from('[data-mlink]', { yPercent: 105, opacity: 0, duration: 0.7, stagger: 0.045 }, 0.22)
          .from('[data-mfade]', { opacity: 0, y: 16, duration: 0.65, stagger: 0.06 }, 0.35)
          .from('[data-mline]', { scaleX: 0, transformOrigin: 'left', duration: 0.7, stagger: 0.045 }, 0.25)
      }
      tl.current = t
    }, menu)
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    if (open) { tl.current?.timeScale(1).play(); getLenis()?.stop() }
    else { tl.current?.timeScale(1.5).reverse(); getLenis()?.start() }
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; getLenis()?.start() }
  }, [open, onClose])

  return (
    <div
      id="mobile-menu"
      ref={menu}
      inert={!open || undefined}
      className="invisible fixed inset-0 z-0 flex flex-col overflow-y-auto bg-[radial-gradient(ellipse_at_85%_0%,#8E0D14_0%,#4A070C_42%,#0D090A_100%)] px-6 pb-8 pt-[86px] text-ivory lg:hidden"
    >
      <div aria-hidden="true" className="motif-pattern motif-fade-br pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-3 border border-gold/25" />
      <Medallion className="pointer-events-none fixed -bottom-24 -right-24 w-[22rem] text-gold/[0.07]" />

      <div data-mfade="" className="relative mb-3 flex items-center justify-between border-b border-gold/25 pb-3">
        <p className="ornament !gap-2.5 text-[0.65rem] font-semibold tracking-[0.26em] text-champagne uppercase">
          <i aria-hidden="true" />
          <span>Explore Kavindu Grand</span>
        </p>
        <span className="text-[0.68rem] tracking-[0.18em] text-ivory/50 uppercase">Menu</span>
      </div>

      <nav aria-label="Mobile" className="relative">
        <ul className="flex flex-col">
          {nav.map((n, i) => {
            const active = n.to === '/' ? pathname === '/' : pathname === n.to || pathname.startsWith(n.to + '/')
            return (
              <li key={n.to} className="relative overflow-hidden">
                <span
                  data-mline=""
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold/35 via-gold/15 to-transparent"
                />
                <div className="overflow-hidden">
                  <Link
                    data-mlink=""
                    href={n.to}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`group flex items-center justify-between py-3 transition-colors duration-300 ${active ? 'text-gold' : 'text-ivory hover:text-champagne'}`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className={`font-display text-sm italic ${active ? 'text-gold' : 'text-gold/55'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={`font-display text-[1.85rem] leading-none sm:text-[2.1rem] ${active ? 'italic' : ''}`}>
                        {n.label}
                      </span>
                    </span>
                    <span className="flex items-center gap-2.5">
                      {active && <span aria-hidden="true" className="clip-diamond size-2 bg-gold" />}
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${active ? 'text-gold' : 'text-gold/45'}`}
                      />
                    </span>
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="relative mt-auto pt-6">
        <div data-mfade="" className="gold-frame chamfer">
          <div className="gold-frame__in bg-midnight/90 p-4 backdrop-blur-md">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={tel(site.contact.phone)}
                className="flex items-center gap-3 border border-gold/25 bg-garnet/40 px-3.5 py-3 transition-colors hover:border-gold/60 hover:bg-garnet/70"
              >
                <span className="grid size-10 shrink-0 place-items-center border border-gold/35 bg-midnight text-[#38BDF8]">
                  <Phone size={19} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold tracking-[0.16em] text-champagne uppercase">Call Us</span>
                  <span className="mt-0.5 block truncate text-xs font-medium text-ivory">{site.contact.phone}</span>
                </span>
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-gold/25 bg-garnet/40 px-3.5 py-3 transition-colors hover:border-gold/60 hover:bg-garnet/70"
              >
                <span className="grid size-10 shrink-0 place-items-center border border-gold/35 bg-midnight text-[#25D366]">
                  <SiWhatsapp size={19} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold tracking-[0.16em] text-champagne uppercase">WhatsApp</span>
                  <span className="mt-0.5 block truncate text-xs font-medium text-ivory">Quick reply</span>
                </span>
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-3 text-xs text-ivory/70">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                {site.contact.hours}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} strokeWidth={1.6} className="text-gold" aria-hidden="true" />
                Kuliyapitiya
              </span>
            </div>

            <div className="mt-4">
              <Button href="/contact#enquiry" variant="ruby" className="w-full" onClick={onClose}>
                Check Your Date
              </Button>
            </div>
          </div>
        </div>

        <div data-mfade="" className="mt-4 flex items-center justify-between">
          <span className="text-[0.68rem] tracking-[0.18em] text-ivory/50 uppercase">Follow us</span>
          <Social bg="#1a0608" />
        </div>
      </div>
    </div>
  )
}
