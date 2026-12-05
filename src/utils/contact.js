import { site } from '../data/siteContent'

export function whatsappUrl(text = site.whatsappMessage) {
  const n = site.contact.whatsapp
  const q = `text=${encodeURIComponent(text)}`
  return n ? `https://wa.me/${n}?${q}` : `https://wa.me/?${q}`
}
