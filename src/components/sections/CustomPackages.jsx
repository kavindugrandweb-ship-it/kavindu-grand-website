'use client'

import { ArrowUpRight, Briefcase, Cake, CalendarHeart, Check, Gem, Heart, PartyPopper, Sparkles, Wine } from 'lucide-react'
import Link from '../ui/AppLink'
import { customPackage, events } from '../../data/siteContent'
import Button from '../ui/Button'
import SectionHeading from '../SectionHeading'

const eventIcons = { Heart, Wine, Sparkles, Gem, Cake, Briefcase, CalendarHeart, PartyPopper }
// Weddings, receptions and homecomings are covered by the wedding package; everything else is a custom package.
const smaller = events.filter((e) => !['weddings', 'receptions', 'homecomings'].includes(e.id))
const enquire = (type) => `/contact?type=${encodeURIComponent(type)}&package=${encodeURIComponent('Custom package')}#enquiry`

export default function CustomPackages() {
  return (
    <section id="custom" className="theme-light relative isolate overflow-hidden bg-ivory-deep py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.18),transparent_50%),radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.08),transparent_55%)]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Smaller events" title="*Custom* Packages, Built on Request" text={customPackage.lead} />
            <ul role="list" className="mt-8 grid gap-3.5">
              {customPackage.points.map((pt) => (
                <li key={pt} data-reveal="" className="flex items-start gap-3 text-[0.98rem] leading-snug">
                  <span aria-hidden="true" className="clip-diamond mt-[0.2rem] grid size-4 shrink-0 place-items-center bg-ruby text-ivory"><Check size={10} strokeWidth={3} /></span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div data-reveal="" className="mt-9"><Button href={enquire('Other')} variant="dark">Request a Custom Package</Button></div>
          </div>

          <ul role="list" className="grid border-l border-t border-ink/15 sm:grid-cols-2 lg:col-span-7">
            {smaller.map((e) => {
              const Icon = eventIcons[e.icon]
              return (
                <li key={e.id} className="border-b border-r border-ink/15">
                  <Link href={enquire(e.type)} className="group flex min-h-[10.5rem] flex-col justify-between gap-5 p-6 transition-colors duration-500 hover:bg-garnet hover:text-ivory">
                    <div className="flex items-start justify-between gap-4">
                      {Icon && <span className="grid size-10 place-items-center border border-gold bg-ivory text-ruby"><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></span>}
                      <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-ruby transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold" />
                    </div>
                    <div>
                      <span className="block font-display text-[1.7rem] leading-[1.05]">{e.title}</span>
                      <span className="mt-1.5 block text-[0.76rem] tracking-[0.12em] uppercase opacity-65">Custom package on request</span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
