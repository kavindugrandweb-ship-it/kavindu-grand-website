'use client'

import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { quotes, site, steps, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'
import Page from '../components/Page'
import InnerPageHero from '../components/InnerPageHero'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Img from '../components/ui/Img'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import GoogleReviews from '../components/GoogleReviews'
import FAQAccordion from '../components/FAQAccordion'
import { Medallion, OrnamentDivider } from '../components/ui/Ornament'

const c = site.contact
const lnk = 'link-line inline-block py-1 font-medium text-ivory hover:text-champagne'

// Contact channel: a gold-keyline panel on deep wine. Sits cleanly below the hero with the ways to reach us.
function Channel({ icon, title, delay = 0, children }) {
  return (
    <li data-reveal="" data-delay={delay} className="gold-frame chamfer">
      <div className="gold-frame__in relative isolate h-full overflow-hidden bg-garnet p-7">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgb(212_175_55/0.2),transparent_60%),radial-gradient(ellipse_at_0%_100%,rgb(142_13_20/0.5),transparent_65%)]" />
        <Badge icon={icon} bg="var(--color-garnet)" size={22} />
        <h3 className="mt-5 font-display text-[1.45rem] font-normal italic text-champagne">{title}</h3>
        <div className="mt-2 space-y-1 text-[0.98rem] leading-snug text-ivory/85">{children}</div>
      </div>
    </li>
  )
}

// Reads ?type= ?package= ?date= ?guests= (set by the booking bar and links across the site). Isolated in its own
// Suspense boundary so the rest of the page is still rendered into the static HTML.
function FormFromUrl() {
  const params = useSearchParams()
  return <ContactForm key={params.toString()} initialType={params.get('type') || ''} initialPackage={params.get('package') || ''} initialDate={params.get('date') || ''} initialGuests={params.get('guests') || ''} />
}

export default function Contact() {
  return (
    <Page path="/contact">
      <InnerPageHero eyebrow="Contact & enquiry" title="Let’s Plan Your *Day*" text="Call us, message us, or send an enquiry. We would love to hear about your celebration." img={34} pos="50% 50%" trail={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <section id="contact-info" aria-label="Ways to reach us" className="theme-dark relative z-10 bg-pearl px-6 pt-12 md:px-14 md:pt-16">
        <ul role="list" className="mx-auto grid max-w-[1400px] gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <Channel icon={Phone} title="Call us">
            <p><a className={lnk} href={tel(c.phone)}>{c.phone}</a></p>
            <p><a className={lnk} href={tel(c.phoneAlt)}>{c.phoneAlt}</a></p>
            <p className="flex items-center gap-2 pt-1 text-sm text-ivory/70"><Clock size={14} aria-hidden="true" />{c.hours}</p>
          </Channel>
          <Channel icon={SiWhatsapp} title="WhatsApp" delay={0.08}>
            <p>Message us any time for a quick reply.</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`${lnk} mt-1 !text-champagne`}>Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
          </Channel>
          <Channel icon={Mail} title="Email" delay={0.16}>
            <p><a className={`${lnk} break-all`} href={`mailto:${c.email}`}>{c.email}</a></p>
            <p className="text-sm text-ivory/70">Send details of your date and guest count.</p>
          </Channel>
          <Channel icon={MapPin} title="Visit us" delay={0.24}>
            <p>{site.hallName}</p>
            {c.addressLines.map((l) => <p key={l} className="text-ivory/75">{l}</p>)}
            <a href={c.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${lnk} mt-1 inline-flex items-center gap-2 !text-champagne`}><Navigation size={15} strokeWidth={1.75} aria-hidden="true" />Get directions<span className="sr-only"> (opens in a new tab)</span></a>
          </Channel>
        </ul>
      </section>

      <section id="enquiry" className="theme-light relative isolate overflow-hidden bg-pearl pb-24 pt-16 md:pb-36 md:pt-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgb(212_175_55/0.18),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgb(142_13_20/0.08),transparent_55%)]" />
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 md:px-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Reserve your date" title="Send Us an *Enquiry*" text="Tell us about your date and guests. Your enquiry is emailed straight to the venue team and we will reply to you." />
              <ol role="list" className="mt-9 grid gap-5">
                {steps.map((s, i) => (
                  <li key={s.title} data-reveal="" data-delay={i * 0.08} className="flex items-start gap-4">
                    <span aria-hidden="true" className="text-gold-grad font-display text-[2.6rem] font-normal leading-none">{i + 1}</span>
                    <div className="border-l border-gold/50 pl-4">
                      <h3 className="font-display text-[1.25rem] font-normal">{s.title}</h3>
                      <p className="mt-1 text-[0.92rem] leading-relaxed text-[color:var(--muted)]">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div data-img-reveal="" className="corners relative mt-10 hidden aspect-[4/3] overflow-hidden bg-ink lg:block">
                <div data-img-inner="" className="h-full"><Img id={7} alt="Venue entrance dressed with floral arrangements" sizes="40vw" pos="50% 60%" /></div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(42_4_9/0.75),transparent_55%)]" />
                <p className="absolute inset-x-0 bottom-0 p-6 font-display text-[1.5rem] italic leading-snug text-ivory">{quotes.story}</p>
              </div>
            </div>
          </div>
          <div data-reveal="" className="lg:col-span-7">
            <Suspense fallback={<ContactForm />}><FormFromUrl /></Suspense>
          </div>
        </div>
      </section>

      <GoogleReviews split />
      <FAQAccordion />

      <section id="location" className="theme-dark relative isolate overflow-hidden bg-charcoal py-24 text-ivory md:py-36">
        <Medallion className="absolute -left-28 top-10 -z-10 w-[26rem] text-gold/[0.07]" />
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Location" title="Find Us in *Weralugama*" text={c.addressLines.join(', ') + '.'} />
            <div data-reveal=""><Button href={c.directionsUrl} variant="ruby" external>Get Directions</Button></div>
          </div>
          <div data-reveal="" className="relative mt-12">
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 hidden size-full border border-gold/50 sm:block" />
            <iframe title="Kavindu Grand Banquet Hall location on Google Maps" src={c.mapEmbedUrl} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="relative block h-[22rem] w-full border-0 bg-ivory-deep [filter:sepia(.2)_saturate(1.05)] sm:h-[26rem] lg:h-[32rem]" />
            <div className="gold-frame chamfer relative mt-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:w-[22rem]">
              <div className="gold-frame__in bg-garnet/95 p-6 backdrop-blur-sm">
                <p className="font-display text-[1.4rem] italic text-champagne">{site.hallName}</p>
                <p className="mt-2 text-[0.92rem] leading-snug text-ivory/85">{c.addressLines.join(', ')}</p>
                <p className="mt-3 flex items-center gap-2 text-[0.88rem] text-ivory/75"><Clock size={14} className="text-gold" aria-hidden="true" />{c.hours}</p>
              </div>
            </div>
          </div>
          <OrnamentDivider className="mx-auto mt-16 w-56 text-gold" />
        </div>
      </section>
    </Page>
  )
}
