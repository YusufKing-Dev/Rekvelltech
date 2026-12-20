import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useContent } from '../ContentContext'
import { getSeo, getGraph } from '../seo'
import { SITE } from '../site'
const meta = (attr, name, content) => {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!content) { if (el) el.remove(); return }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el) }
  el.setAttribute('content', content)
}
const link = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!href) { if (el) el.remove(); return }
  if (!el) { el = document.createElement('link'); el.rel = rel; document.head.appendChild(el) }
  el.href = href
}
// Keeps the title, description, canonical, robots, social tags and structured data in step with the current page.
// The prerendered HTML already carries the same values, so crawlers that do not run scripts see them too.
export default function Seo() {
  const { c } = useContent()
  const { pathname } = useLocation()
  useEffect(() => {
    const s = getSeo(pathname, c, SITE)
    document.title = s.title
    meta('name', 'description', s.description)
    meta('name', 'robots', s.robots + (s.robots.startsWith('index') ? ', max-image-preview:large' : ''))
    link('canonical', s.canonical)
    meta('property', 'og:type', s.ogType); meta('property', 'og:site_name', 'Rekvell Technologies'); meta('property', 'og:locale', 'en_NG')
    meta('property', 'og:title', s.title); meta('property', 'og:description', s.description); meta('property', 'og:url', s.url)
    meta('property', 'og:image', s.image); meta('property', 'og:image:alt', s.imageAlt)
    meta('property', 'og:image:width', s.image.endsWith('/og-image.png') ? '1200' : ''); meta('property', 'og:image:height', s.image.endsWith('/og-image.png') ? '630' : '')
    meta('property', 'article:published_time', s.published || ''); meta('property', 'article:modified_time', s.modified || '')
    meta('name', 'twitter:card', 'summary_large_image'); meta('name', 'twitter:title', s.title); meta('name', 'twitter:description', s.description)
    meta('name', 'twitter:image', s.image); meta('name', 'twitter:image:alt', s.imageAlt)
    const graph = getGraph(pathname, c, SITE)
    let el = document.getElementById('ld-json')
    if (!graph.length) { if (el) el.remove() } else {
      if (!el) { el = document.createElement('script'); el.id = 'ld-json'; el.type = 'application/ld+json'; document.head.appendChild(el) }
      el.textContent = JSON.stringify(graph)
    }
  }, [pathname, c])
  useEffect(() => {
    const gsc = import.meta.env.VITE_GSC_VERIFICATION, ga = import.meta.env.VITE_GA_ID
    if (gsc) { const m = document.createElement('meta'); m.name = 'google-site-verification'; m.content = gsc; document.head.appendChild(m) }
    if (ga) {
      const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`; document.head.appendChild(s)
      window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag('js', new Date()); window.gtag('config', ga)
    }
  }, [])
  return null
}
