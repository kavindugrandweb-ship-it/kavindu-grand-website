'use client'

import { useEffect, useRef, useState } from 'react'
import { AlertCircle, CalendarDays, CheckCircle2, Clock, Loader2, Lock, Send, Users } from 'lucide-react'
import { MAX_GUESTS, validateEnquiry } from '../shared/enquiryValidation'
import { eventTypes, site } from '../data/siteContent'
import { OrnamentDivider } from './ui/Ornament'

const empty = { name: '', email: '', phone: '', type: '', date: '', guests: '', message: '', package: '' }
const today = () => new Date().toISOString().slice(0, 10)
const fmtDate = (v) => (v ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(new Date(v + 'T00:00:00')) : 'Not decided yet')

const field = 'mt-2 block w-full min-h-[3.4rem] border border-ink/25 bg-pearl px-4 text-base text-ink transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-ink/50 hover:border-ink/50 focus:border-gold-muted focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold aria-[invalid=true]:border-ruby aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-ruby'
const label = 'block text-[0.88rem] font-semibold text-ink'
const hint = 'font-normal text-ink/65'

function Group({ title, children }) {
  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="flex w-full items-baseline justify-center border-b border-gold/40 pb-3 text-center">
        <span className="font-display text-[1.45rem] font-normal italic leading-none text-ruby md:text-[1.7rem]">{title}</span>
      </legend>
      <div className="mt-6">{children}</div>
    </fieldset>
  )
}

export default function ContactForm({ initialType = '', initialPackage = '', initialDate = '', initialGuests = '' }) {
  const [d, setD] = useState({ ...empty, type: eventTypes.includes(initialType) ? initialType : '', package: initialPackage, date: /^\d{4}-\d{2}-\d{2}$/.test(initialDate) ? initialDate : '', guests: /^\d{1,3}$/.test(initialGuests) ? initialGuests : '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('')
  const [hp, setHp] = useState('') // honeypot: real visitors never see or fill this
  const started = useRef(0)
  const alertRef = useRef(null)

  // Time since the form appeared: part of the spam check (bots submit instantly).
  useEffect(() => { started.current = Date.now() }, [])

  const set = (k) => (e) => {
    setD((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'loading') return
    const { ok, errors: er } = validateEnquiry(d)
    setErrors(er)
    if (!ok) {
      setStatus('idle')
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setStatus('loading'); setServerMsg('')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...d, website: hp, elapsed: Date.now() - started.current }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.ok) { setStatus('success'); return }
      if (json.errors) setErrors(json.errors)
      setServerMsg(json.message || 'Something went wrong while sending your enquiry.')
      setStatus('error')
      requestAnimationFrame(() => alertRef.current?.focus())
    } catch {
      setServerMsg('We could not reach the server. Please check your connection and try again.')
      setStatus('error')
      requestAnimationFrame(() => alertRef.current?.focus())
    }
  }

  const err = (k) => errors[k] && <p id={`${k}-err`} role="alert" className="mt-2 text-sm font-medium text-ruby">{errors[k]}</p>
  const inv = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  if (status === 'success') {
    return (
      <div className="gold-frame chamfer">
        <div role="status" className="gold-frame__in relative isolate overflow-hidden bg-pearl p-8 text-center sm:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgb(212_175_55/0.2),transparent_60%)]" />
          <span className="badge-oct mx-auto !size-20" style={{ '--badge-bg': '#F8F4EA', '--badge-fg': 'var(--color-ruby)' }}><CheckCircle2 size={34} strokeWidth={1.25} aria-hidden="true" /></span>
          <h3 className="mt-6 font-display text-[2.1rem] font-normal leading-tight sm:text-[2.6rem]">Thank you, {d.name.split(' ')[0]}</h3>
          <OrnamentDivider className="mx-auto mt-4 w-40 text-gold-muted" />
          <p className="mx-auto mt-5 max-w-md leading-relaxed text-ink/80">Your enquiry has been emailed to the {site.name} team. We will reply to {d.email} as soon as we can. For anything urgent, call {site.contact.phone}.</p>
          <dl className="mx-auto mt-7 grid max-w-md gap-3 border-y border-gold/50 py-5 text-left text-[0.98rem]">
            {[['Event', d.type], ['Date', fmtDate(d.date)], ['Guests', d.guests || 'Not sure yet']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6"><dt className="text-ink/70">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
            ))}
          </dl>
          <button type="button" onClick={() => { setD(empty); setStatus('idle'); started.current = Date.now() }} className="link-line mt-7 inline-flex min-h-11 items-center text-[0.8rem] font-semibold tracking-[0.12em] uppercase">Send another enquiry</button>
        </div>
      </div>
    )
  }

  return (
    <div className="gold-frame chamfer">
      <form onSubmit={onSubmit} noValidate className="gold-frame__in relative isolate overflow-hidden bg-white p-6 sm:p-9 md:p-12" aria-describedby="form-note">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-[radial-gradient(ellipse_at_50%_0%,rgb(212_175_55/0.16),transparent_70%)]" />
        <div className="space-y-10">
          <Group title="Your celebration">
            <fieldset className="min-w-0 border-0 p-0">
              <legend className={label}>What are you planning?</legend>
              <div role="radiogroup" className="mt-3 flex flex-wrap gap-2.5">
                {eventTypes.map((t, i) => (
                  <label key={t} className="relative cursor-pointer">
                    <input type="radio" name="type" value={t} checked={d.type === t} onChange={set('type')} className="peer sr-only" required={i === 0} {...(i === 0 ? inv('type') : {})} />
                    <span className="inline-flex min-h-11 items-center border border-ink/25 bg-pearl px-4 text-[0.92rem] text-ink transition-colors duration-300 hover:border-ruby peer-checked:border-ruby peer-checked:bg-ruby peer-checked:text-ivory peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-muted">{t}</span>
                  </label>
                ))}
              </div>
              {err('type')}
            </fieldset>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className={label}>Preferred date <span className={hint}>(optional)</span></label>
                <div className="relative">
                  <input id="date" name="date" type="date" min={today()} value={d.date} onChange={set('date')} className={`${field} pr-12`} {...inv('date')} />
                  <CalendarDays size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-ruby" />
                </div>
                {err('date')}
              </div>
              <div>
                <label htmlFor="guests" className={label}>Expected guests <span className={hint}>(up to {MAX_GUESTS})</span></label>
                <div className="relative">
                  <input id="guests" name="guests" type="number" inputMode="numeric" min="1" max={MAX_GUESTS} value={d.guests} onChange={set('guests')} className={`${field} pr-12`} placeholder="For example 250" {...inv('guests')} />
                  <Users size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 mt-1 -translate-y-1/2 text-ruby" />
                </div>
                {err('guests')}
              </div>
            </div>
          </Group>

          <Group title="Your details">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={label}>Your name</label>
                <input id="name" name="name" autoComplete="name" value={d.name} onChange={set('name')} className={field} required {...inv('name')} />
                {err('name')}
              </div>
              <div>
                <label htmlFor="phone" className={label}>Phone number</label>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={set('phone')} className={field} placeholder="077 123 4567" required {...inv('phone')} />
                {err('phone')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className={label}>Email address</label>
                <input id="email" name="email" type="email" inputMode="email" autoComplete="email" value={d.email} onChange={set('email')} className={field} required {...inv('email')} />
                {err('email')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className={label}>Anything we should know? <span className={hint}>(optional)</span></label>
                <textarea id="message" name="message" rows="4" maxLength={2000} value={d.message} onChange={set('message')} className={`${field} py-3`} placeholder="Ideas, themes, timings or questions about the hall" {...inv('message')} />
                {err('message')}
              </div>
              {/* Honeypot: hidden from people, tempting for bots. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
              </div>
            </div>
          </Group>
        </div>

        {d.package && <p className="mt-6 border-l-2 border-ruby pl-4 text-sm text-ink/80">Enquiring about: <strong>{d.package}</strong></p>}

        {status === 'error' && (
          <div ref={alertRef} tabIndex={-1} role="alert" className="mt-6 flex gap-3 border border-ruby bg-pearl p-4 text-sm text-ink">
            <AlertCircle size={20} className="mt-0.5 shrink-0 text-ruby" aria-hidden="true" />
            <p>{serverMsg} You can also call <a className="font-semibold underline" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a> or email <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
          </div>
        )}

        <div className="mt-9">
          <button type="submit" disabled={status === 'loading'} className="btn btn-ruby w-full !min-h-14 disabled:opacity-70">
            {status === 'loading' ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /><span>Sending…</span></> : <><span>Send Enquiry</span><Send size={16} strokeWidth={1.75} aria-hidden="true" /></>}
          </button>
          <ul id="form-note" role="list" className="mt-5 grid gap-2.5 text-[0.84rem] leading-snug text-ink/70 sm:grid-cols-2">
            <li className="flex items-start gap-2.5"><Lock size={15} strokeWidth={1.6} className="mt-0.5 shrink-0 text-ruby" aria-hidden="true" />Sent to the venue by email. We only use your details to reply.</li>
            <li className="flex items-start gap-2.5"><Clock size={15} strokeWidth={1.6} className="mt-0.5 shrink-0 text-ruby" aria-hidden="true" />No payment and no commitment. {site.contact.hours}.</li>
          </ul>
        </div>
      </form>
    </div>
  )
}
