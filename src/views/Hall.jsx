'use client'

import { useState } from 'react'
import Link from '../components/ui/AppLink'
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Cake, CalendarHeart, Gem, Heart, PartyPopper, Sparkles, Wine } from 'lucide-react'
import { events, hallShots, hallViews, quotes, site } from '../data/siteContent'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import Img from '../components/ui/Img'
import Button from '../components/ui/Button'
import ScrubText from '../components/ui/ScrubText'
import SplitHeading from '../components/ui/SplitHeading'
import Quote from '../components/Quote'
import CallToAction from '../components/CallToAction'
import Shot from '../components/sections/Shot'
import SectionFrame from '../components/sections/SectionFrame'
import CapacityStrip from '../components/sections/CapacityStrip'
import OutdoorFunctions from '../components/sections/OutdoorFunctions'
import Facilities from '../components/sections/Facilities'

const eventIcons = { Heart, Wine, Sparkles, Gem, Cake, Briefcase, CalendarHeart, PartyPopper }

// Section header shared by the hall sections: eyebrow + word-by-word heading on the left, scrubbed paragraph on the right.
function Head({ eyebrow, title, text }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
      <div className="lg:col-span-7">
        <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>{eyebrow}</span></p>
        <SplitHeading text={title} className="max-w-[18ch] text-[2.3rem] leading-[1.08] md:text-[3.4rem] lg:text-[4rem]" />
      </div>
      {text && <div className="lg:col-span-5"><ScrubText className="text-[1.05rem] leading-[1.85] text-ivory md:text-[1.12rem]" text={text} /></div>}
    </div>
  )
}

export default function Hall() {
  const [active, setActive] = useState(0)
  const current = hallViews[active]
  const prev = () => setActive((i) => (i - 1 + hallViews.length) % hallViews.length)
  const next = () => setActive((i) => (i + 1) % hallViews.length)
  const H = hallShots
  return (
    <Page path="/hall">
      <InnerPageHero eyebrow="The banquet hall" title="One Grand Hall, Made for *Celebration*" text={`An air-conditioned hall with chandeliers, warm gold walls and room for up to ${site.capacity} guests, plus a garden for outdoor functions.`} img={16} pos="40% 50%" trail={[{ label: 'Home', to: '/' }, { label: 'Hall' }]} />

      {/* 1. The hall: same composition as the outdoor section below */}
      <SectionFrame id="hall" bgId={16} flip>
        <Head eyebrow="The banquet hall" title="A Warm, Glowing Space for Your Whole *Family*" text="Kavindu Grand has one main banquet hall. From the first guest through the doors to the last dance, it holds your ceremony, your reception and your celebration together under one air-conditioned roof." />
        <CapacityStrip n={site.capacity} note="Maximum capacity" label="Guests in one air-conditioned hall" />

        <div className="mt-12 grid gap-3 md:gap-4 lg:grid-cols-12">
          <Shot p={H.main} sizes="(min-width:1024px) 62vw, 100vw" className="aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:h-[27rem]" />
          <Shot p={H.stage} sizes="(min-width:1024px) 32vw, 100vw" className="aspect-[4/3] lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:h-auto" />
          <Shot p={H.reception} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-[19rem]" />
          <Shot p={H.head} sizes="(min-width:1024px) 25vw, 100vw" className="aspect-[4/3] lg:col-span-3 lg:aspect-auto lg:h-[19rem]" />
          <Shot p={H.tables} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[20rem]" />
          <Shot p={H.arch} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[20rem]" />
        </div>

        <div data-reveal="" className="mt-14 flex flex-col items-start gap-3 border-t border-gold/25 pt-10 sm:flex-row sm:items-center">
          <Button href="/contact#enquiry" variant="ruby">Check Your Date</Button>
          <Button href="/gallery" variant="outline-light" arrow={false}>See the Gallery</Button>
          <p className="text-[0.88rem] text-ivory/65 sm:ml-4">Call ahead and we will show you the hall before you decide.</p>
        </div>
      </SectionFrame>

      {/* 2. Inside the hall: the interactive viewer, in the same frame */}
      <SectionFrame id="inside" bgId={46} tone="charcoal">
        <Head eyebrow="Inside the hall" title="See the Hall in Its *Best* Light" text="Explore the main space, stage styling, table settings and evening lighting, one view at a time." />

        <div className="mt-12 flex items-center justify-between gap-4">
          <span className="font-display text-2xl tracking-wider text-gold">
            {String(active + 1).padStart(2, '0')} <span className="text-ivory/40">/ {String(hallViews.length).padStart(2, '0')}</span>
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={prev} aria-label="Previous hall view" className="grid size-11 place-items-center border border-gold/40 bg-midnight/70 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink">
              <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next hall view" className="grid size-11 place-items-center border border-gold/40 bg-midnight/70 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-ink">
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-5 border border-gold/25 bg-midnight p-2 sm:p-3">
          <div className="relative overflow-hidden bg-ink">
            <div data-img-reveal="" className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-[16/9] lg:aspect-[21/10]">
              <div data-img-inner="" className="relative h-full">
                {hallViews.map((v, i) => (
                  <div key={v.id} className={`absolute inset-0 transition-opacity duration-[900ms] ease-lux ${i === active ? 'opacity-100' : 'opacity-0'}`} aria-hidden={i !== active}>
                    <Img id={v.id} alt={v.title} sizes="(min-width:1024px) 90vw, 100vw" pos={v.pos} />
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-midnight p-5 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:bg-gradient-to-t sm:from-ink/95 sm:via-ink/65 sm:to-transparent sm:p-10 sm:pt-24">
              <p className="text-[0.7rem] font-semibold tracking-[0.26em] text-gold uppercase">{current.subtitle}</p>
              <h3 className="mt-2 font-display text-2xl leading-tight text-ivory sm:text-4xl">{current.title}</h3>
              <p className="mt-2 max-w-2xl text-[0.92rem] leading-relaxed text-ivory/80 sm:text-[0.95rem]">{current.text}</p>
            </div>
          </div>

          <ul role="list" className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 sm:grid-cols-5 sm:gap-3">
            {hallViews.map((v, i) => {
              const isActive = i === active
              return (
                <li key={v.id} className={i === hallViews.length - 1 ? 'col-span-2 sm:col-span-1' : ''}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={`group flex w-full flex-col border text-left transition-all duration-300 ${isActive ? 'border-gold bg-charcoal' : 'border-gold/15 bg-ink/60 opacity-70 hover:border-gold/50 hover:opacity-100'}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink"><Img id={v.id} alt="" sizes="20vw" pos={v.pos} /></div>
                    <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                      <span className={`truncate text-[0.72rem] font-semibold tracking-[0.12em] uppercase ${isActive ? 'text-gold' : 'text-ivory/80 group-hover:text-ivory'}`}>{v.title}</span>
                      <span className="font-display text-sm italic text-gold/70">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </SectionFrame>

      {/* 3. Outdoor functions, in full */}
      <OutdoorFunctions />

      {/* 4. Amenities and facilities, parking, photo location */}
      <Facilities />

      {/* 5. Suited to: same frame */}
      <SectionFrame id="suited" bgId={22} flip>
        <Head eyebrow="Suited to" title="Celebrations the Hall Is *Made* For" />
        <ul role="list" className="mt-14 grid border-l border-t border-gold/25 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((e) => {
            const Icon = eventIcons[e.icon]
            return (
              <li key={e.id} className="border-b border-r border-gold/25">
                <Link href={`/contact?type=${encodeURIComponent(e.type)}#enquiry`} className="group flex min-h-[10.5rem] flex-col justify-between gap-5 p-6 transition-colors duration-500 hover:bg-garnet">
                  <div className="flex items-start justify-between gap-4">
                    {Icon && (
                      <span className="grid size-10 place-items-center border border-gold/40 bg-midnight text-gold">
                        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                    )}
                    <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <div>
                    <span className="block font-display text-[1.7rem] leading-[1.05]">{e.title}</span>
                    <span className="mt-1.5 block text-[0.76rem] tracking-[0.12em] text-ivory/60 uppercase">{e.capacity}</span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </SectionFrame>

      <section className="theme-light bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14"><Quote text={quotes.timeless} cite="Kavindu Grand" /></div>
      </section>

      <CallToAction title="Come and See the Hall for *Yourself*" text="Call or send an enquiry and we will help you arrange a time to visit and talk through your plans." />
    </Page>
  )
}
