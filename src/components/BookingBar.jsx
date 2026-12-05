'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { CalendarDays, Sparkles, Users } from 'lucide-react'
import { eventTypes, site } from '../data/siteContent'
import { MAX_GUESTS } from '../shared/enquiryValidation'

const today = () => new Date().toISOString().slice(0, 10)

// Quick "check my date" form. It carries what the visitor typed into the full enquiry form
// (/contact?type=&date=&guests=#enquiry), so nobody has to type it twice.
export default function BookingBar({ className = '', compact = false }) {
  const router = useRouter()
  const id = useId()
  const [type, setType] = useState('Wedding')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const q = new URLSearchParams()
    if (type) q.set('type', type)
    if (date) q.set('date', date)
    if (guests) q.set('guests', guests)
    router.push(`/contact?${q.toString()}#enquiry`)
  }

  return (
    <form onSubmit={submit} aria-label="Check date availability" className={`booking-glass border border-gold/40 p-4 sm:p-5 ${className}`}>
      <div className={`grid grid-cols-1 gap-3 ${compact ? 'sm:grid-cols-2 sm:items-end' : 'sm:grid-cols-2 sm:items-end md:grid-cols-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.85fr)_auto]'}`}>
        <label className="bk-field" htmlFor={`${id}-t`}>
          <span className="inline-flex items-center gap-1.5"><Sparkles size={13} strokeWidth={1.7} aria-hidden="true" />Occasion</span>
          <select id={`${id}-t`} value={type} onChange={(e) => setType(e.target.value)} className="bk-input">
            {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label className="bk-field" htmlFor={`${id}-d`}>
          <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} strokeWidth={1.7} aria-hidden="true" />Preferred date</span>
          <input id={`${id}-d`} type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} className="bk-input" />
        </label>
        <label className="bk-field" htmlFor={`${id}-g`}>
          <span className="inline-flex items-center gap-1.5"><Users size={13} strokeWidth={1.7} aria-hidden="true" />Guests</span>
          <input id={`${id}-g`} type="number" inputMode="numeric" min="1" max={MAX_GUESTS} placeholder={`up to ${site.capacity}`} value={guests} onChange={(e) => setGuests(e.target.value)} className="bk-input" />
        </label>
        <button type="submit" className={`btn btn-ruby w-full ${compact ? 'sm:col-span-2' : 'md:col-span-3 lg:col-span-1 lg:w-auto'}`}>Check availability</button>
      </div>
      <p className="mt-3 text-[0.8rem] leading-snug text-ivory/70">No payment, no commitment. Your details carry over to a short enquiry form and the team replies with availability.</p>
    </form>
  )
}
