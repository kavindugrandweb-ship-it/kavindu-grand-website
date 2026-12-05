'use client'

import { Mail, Phone } from 'lucide-react'
import { SiFacebook, SiInstagram, SiWhatsapp } from 'react-icons/si'
import { site, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'

const c = site.contact
const a = 'link-line inline-flex items-center gap-2 py-2 hover:text-gold'
const socialItems = [
  { key: 'facebook', label: 'Facebook', Icon: SiFacebook },
  { key: 'instagram', label: 'Instagram', Icon: SiInstagram },
]

// Slim contact strip above the main navigation (desktop). Collapses once the page is scrolled.
export default function TopContactBar({ collapsed }) {
  return (
    <div className={`hidden overflow-hidden border-b border-gold/25 bg-midnight text-[0.78rem] text-ivory/85 transition-[max-height,opacity] duration-500 ease-lux lg:block ${collapsed ? 'max-h-0 opacity-0' : 'max-h-11 opacity-100'}`} {...(collapsed ? { inert: true } : {})}>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-10">
        <ul role="list" className="flex items-center gap-4 py-2">
          {socialItems.map(({ key, label, Icon }) => {
            const url = site.social[key]
            return (
              <li key={key}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Kavindu Grand on ${label}`} className="inline-flex items-center text-ivory/85 transition-colors hover:text-gold">
                    <Icon size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <span title={`${label} coming soon`} className="inline-flex cursor-default items-center text-ivory/40">
                    <Icon size={15} aria-hidden="true" />
                    <span className="sr-only">{label} coming soon</span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
        <ul role="list" className="flex items-center gap-7">
          <li><a href={tel(c.phone)} className={a}><Phone size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />{c.phone}</a></li>
          <li><a href={`mailto:${c.email}`} className={a}><Mail size={14} strokeWidth={1.5} className="text-gold" aria-hidden="true" />{c.email}</a></li>
          <li><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${c.phone}`} className={a}><SiWhatsapp size={14} className="text-gold" aria-hidden="true" />{c.phone}</a></li>
        </ul>
      </div>
    </div>
  )
}
