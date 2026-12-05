'use client'

import { Camera, Flower2, LayoutGrid, MessageCircle, Music, Sparkles, Trees, UtensilsCrossed, Wind } from 'lucide-react'
import { outdoor } from '../../data/siteContent'
import { whatsappUrl } from '../../utils/contact'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import ScrubText from '../ui/ScrubText'
import SplitHeading from '../ui/SplitHeading'
import Shot from './Shot'
import SectionFrame from './SectionFrame'
import CapacityStrip from './CapacityStrip'

const icons = { Trees, Sparkles, Flower2, Camera, Wind, Music, LayoutGrid, UtensilsCrossed }

// Outdoor functions, in full. Lives on the Hall page; Home carries the short OutdoorTeaser.
export default function OutdoorFunctions({ id = 'outdoor' }) {
  const { photos: P, features, capacity } = outdoor
  return (
    <SectionFrame id={id} bgId={P.aerial.id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
        <div className="lg:col-span-7">
          <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>Outdoor functions</span></p>
          <SplitHeading text="When the Celebration Moves *Outdoors*" className="max-w-[18ch] text-[2.3rem] leading-[1.08] md:text-[3.4rem] lg:text-[4rem]" />
        </div>
        <div className="lg:col-span-5">
          <ScrubText className="text-[1.05rem] leading-[1.85] text-ivory md:text-[1.12rem]" text="Beyond the hall, the garden at Kavindu Grand becomes a venue of its own: round tables on the lawn, a canopy of string lights overhead, a floral arch at the gate and a covered stage for the band." />
        </div>
      </div>

      {capacity && <CapacityStrip n={capacity} note="Outdoor capacity" label="Guests, under the open sky" />}

      <div className="mt-12 grid gap-3 md:gap-4 lg:grid-cols-12">
        <Shot p={P.aerial} sizes="(min-width:1024px) 62vw, 100vw" className="aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:h-[27rem]" />
        <Shot p={P.arch} sizes="(min-width:1024px) 32vw, 100vw" className="aspect-[4/3] lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:h-auto" />
        <Shot p={P.dusk} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-[19rem]" />
        <Shot p={P.drummers} sizes="(min-width:1024px) 25vw, 100vw" className="aspect-[4/3] lg:col-span-3 lg:aspect-auto lg:h-[19rem]" />
        <Shot p={P.dance} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[20rem]" />
        <Shot p={P.band} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[20rem]" />
      </div>

      <ul role="list" className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => {
          const Icon = icons[f.icon]
          return (
            <li key={f.title} data-reveal="" data-delay={(i % 4) * 0.07} className="flex items-start gap-4">
              <Badge icon={Icon} bg="var(--color-garnet)" size={19} className="!size-12 shrink-0" />
              <div>
                <h3 className="font-display text-[1.25rem] font-normal leading-tight">{f.title}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ivory/70">{f.text}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <div data-reveal="" className="mt-14 flex flex-col items-start gap-3 border-t border-gold/25 pt-10 sm:flex-row sm:items-center">
        <Button href="/contact?type=Outdoor%20function#enquiry" variant="ruby">Plan an Outdoor Function</Button>
        <Button href={whatsappUrl('Hello Kavindu Grand, I would like to ask about hosting an outdoor function in your garden.')} external variant="outline-light" arrow={false}><span className="inline-flex items-center gap-2"><MessageCircle size={16} strokeWidth={1.7} aria-hidden="true" />Ask on WhatsApp</span></Button>
        <p className="text-[0.88rem] text-ivory/65 sm:ml-4">Tell us your date and guest count and we will confirm the garden layout.</p>
      </div>
    </SectionFrame>
  )
}