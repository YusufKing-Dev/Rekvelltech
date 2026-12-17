import { useEffect } from 'react'
import { useContent } from '../ContentContext'
import { rows } from '../content'
import { SITE } from '../usePage'
export default function Seo() {
  const { c } = useContent()
  useEffect(() => {
    const base = SITE || window.location.origin
    const sameAs = [c.s.tt, c.s.x, c.s.tg, c.s.li].filter(Boolean)
    const data = [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Rekvell Technologies', url: base },
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Rekvell Technologies', url: base, logo: base + '/logo.png', image: base + '/og-image.png',
        slogan: 'Your Technology Partner for Business Growth', description: c.t.foot_p, email: c.s.email,
        address: { '@type': 'PostalAddress', addressLocality: 'Ilorin', addressRegion: 'Kwara State', addressCountry: 'NG' }, sameAs,
        makesOffer: rows(c.t.services_list).map((r) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: r[0], description: r[1] } })) },
    ]
    let el = document.getElementById('ld-json')
    if (!el) { el = document.createElement('script'); el.id = 'ld-json'; el.type = 'application/ld+json'; document.head.appendChild(el) }
    el.textContent = JSON.stringify(data)
  }, [c])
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
