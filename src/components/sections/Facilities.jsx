'use client'

import { Camera, Car, Flower2, Heart, KeyRound, Lamp, LayoutGrid, Music, Snowflake, Sparkles, Trees, UtensilsCrossed, Users, Wind } from 'lucide-react'
import { arrival, facilities } from '../../data/siteContent'
import Img from '../ui/Img'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import SplitHeading from '../ui/SplitHeading'
import { Medallion } from '../ui/Ornament'

const icons = { KeyRound, Snowflake, Users, Lamp, Flower2, Music, Heart, UtensilsCrossed, Trees, Sparkles, LayoutGrid, Wind }

function ArrivalCard({ c, Icon, chips }) {
  return (
    <article data-reveal="" className="theme-dark group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 -z-20 transition-transform duration-[1400ms] ease-lux group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"><Img id={c.id} alt={c.alt} sizes="(min-width:1024px) 48vw, 100vw" pos={c.pos} /></div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_13/0.94),rgb(11_11_13/0.4)_60%,rgb(11_11_13/0.1))]" />
      <div className="p-7 md:p-9">
        <Badge icon={Icon} bg="var(--color-garnet)" size={20} className="!size-12" />
        <h3 className="mt-5 font-display text-[2rem] font-normal leading-tight md:text-[2.4rem]">{c.title}</h3>
        <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-ivory/85">{c.text}</p>
        {chips && (
          <ul role="list" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.84rem] text-champagne">
            {chips.map((s) => <li key={s} className="inline-flex items-center gap-2"><span aria-hidden="true" className="clip-diamond size-1.5 bg-gold" />{s}</li>)}
          </ul>
        )}
      </div>
    </article>
  )
}

// Amenities & facilities (hall and garden), then the two arrival conveniences the venue is known for: parking and a free photo location.
export default function Facilities({ id = 'facilities' }) {
  return (
    <section id={id} className="theme-light relative isolate overflow-hidden bg-pearl py-24 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.2),transparent_52%),radial-gradient(ellipse_at_0%_100%,rgb(201_17_27/0.07),transparent_50%)]" />
      <Medallion className="pointer-events-none absolute -left-36 bottom-10 -z-10 hidden w-[30rem] text-gold-muted/[0.12] lg:block" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p data-reveal="" className="ornament mb-6 !gap-3"><i aria-hidden="true" /><span>Amenities &amp; facilities</span></p>
              <SplitHeading text="Everything Under *One* Roof, and Under the Sky" className="text-[2.2rem] leading-[1.1] md:text-[2.9rem]" />
              <p data-reveal="" className="mt-6 max-w-sm text-base leading-[1.85] text-[color:var(--muted)]">The hall, the garden and the small conveniences in between, so your families have what they need from the first arrival to the last photograph.</p>
              <div data-reveal="" className="mt-8"><Button href="/contact#enquiry" variant="dark">Ask About Your Date</Button></div>
            </div>
          </div>

          <div className="grid gap-14 lg:col-span-8">
            {facilities.map((g) => (
              <div key={g.id}>
                <div data-reveal="" className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/20 pb-4">
                  <h3 className="font-display text-[1.9rem] font-normal leading-none md:text-[2.2rem]">{g.title}</h3>
                  <p className="text-[0.76rem] font-semibold tracking-[0.18em] text-ruby uppercase">{g.note}</p>
                </div>
                <ul role="list" className="grid sm:grid-cols-2 sm:gap-x-10">
                  {g.items.map((it, i) => {
                    const Icon = icons[it.icon]
                    return (
                      <li key={it.title} data-reveal="" data-delay={(i % 2) * 0.07} className="feat-row flex items-start gap-4 py-5">
                        <Badge icon={Icon} bg="#EFE8D6" fg="var(--color-ruby)" size={19} className="!size-11 shrink-0" />
                        <div>
                          <h4 className="font-display text-[1.2rem] leading-tight">{it.title}</h4>
                          <p className="mt-1 text-[0.9rem] leading-relaxed text-[color:var(--muted)]">{it.text}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-2 md:gap-5">
          <ArrivalCard c={arrival.parking} Icon={Car} />
          <ArrivalCard c={arrival.photo} Icon={Camera} chips={arrival.photo.spots} />
        </div>
      </div>
    </section>
  )
}
