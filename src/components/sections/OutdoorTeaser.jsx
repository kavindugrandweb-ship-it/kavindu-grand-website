'use client'

import { ArrowRight, Camera, Music, Sparkles, Trees } from 'lucide-react'
import Link from '../ui/AppLink'
import { outdoor } from '../../data/siteContent'
import Button from '../ui/Button'
import SplitHeading from '../ui/SplitHeading'
import Shot from './Shot'
import SectionFrame from './SectionFrame'

const chips = [
  { icon: Trees, text: 'Natural garden setting' },
  { icon: Sparkles, text: 'Canopy of string lights' },
  { icon: Music, text: 'Live band stage' },
  { icon: Camera, text: 'Photo opportunities' },
]

// Short outdoor feature for Home. Full details, every photograph and the amenity list live on the Hall page.
export default function OutdoorTeaser() {
  const { photos: P, capacity } = outdoor
  return (
    <SectionFrame id="outdoor" bgId={P.aerial.id} flip>
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>Outdoor functions</span></p>
          <SplitHeading text="Out Under the *Lights*" className="text-[2.3rem] leading-[1.08] md:text-[3.2rem]" />
          <p data-reveal="" className="mt-6 max-w-md text-[1.02rem] leading-[1.85] text-ivory/80">The garden at Kavindu Grand hosts celebrations of its own: tables on the lawn, strings of lights overhead and a stage for the band.</p>
          {capacity && (
            <p data-reveal="" className="mt-8 flex items-end gap-4 border-y border-gold/25 py-5">
              <span className="text-gold-grad font-display text-[4rem] font-normal leading-[0.85] md:text-[5rem]">{capacity}</span>
              <span className="pb-1 font-display text-[1.3rem] italic leading-tight">guests outdoors,<br />at most</span>
            </p>
          )}
          <ul role="list" className="mt-7 grid gap-3 sm:grid-cols-2">
            {chips.map((c, i) => (
              <li key={c.text} data-reveal="" data-delay={i * 0.06} className="flex items-center gap-3 text-[0.92rem] text-ivory/90">
                <span className="grid size-9 shrink-0 place-items-center border border-gold/40 bg-garnet/70 text-gold"><c.icon size={16} strokeWidth={1.5} aria-hidden="true" /></span>{c.text}
              </li>
            ))}
          </ul>
          <div data-reveal="" className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/hall#outdoor" variant="ruby">See Outdoor Details</Button>
            <Link href="/contact?type=Outdoor%20function#enquiry" className="link-line inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-semibold tracking-[0.16em] text-champagne uppercase">Plan an outdoor function<ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" /></Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-6 gap-3 md:gap-4">
            <Shot p={P.aerial} sizes="(min-width:1024px) 58vw, 100vw" className="col-span-6 aspect-[16/10]" />
            <Shot p={P.arch} sizes="(min-width:1024px) 24vw, 50vw" className="col-span-3 aspect-[4/5]" />
            <Shot p={P.band} sizes="(min-width:1024px) 24vw, 50vw" className="col-span-3 aspect-[4/5]" />
          </div>
        </div>
      </div>
    </SectionFrame>
  )
}