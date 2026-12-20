// Single source of truth for every page's metadata, breadcrumbs, structured data and sitemap entry.
// The browser (components/Seo.jsx) and the build scripts (generate-seo.mjs, prerender.mjs) both use it,
// so the HTML that crawlers receive and what visitors' browsers set can never drift apart.
import { rows, slugOf, postSlug, isSubstantial } from './content.js'
import { SERVICE_PAGES, serviceBySlug } from './services.js'

const BRAND = 'Rekvell Technologies'
const HOME_TITLE = 'Rekvell Technologies | Website Design, SEO & Digital Marketing in Nigeria'
const HOME_DESC = 'Rekvell Technologies builds professional business websites, online stores and web applications. We also provide SEO and digital advertising services in Nigeria.'

const STATIC = {
  '/services': ['Web Design, SEO & Ads Services in Nigeria', 'Rekvell Technologies services in Nigeria: business websites, e-commerce, landing pages, portfolios, SEO, paid advertising and custom web applications.', 'Services'],
  '/products': ['School Management, E-commerce & POS Systems', 'E-commerce, school management, POS, booking, CBT, membership and payment platforms built by Rekvell Technologies for businesses and organisations in Nigeria.', 'Products'],
  '/solutions': ['Digital Solutions for Nigerian Businesses', 'Business websites, online stores, custom web apps, local search visibility and advertising: practical digital solutions from Rekvell Technologies in Ilorin.', 'Solutions'],
  '/work': ['Our Work: Websites and Web Projects', 'Selected website and web application projects, developed before Rekvell Technologies was established. Explore each project and the tools behind it.', 'Our Work'],
  '/about': ['About Rekvell Technologies | Web Design Company in Ilorin', 'Rekvell Technologies is a website design and digital solutions company in Ilorin, Kwara State, Nigeria. Learn about our mission, values and team.', 'About'],
  '/contact': ['Contact Rekvell Technologies | Website Designers in Ilorin', 'Request a quote or talk to Rekvell Technologies about your website, online store, SEO or advertising project. Based in Ilorin, Kwara State, Nigeria.', 'Contact'],
  '/faq': ['FAQ: Website Design, SEO & Advertising', 'Answers to common questions about website development, e-commerce, SEO, paid advertising, our process and how to request a quote from Rekvell Technologies.', 'FAQ'],
  '/blog': ['Website & SEO Blog for Nigerian Businesses', 'Practical advice on websites, search visibility and digital advertising for businesses in Nigeria, from Rekvell Technologies in Ilorin.', 'Blog'],
  '/privacy': ['Privacy Policy', 'How Rekvell Technologies collects, uses and protects personal information.', 'Privacy Policy'],
  '/terms': ['Terms of Service', 'The terms that apply to using the Rekvell Technologies website and engaging our services.', 'Terms of Service'],
}
const STATIC_TYPE = { '/about': 'AboutPage', '/contact': 'ContactPage', '/services': 'CollectionPage', '/work': 'CollectionPage', '/blog': 'CollectionPage', '/faq': 'FAQPage' }

export const normPath = (p = '/') => { const x = String(p).split('#')[0].split('?')[0].replace(/\/+$/, ''); return x || '/' }
// Adds the brand unless the title already has it, or the result would be too long to show in full.
const fit = (t) => (/rekvell/i.test(t) ? t : `${t} | ${BRAND}`.length <= 68 ? `${t} | ${BRAND}` : t)
const clip = (s = '', n = 158) => { const t = String(s).replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' }
const firstSentence = (s = '') => (String(s).replace(/\s+/g, ' ').match(/^.*?[.!?](\s|$)/) || [''])[0].trim()
const published = (c) => (c.posts || []).filter((p) => p.show && p.title)
const shown = (c) => (c.projects || []).filter((p) => p.show)
const isHttps = (u) => typeof u === 'string' && /^https:\/\//.test(u)

// The page a path belongs to, with what is needed to describe it.
function resolve(path, c) {
  const p = normPath(path)
  if (p === '/') return { kind: 'home' }
  if (STATIC[p]) return { kind: 'static', p }
  let m = p.match(/^\/services\/([^/]+)$/)
  if (m) { const s = serviceBySlug(m[1]); return s ? { kind: 'service', s } : { kind: 'missing' } }
  m = p.match(/^\/work\/([^/]+)$/)
  if (m) { const pr = shown(c).find((x) => slugOf(x) === m[1]); return pr ? { kind: 'project', pr } : { kind: 'missing' } }
  m = p.match(/^\/blog\/([^/]+)$/)
  if (m) { const po = published(c).find((x) => postSlug(x) === m[1]); return po ? { kind: 'post', po } : { kind: 'missing' } }
  if (p === '/admin') return { kind: 'private' }
  return { kind: 'missing' }
}

export function getSeo(path, c, site) {
  const p = normPath(path), r = resolve(p, c), url = site + (p === '/' ? '/' : p)
  const base = { url, image: site + '/og-image.png', imageAlt: 'Rekvell Technologies: website design, SEO and digital marketing in Nigeria', ogType: 'website', robots: 'index, follow', canonical: url }
  switch (r.kind) {
    case 'home': return { ...base, title: HOME_TITLE, description: HOME_DESC }
    case 'static': { const [t, d] = STATIC[r.p]; return { ...base, title: fit(t), description: d } }
    case 'service': return { ...base, title: r.s.title, description: r.s.description }
    case 'project': {
      const pr = r.pr, thin = !isSubstantial(pr), extra = pr.solution ? ' ' + firstSentence(pr.solution) : ''
      return { ...base, title: fit(`${pr.name} Case Study: ${pr.cat || 'Web'} Project`), description: clip(`Case study of ${pr.name}${pr.cat ? ', a ' + pr.cat + ' project' : ''}. ${pr.desc || ''}${extra}`),
        robots: thin ? 'noindex, follow' : 'index, follow', image: isHttps(pr.img) ? pr.img : base.image, imageAlt: isHttps(pr.img) ? `${pr.name} website` : base.imageAlt }
    }
    case 'post': {
      const po = r.po, body = String(po.body || '').split('\n').find((l) => l.trim() && !l.startsWith('#') && !l.startsWith('- ')) || ''
      return { ...base, title: fit(po.title), description: clip(po.summary || body || `An article by ${BRAND}: ${po.title}.`), ogType: 'article',
        image: isHttps(po.img) ? po.img : base.image, imageAlt: po.imgAlt || po.title, published: po.date, modified: po.updated || po.date }
    }
    case 'private': return { ...base, title: `Admin | ${BRAND}`, description: '', robots: 'noindex, nofollow', canonical: '' }
    default: return { ...base, title: `Page not found | ${BRAND}`, description: '', robots: 'noindex, follow', canonical: '' }
  }
}

// Breadcrumb trail for a path: [{ name, to }]. The last item is the current page. Empty on the home page and non-public pages.
export function getCrumbs(path, c) {
  const p = normPath(path), r = resolve(p, c), home = { name: 'Home', to: '/' }
  if (r.kind === 'static') return [home, { name: STATIC[r.p][2], to: r.p }]
  if (r.kind === 'service') return [home, { name: 'Services', to: '/services' }, { name: r.s.name, to: p }]
  if (r.kind === 'project') return [home, { name: 'Our Work', to: '/work' }, { name: r.pr.name, to: p }]
  if (r.kind === 'post') return [home, { name: 'Blog', to: '/blog' }, { name: r.po.title, to: p }]
  return []
}

// Public pages worth listing in sitemap.xml, with a lastmod only where a real date exists.
export function getRoutes(c) {
  const out = [{ path: '/' }, ...Object.keys(STATIC).map((path) => ({ path })).filter((x) => !['/privacy', '/terms'].includes(x.path)),
    ...SERVICE_PAGES.map((s) => ({ path: '/services/' + s.slug })),
    ...shown(c).filter(isSubstantial).map((x) => ({ path: '/work/' + slugOf(x) })),
    ...published(c).map((x) => ({ path: '/blog/' + postSlug(x), lastmod: x.updated || x.date })), { path: '/privacy' }, { path: '/terms' }]
  return out
}
// Every page that gets its own prerendered HTML file (indexable or not, except private and missing pages).
export const getPrerenderPaths = (c) => ['/', ...Object.keys(STATIC), ...SERVICE_PAGES.map((s) => '/services/' + s.slug), ...shown(c).map((x) => '/work/' + slugOf(x)), ...published(c).map((x) => '/blog/' + postSlug(x))]

export function getGraph(path, c, site) {
  const seo = getSeo(path, c, site)
  if (/^noindex/.test(seo.robots)) return []
  const p = normPath(path), r = resolve(p, c), orgId = site + '/#organization', siteId = site + '/#website', pageUrl = seo.url
  const founder = (c.team || []).find((m) => m.show && /founder/i.test(m.role || ''))
  const sameAs = [c.s.tt, c.s.x, c.s.tg, c.s.li].filter(Boolean)
  const org = {
    '@type': 'ProfessionalService', '@id': orgId, name: BRAND, url: site + '/', description: c.t.foot_p,
    logo: { '@type': 'ImageObject', url: site + '/logo.png', width: 600, height: 120 }, image: site + '/og-image.png', email: c.s.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Ilorin', addressRegion: 'Kwara State', addressCountry: 'NG' },
    areaServed: [{ '@type': 'Country', name: 'Nigeria' }],
    ...(sameAs.length ? { sameAs } : {}),
    ...(founder ? { founder: { '@type': 'Person', name: founder.name, jobTitle: founder.role } } : {}),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Website and digital services', itemListElement: SERVICE_PAGES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: site + '/services/' + s.slug } })) },
  }
  const web = { '@type': 'WebSite', '@id': siteId, url: site + '/', name: BRAND, inLanguage: 'en-NG', publisher: { '@id': orgId } }
  const crumbs = getCrumbs(p, c)
  const type = r.kind === 'post' ? 'WebPage' : STATIC_TYPE[p] || 'WebPage'
  const page = { '@type': type, '@id': pageUrl + '#webpage', url: pageUrl, name: seo.title, description: seo.description || undefined, isPartOf: { '@id': siteId }, inLanguage: 'en-NG', ...(crumbs.length ? { breadcrumb: { '@id': pageUrl + '#breadcrumb' } } : {}), ...(p === '/' || p === '/about' ? { about: { '@id': orgId } } : {}) }
  if (type === 'FAQPage') page.mainEntity = rows(c.t.faq_list).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  const graph = [org, web, page]
  if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', '@id': pageUrl + '#breadcrumb', itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: site + (x.to === '/' ? '/' : x.to) })) })
  if (r.kind === 'service') {
    graph.push({ '@type': 'Service', '@id': pageUrl + '#service', name: r.s.name, serviceType: r.s.name, description: r.s.description, url: pageUrl, provider: { '@id': orgId }, areaServed: { '@type': 'Country', name: 'Nigeria' }, mainEntityOfPage: { '@id': pageUrl + '#webpage' } })
    graph.push({ '@type': 'FAQPage', '@id': pageUrl + '#faq', mainEntity: r.s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  }
  if (r.kind === 'post') {
    const po = r.po
    graph.push({ '@type': 'BlogPosting', '@id': pageUrl + '#article', headline: po.title.slice(0, 110), description: seo.description, datePublished: po.date, dateModified: po.updated || po.date, image: seo.image,
      mainEntityOfPage: { '@id': pageUrl + '#webpage' }, author: { '@id': orgId }, publisher: { '@id': orgId }, inLanguage: 'en-NG' })
  }
  return [{ '@context': 'https://schema.org', '@graph': JSON.parse(JSON.stringify(graph)) }]
}

// Builds the <head> block for a page as HTML text (used by the prerender step).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
export function headHtml(path, c, site) {
  const s = getSeo(path, c, site), t = esc(s.title), d = esc(s.description)
  const tags = [`<title>${t}</title>`]
  if (d) tags.push(`<meta name="description" content="${d}"/>`)
  tags.push(`<meta name="robots" content="${s.robots}${s.robots.startsWith('index') ? ', max-image-preview:large' : ''}"/>`)
  if (s.canonical) tags.push(`<link rel="canonical" href="${esc(s.canonical)}"/>`)
  tags.push(`<meta property="og:type" content="${s.ogType}"/>`, `<meta property="og:site_name" content="${BRAND}"/>`, `<meta property="og:locale" content="en_NG"/>`, `<meta property="og:title" content="${t}"/>`)
  if (d) tags.push(`<meta property="og:description" content="${d}"/>`)
  tags.push(`<meta property="og:url" content="${esc(s.url)}"/>`, `<meta property="og:image" content="${esc(s.image)}"/>`, `<meta property="og:image:alt" content="${esc(s.imageAlt)}"/>`)
  if (s.image.endsWith('/og-image.png')) tags.push('<meta property="og:image:width" content="1200"/>', '<meta property="og:image:height" content="630"/>')
  if (s.ogType === 'article') tags.push(`<meta property="article:published_time" content="${esc(s.published || '')}"/>`, `<meta property="article:modified_time" content="${esc(s.modified || '')}"/>`)
  tags.push('<meta name="twitter:card" content="summary_large_image"/>', `<meta name="twitter:title" content="${t}"/>`)
  if (d) tags.push(`<meta name="twitter:description" content="${d}"/>`)
  tags.push(`<meta name="twitter:image" content="${esc(s.image)}"/>`, `<meta name="twitter:image:alt" content="${esc(s.imageAlt)}"/>`)
  const g = getGraph(path, c, site)
  if (g.length) tags.push(`<script type="application/ld+json" id="ld-json">${JSON.stringify(g).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n')
}

// sitemap.xml text for a list of routes (used by the live /api/sitemap endpoint). Only valid dates are written as lastmod.
const xmlEsc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const okDate = (d) => (/^\d{4}-\d{2}-\d{2}/.test(String(d || '')) && !isNaN(new Date(d)) ? String(d).slice(0, 10) : '')
export function sitemapXml(routes, site) {
  const rows = routes.map((r) => {
    const lm = okDate(r.lastmod)
    return `  <url><loc>${xmlEsc(site + (r.path === '/' ? '/' : encodeURI(r.path)))}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`
}