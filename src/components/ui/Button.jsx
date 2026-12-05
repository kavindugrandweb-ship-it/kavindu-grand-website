'use client'

import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import Link from '../../components/ui/AppLink'
import { scrollToHash } from '../../utils/scroll'
import useMagnetic from '../../hooks/useMagnetic'

const variants = {
  gold: 'btn btn-gold',
  ruby: 'btn btn-ruby',
  'outline-light': 'btn btn-outline-light',
  'outline-dark': 'btn btn-outline-dark',
  dark: 'btn btn-dark',
}

// Router paths ("/hall") use <Link>, in-page hashes use the smooth-scroll engine,
// everything else (https:, tel:, mailto:) is a plain anchor.
export default function Button({ href = '#', variant = 'gold', arrow = true, children, className = '', external = false, ...rest }) {
  const ref = useRef(null)
  useMagnetic(ref, variant === 'ruby')
  const cls = `${variants[variant]} ${className}`
  const inner = (<><span>{children}</span>{arrow && <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />}</>)
  if (href.startsWith('/')) return <Link ref={ref} href={href} className={cls} {...rest}>{inner}</Link>
  const onClick = (e) => {
    if (href.startsWith('#') && href.length > 1) { e.preventDefault(); scrollToHash(href) }
  }
  return (
    <a ref={ref} href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {inner}
    </a>
  )
}
