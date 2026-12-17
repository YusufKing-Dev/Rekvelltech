import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
export const SITE = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
const meta = (attr, name, content) => {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el) }
  el.setAttribute('content', content)
}
const link = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) { el = document.createElement('link'); el.rel = rel; document.head.appendChild(el) }
  el.href = href
}
export default function usePage(title, desc, { noindex = false } = {}) {
  const { pathname } = useLocation()
  useEffect(() => {
    const full = title ? `${title} | Rekvell Technologies` : 'Rekvell Technologies | Your Technology Partner for Business Growth'
    const base = SITE || window.location.origin, url = base + pathname
    document.title = full
    if (desc) { meta('name', 'description', desc); meta('property', 'og:description', desc); meta('name', 'twitter:description', desc) }
    meta('property', 'og:title', full); meta('name', 'twitter:title', full)
    meta('property', 'og:url', url); meta('property', 'og:image', base + '/og-image.png'); meta('name', 'twitter:image', base + '/og-image.png')
    meta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    link('canonical', url)
  }, [title, desc, noindex, pathname])
}
