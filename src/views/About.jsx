'use client'

import { Eye, Gem, HeartHandshake, Landmark, PartyPopper, Target } from 'lucide-react'
import { mission, quotes, reasons, site, vision } from '../data/siteContent'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import Img from '../components/ui/Img'
import Badge from '../components/ui/Badge'
import ScrubText from '../components/ui/ScrubText'
import SectionHeading from '../components/SectionHeading'
import Quote from '../components/Quote'
import { Medallion } from '../components/ui/Ornament'
import CallToAction from '../components/CallToAction'

const icons = { Landmark, Gem, PartyPopper, HeartHandshake }
const vm = [
  { Icon: Eye, title: 'Our Vision', text: vision },
  { Icon: Target, title: 'Our Mission', text: mission },
]

export default function About() {
  return (
    <Page path="/about">
      <InnerPageHero eyebrow="About us" title="About Kavindu *Grand*" text="A banquet hall in Weralugama, Kuliyapitiya, made for the days families remember." img={30} pos="50% 40%" trail={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <section className="theme-light bg-ivory py-24 md:py-36">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:px-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our venue" title="A Grand Setting for Days You Will *Remember*" />
            <ScrubText className="mt-7 max-w-[34rem] text-[1.05rem] leading-[1.85] text-ink md:text-[1.12rem]" text="Kavindu Grand Banquet Hall is a venue for weddings and celebrations in Kuliyapitiya. White columns greet you at the entrance, and inside, chandeliers, warm gold walls and dressed stages set the scene for your family’s day." />
            <p data-reveal="" className="mt-6 max-w-[34rem] text-base leading-[1.85] text-[color:var(--muted)]">
              The venue has one main banquet hall, which welcomes up to {site.capacity} guests. Whether it is a wedding, a homecoming or a birthday, your family and friends celebrate together in a single, grand space.
            </p>
          </div>
          <div className="relative lg:col-span-6">
            <div className="relative ml-auto w-[86%]">
              <span aria-hidden="true" className="absolute -left-3 -top-3 hidden h-full w-full border border-ruby/60 sm:block" />
              <div data-img-reveal="" className="relative aspect-[4/5] overflow-hidden"><div data-img-inner="" className="h-full"><Img id={2} alt="White columned entrance of Kavindu Grand with its rooftop sign" sizes="(min-width:1024px) 40vw, 90vw" pos="46% 40%" /></div></div>
            </div>
            <div data-img-reveal="" className="absolute -bottom-10 left-0 aspect-[4/3] w-[52%] overflow-hidden border-[6px] border-ivory shadow-[0_20px_50px_-20px_rgb(11_11_13/0.4)]">
              <div data-img-inner="" className="h-full"><Img id={25} alt="Garden fountain with sculpted dolphins" sizes="30vw" pos="40% 50%" /></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Vision and mission" className="theme-dark relative isolate overflow-hidden bg-garnet py-24 text-ivory md:py-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(142_13_20/0.5),transparent_60%),radial-gradient(ellipse_at_100%_100%,rgb(212_175_55/0.14),transparent_50%)]" />
        <Medallion className="absolute -right-24 -top-24 -z-10 w-[28rem] text-gold/[0.08]" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <SectionHeading align="center" eyebrow="What guides us" title="Our Vision and *Mission*" />
          <ul role="list" className="mt-14 grid gap-5 lg:grid-cols-2 lg:gap-8">
            {vm.map(({ Icon, title, text }, i) => (
              <li key={title} data-reveal="" data-delay={i * 0.1} className="gold-frame chamfer">
                <div className="gold-frame__in relative isolate h-full overflow-hidden bg-midnight/95 p-8 md:p-12">
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.16),transparent_55%)]" />
                  <Badge icon={Icon} bg="var(--color-midnight)" size={24} className="!size-16" />
                  <h3 className="mt-7 font-display text-[2rem] font-normal leading-tight md:text-[2.5rem]">{title}</h3>
                  <span aria-hidden="true" className="hairline mt-4 block w-24" />
                  <p className="mt-6 text-[1.02rem] leading-[1.85] text-ivory/85 md:text-[1.08rem]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-light bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14"><Quote text={quotes.setting} cite="Kavindu Grand" /></div>
      </section>

      <section className="theme-light bg-ivory-deep py-24 md:py-36">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 md:px-14 lg:grid-cols-12 lg:gap-16">
          <div data-img-reveal="" className="relative aspect-[4/3] overflow-hidden bg-ink lg:col-span-6 lg:aspect-[5/6]">
            <div data-img-inner="" className="h-full"><Img id={48} alt="Chandeliers and warm gold walls inside the main hall" sizes="(min-width:1024px) 48vw, 100vw" pos="30% 50%" /></div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Why Kavindu Grand" title="Why Families Choose Kavindu *Grand*" />
            <ul role="list" className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <li key={r.title} data-reveal="" data-delay={i * 0.08}>
                  <Badge icon={icons[r.icon]} bg="#EFE8D6" fg="var(--color-ruby)" />
                  <h3 className="mt-5 font-display text-[1.45rem] leading-tight">{r.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-[color:var(--muted)]">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="theme-dark relative isolate flex min-h-[72svh] items-end overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 -z-20" aria-hidden="true"><div data-parallax="40" className="h-full lg:h-[116%]"><Img id={22} alt="" sizes="100vw" pos="50% 50%" /></div></div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(11_11_13/0.92),rgb(11_11_13/0.2)_65%)]" />
        <div className="mx-auto w-full max-w-[1400px] px-6 pb-14 pt-32 md:px-14 md:pb-20">
          <Quote text={quotes.together} align="left" cite="Traditional dancers entering the banquet hall" />
        </div>
      </section>

      <CallToAction title="Let Us Be Part of Your *Story*" text="Share your date and your plans. We would love to help you imagine your celebration at Kavindu Grand." />
    </Page>
  )
}
