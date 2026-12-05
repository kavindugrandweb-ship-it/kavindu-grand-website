'use client'

import { Sparkles, Star, UtensilsCrossed } from 'lucide-react'
import { dining } from '../../data/siteContent'
import Img from '../ui/Img'
import Badge from '../ui/Badge'
import SplitHeading from '../ui/SplitHeading'
import { OrnamentDivider } from '../ui/Ornament'

const icons = { Star, Sparkles, UtensilsCrossed }

// The event buffet. Editorial header, one large dessert-counter photograph beside three quality notes, then a row of
// four buffet photographs. The venue supplies the buffet for its own events only, so there are no menu or restaurant claims.
export default function DiningCatering() {
  const { hero, thumbs, perks } = dining
  return (
    <section id="dining" className="theme-light relative isolate overflow-hidden bg-ivory py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgb(212_175_55/0.16),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgb(142_13_20/0.08),transparent_55%)]" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>The event buffet</span></p>
            <SplitHeading text="A *Feast* Worth Gathering For" className="max-w-[16ch] text-[2.4rem] leading-[1.06] md:text-[3.6rem] lg:text-[4.4rem]" />
          </div>
          <p data-reveal="" className="max-w-md text-[1.02rem] leading-[1.85] text-[color:var(--muted)] lg:col-span-4">The buffet at Kavindu Grand is prepared for the events held here, in the hall or out on the lawn. Every dish is made with care, and every counter is set to be admired.</p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-7">
            <span aria-hidden="true" className="absolute -left-3 -top-3 hidden size-full border border-gold sm:block" />
            <div data-img-reveal="" className="corners relative aspect-[4/3] overflow-hidden bg-ink shadow-[0_30px_70px_-26px_rgb(11_11_13/0.5)]">
              <div data-img-inner="" className="h-full"><Img id={hero.id} alt={hero.alt} sizes="(min-width:1024px) 58vw, 100vw" pos={hero.pos} /></div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <p data-reveal="" className="font-display text-[1.7rem] italic leading-[1.25] text-[color:var(--em)] md:text-[2.1rem]">Set out by the counter, shared at the table.</p>
            <OrnamentDivider className="mt-6 w-44 text-gold-muted" />
            <ul role="list" className="mt-8 grid gap-6">
              {perks.map((p, i) => {
                const Icon = icons[p.icon]
                return (
                  <li key={p.title} data-reveal="" data-delay={i * 0.08} className="flex items-start gap-4">
                    <Badge icon={Icon} bg="#EFE8D6" fg="var(--color-ruby)" size={20} className="!size-12 shrink-0" />
                    <div>
                      <h3 className="font-display text-[1.3rem] leading-tight">{p.title}</h3>
                      <p className="mt-1 text-[0.92rem] leading-relaxed text-[color:var(--muted)]">{p.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <ul role="list" className="mt-16 grid grid-cols-2 gap-3 md:mt-20 lg:grid-cols-4 lg:gap-4">
          {thumbs.map((t) => (
            <li key={t.id} className="shot relative aspect-[4/5] overflow-hidden bg-ink">
              <div data-img-reveal="" className="absolute inset-0"><div data-img-inner="" className="h-full"><Img id={t.id} alt={t.alt} sizes="(min-width:1024px) 24vw, 50vw" pos={t.pos} /></div></div>
              <span className="shot-cap">{t.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
