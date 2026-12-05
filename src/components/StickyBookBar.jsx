'use client'

import { useLayoutEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CalendarCheck, Phone } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import Link from './ui/AppLink'
import { site, tel } from '../data/siteContent'
import { whatsappUrl } from '../utils/contact'

// Phone-only bottom bar: the three ways to book are always one thumb away once the visitor scrolls.
export default function StickyBookBar() {
  const [show, setShow] = useState(false)
  const pathname = usePathname()
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ start: () => window.innerHeight * 0.6, end: 'max', onToggle: (s) => setShow(s.isActive) })
    return () => st.kill()
  }, [pathname])
  if (pathname === '/contact') return null
  const cell = 'flex min-h-[3.4rem] flex-1 items-center justify-center gap-2 text-[0.74rem] font-semibold tracking-[0.12em] uppercase'
  return (
    <aside aria-label="Quick booking" inert={!show || undefined} className={`mbar theme-dark fixed inset-x-0 bottom-0 z-30 border-t border-gold/50 bg-garnet/95 text-ivory backdrop-blur-md transition-transform duration-500 ease-lux ${show ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="flex divide-x divide-gold/25">
        <a href={tel(site.contact.phone)} className={cell}><Phone size={18} strokeWidth={1.75} className="text-[#38BDF8]" aria-hidden="true" />Call</a>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={cell}><SiWhatsapp size={18} className="text-[#25D366]" aria-hidden="true" />WhatsApp</a>
        <Link href="/contact#enquiry" className={`${cell} bg-ruby`}><CalendarCheck size={16} strokeWidth={1.6} aria-hidden="true" />Check date</Link>
      </div>
    </aside>
  )
}
