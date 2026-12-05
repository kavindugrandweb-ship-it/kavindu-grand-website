'use client'

import { SiFacebook, SiInstagram } from 'react-icons/si'
import { site } from '../../data/siteContent'

const items = [
  { key: 'facebook', label: 'Facebook', Icon: SiFacebook, fg: '#1877F2' },
  { key: 'instagram', label: 'Instagram', Icon: SiInstagram, fg: '#E4405F' },
]

// Octagon social badges. A badge stays inactive (no link) until its URL is set in siteContent.js.
export default function Social({ bg = 'var(--color-midnight)', className = '' }) {
  return (
    <ul role="list" className={`flex items-center gap-3 ${className}`}>
      {items.map(({ key, label, Icon, fg }) => {
        const url = site.social[key]
        return (
          <li key={key}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Kavindu Grand on ${label}`} className="badge-oct" style={{ '--badge-bg': bg, '--badge-fg': fg }}>
                <Icon size={22} aria-hidden="true" />
              </a>
            ) : (
              <span className="badge-oct opacity-75" style={{ '--badge-bg': bg, '--badge-fg': fg }} title="Link coming soon">
                <Icon size={22} aria-hidden="true" />
                <span className="sr-only">{label} link coming soon</span>
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
