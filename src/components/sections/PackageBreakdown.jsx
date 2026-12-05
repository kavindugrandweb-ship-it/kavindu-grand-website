'use client'

import { Check, Flower2, KeyRound, Music, UtensilsCrossed } from 'lucide-react'
import { fullPackage } from '../../data/siteContent'
import Badge from '../ui/Badge'
import { Medallion, OrnamentDivider } from '../ui/Ornament'
import SectionHeading from '../SectionHeading'

const icons = { Flower2, Music, KeyRound, UtensilsCrossed }

// Every inclusion from the venue's "Full Package" poster, set out in three groups.
// English leads; the Sinhala wording from the poster sits beneath so the owner's own words are never lost.
export default function PackageBreakdown() {
  const { groups, footnote } = fullPackage
  return (
    <section id="inclusions" className="theme-dark relative isolate overflow-hidden bg-garnet py-24 text-ivory md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(142_13_20/0.5),transparent_60%),radial-gradient(ellipse_at_100%_100%,rgb(212_175_55/0.12),transparent_50%)]" />
      <Medallion className="pointer-events-none absolute -left-32 top-24 -z-10 hidden w-[30rem] text-gold/[0.07] lg:block" />
      <div className="mx-auto max-w-[1400px] px-6 md:px-14">
        <div className="text-center">
          <SectionHeading align="center" eyebrow="The full package" title="Every Inclusion, Set Out *Plainly*" text="This is the whole Special Wedding Package, for weddings, homecomings and large events of 200+ guests, from the Poruwa to the photo location. All of it is included." />
          <OrnamentDivider className="mx-auto mt-8 w-56 text-gold" />
        </div>

        <ul role="list" className="mt-16 grid gap-5 lg:grid-cols-3">
          {groups.map((g, gi) => {
            const Icon = icons[g.icon]
            return (
              <li key={g.id} data-reveal="" data-delay={gi * 0.1} className={`gold-frame chamfer ${g.wide ? 'lg:col-span-3' : ''}`}>
                <div className="gold-frame__in relative h-full overflow-hidden bg-midnight/90 p-7 md:p-9">
                  <span aria-hidden="true" className="text-gold-grad pointer-events-none absolute -right-2 -top-5 font-display text-[7rem] font-normal leading-none opacity-25">{gi + 1}</span>
                  <div className="relative flex items-center gap-4">
                    <Badge icon={Icon} bg="var(--color-garnet)" size={20} className="!size-12" />
                    <div>
                      <h3 className="font-display text-[1.55rem] font-normal leading-tight">{g.title}</h3>
                      {g.si && <p lang="si" className="si text-[0.95rem] text-champagne">{g.si}</p>}
                    </div>
                  </div>
                  <ul role="list" className={`relative mt-7 grid gap-4 border-t border-gold/25 pt-6 ${g.wide ? 'sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10' : ''}`}>
                    {g.items.map((it) => (
                      <li key={it.en} className="flex items-start gap-3">
                        <span aria-hidden="true" className="clip-diamond mt-[0.28rem] grid size-4 shrink-0 place-items-center bg-gold text-ink"><Check size={10} strokeWidth={3} /></span>
                        <span>
                          <span className="block text-[0.98rem] leading-snug text-ivory">{it.en}</span>
                          {it.si && <span lang="si" className="si mt-0.5 block text-[0.82rem] text-ivory/55">{it.si}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>

        <p data-reveal="" className="mt-12 text-center">
          <span lang="si" className="si block text-[1rem] text-champagne">{footnote.si}</span>
          <span className="mt-1 block font-display text-[1.15rem] italic text-ivory/80">{footnote.en}</span>
        </p>
      </div>
    </section>
  )
}
