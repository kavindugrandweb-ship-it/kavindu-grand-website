let lenisInstance = null
export const setLenis = (l) => { lenisInstance = l }
export const getLenis = () => lenisInstance

export function scrollToTop(immediate = false) {
  if (lenisInstance) lenisInstance.scrollTo(0, { immediate, duration: 1.4 })
  else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' })
}

// In-page anchors (for example #enquiry or #faq) use the smooth-scroll engine.
export function scrollToHash(hash, offset = -96) {
  const el = document.querySelector(hash)
  if (!el) return false
  if (lenisInstance) lenisInstance.scrollTo(el, { offset, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}
