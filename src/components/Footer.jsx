'use client'

import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Link from '../components/ui/AppLink'
import { nav, site, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'
import { asset } from '../utils/img'
import { scrollToTop } from '../utils/scroll'
import Social from './ui/Social'
import { Medallion, OrnamentDivider } from './ui/Ornament'

const c = site.contact
const year = new Date().getFullYear()
const headingCls = 'font-display text-[1.45rem] tracking-wide text-gold'
const linkCls = 'group inline-flex items-center gap-2.5 py-1.5 text-[0.94rem] text-ivory/75 transition-colors hover:text-gold'

export default function Footer() {
  return (
    <footer className="theme-dark relative isolate overflow-hidden bg-midnight text-ivory">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-[linear-gradient(90deg,#8E0D14,#EBD58A,#8E0D14)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_0%_0%,rgb(142_13_20/0.26),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgb(212_175_55/0.12),transparent_55%)]"
      />
      <div aria-hidden="true" className="motif-pattern motif-fade-br pointer-events-none absolute inset-0 -z-10 opacity-75" />
      
      <Medallion className="pointer-events-none absolute -bottom-24 -right-16 -z-10 w-[26rem] text-gold/[0.07]" />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-16 md:px-14 md:pb-8 md:pt-24 lg:pb-8">
        <OrnamentDivider className="mx-auto mb-14 w-64 text-gold" />
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5 lg:pr-8">
            <Link href="/" aria-label="Kavindu Grand Banquet Hall, home" className="inline-block">
              <img src={asset('logo.png')} alt="Kavindu Grand Banquet Hall" width="1389" height="595" loading="lazy" className="h-[86px] w-auto md:h-[96px]" />
            </Link>
            <p className="mt-5 max-w-sm text-[0.96rem] leading-[1.8] text-ivory/75">
              One grand banquet hall in Kuliyapitiya for weddings, receptions, homecomings, engagements and every family celebration, welcoming up to {site.capacity} guests under one roof.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Social />
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-[0.74rem] font-semibold tracking-[0.18em] text-gold uppercase transition-colors hover:border-gold hover:bg-gold hover:text-ink"
              >
                <span>Check Your Date</span>
                <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className={headingCls}>Explore</h2>
            <span aria-hidden="true" className="mt-2 block h-px w-12 bg-gold/40" />
            <ul role="list" className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link href={n.to} className={linkCls}>
                    <span aria-hidden="true" className="clip-diamond size-1.5 bg-gold/45 transition-all duration-300 group-hover:rotate-45 group-hover:bg-gold" />
                    <span>{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Card Column */}
          <address className="not-italic lg:col-span-4">
            <div className="border border-gold/20 bg-ink/55 p-6 backdrop-blur-sm sm:p-7">
              <h2 className={headingCls}>Visit &amp; Contact</h2>
              <span aria-hidden="true" className="mt-2 block h-px w-12 bg-gold/40" />
              <ul role="list" className="mt-5 space-y-4 text-[0.92rem] text-ivory/80">
                <li className="flex gap-3.5">
                  <MapPin size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{c.addressLines.join(', ')}</span>
                </li>
                <li className="flex gap-3.5">
                  <Phone size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="flex flex-wrap gap-x-3 gap-y-1">
                    <a className="link-line inline-block py-0.5 hover:text-gold" href={tel(c.phone)}>{c.phone}</a>
                    <span aria-hidden="true" className="text-gold/40">/</span>
                    <a className="link-line inline-block py-0.5 hover:text-gold" href={tel(c.phoneAlt)}>{c.phoneAlt}</a>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <MessageCircle size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <a className="link-line inline-block py-0.5 hover:text-gold" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                </li>
                <li className="flex gap-3.5">
                  <Mail size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <a className="link-line inline-block break-all py-0.5 hover:text-gold" href={`mailto:${c.email}`}>{c.email}</a>
                </li>
                <li className="flex gap-3.5">
                  <Clock size={17} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{c.hours}</span>
                </li>
              </ul>
            </div>
          </address>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-gold/25 pt-7 text-[0.86rem] text-ivory/70 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} {site.hallName}. All rights reserved.</p>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <a
              href={site.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Website design and development by ${site.credit.name}`}
              className="group inline-flex items-center gap-3 border border-gold/25 bg-ink/70 px-4 py-2 transition-all duration-300 hover:border-gold/70 hover:bg-ink"
            >
              <span className="text-[0.68rem] font-medium tracking-[0.18em] text-ivory/65 uppercase transition-colors group-hover:text-ivory/90">
                Developed by
              </span>
              <span aria-hidden="true" className="h-4 w-px bg-gold/30" />
              <img
                src={asset('miyura-labs.png')}
                alt={site.credit.name}
                width="220"
                height="44"
                loading="lazy"
                className="h-6 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </a>

            <button
              type="button"
              onClick={() => scrollToTop()}
              aria-label="Back to top"
              className="badge-oct shrink-0"
              style={{ '--badge-bg': '#0F0A0B' }}
            >
              <ArrowUp size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
