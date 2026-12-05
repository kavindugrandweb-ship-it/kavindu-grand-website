'use client'

import { useLayoutEffect, useState } from 'react'
import { SiWhatsapp } from 'react-icons/si'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePathname } from 'next/navigation'
import { whatsappUrl } from '../utils/contact'

// Desktop floating WhatsApp button (phones use the sticky bottom bar instead). Appears once the page has been
// scrolled a little, so it never covers hero buttons. Official WhatsApp glyph inside an octagon with a gold keyline.
export default function WhatsAppButton() {
  const [show, setShow] = useState(false)
  const pathname = usePathname()
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ start: () => window.innerHeight * 0.7, end: 'max', onToggle: (s) => setShow(s.isActive) })
    return () => st.kill()
  }, [pathname])
  return (
    <aside aria-label="WhatsApp chat">
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Kavindu Grand on WhatsApp"
        tabIndex={show ? 0 : -1}
        className={`wa-fab group fixed bottom-6 right-6 z-30 hidden items-center lg:flex ${show ? 'wa-in' : 'wa-out'}`}
      >
        <span className="wa-label" aria-hidden="true">Chat with us</span>
        <span className="wa-keyline chamfer">
          <span className="wa-core chamfer">
            <SiWhatsapp size={30} className="text-[#25D366]" aria-hidden="true" />
          </span>
        </span>
      </a>
    </aside>
  )
}
