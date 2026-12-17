// Runs after `vite build`. Writes a copy of dist/index.html for every public page with that page's own
// title, description, canonical link and social-preview tags. Search engines and link previews
// (WhatsApp, X, LinkedIn) read these without running JavaScript. The app itself is unchanged.
import fs from 'fs'
import path from 'path'
import { slugOf, postSlug } from '../src/content.js'
import { site, loadContent } from './content-source.mjs'
const { projects, posts } = await loadContent()
const dist = 'dist'
const src = path.join(dist, 'index.html')
if (!fs.existsSync(src)) { console.warn('prerender: dist/index.html not found, skipping'); process.exit(0) }
const tpl = fs.readFileSync(src, 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const pages = {
  '/': ['', 'Rekvell Technologies helps businesses grow through web development, SEO and digital advertising.'],
  '/about': ['About Us', 'Learn about Rekvell Technologies, our mission, vision, values and team.'],
  '/services': ['Services', 'Web development, SEO and paid advertising from Rekvell Technologies.'],
  '/products': ['Our Products', 'E-commerce, school management, POS, booking, CBT, membership and payment platforms from Rekvell Technologies.'],
  '/solutions': ['Solutions', 'Business-focused digital solutions from Rekvell Technologies.'],
  '/work': ['Our Work', 'Selected web projects developed before Rekvell Technologies was established.'],
  '/contact': ['Contact', 'Request a quote or talk to Rekvell Technologies about your project.'],
  '/faq': ['FAQ', 'Answers to common questions about Rekvell Technologies’ services and process.'],
  '/blog': ['Blog', 'Practical advice on websites, search visibility and digital advertising for businesses in Nigeria, from Rekvell Technologies.'],
  '/privacy': ['Privacy Policy', 'How Rekvell Technologies collects, uses and protects personal information.'],
  '/terms': ['Terms of Service', 'The terms that apply to using the Rekvell Technologies website and engaging our services.'],
}
for (const p of projects.filter((x) => x.show)) pages['/work/' + slugOf(p)] = [`${p.name} case study`, p.desc || `A project by Rekvell Technologies: ${p.name}.`]
for (const a of posts.filter((x) => x.show && x.title)) pages['/blog/' + postSlug(a)] = [a.title, a.summary || `An article by Rekvell Technologies: ${a.title}.`]
const base = site || ''
let n = 0
for (const [route, [t, d]] of Object.entries(pages)) {
  const title = t ? `${t} | Rekvell Technologies` : 'Rekvell Technologies | Your Technology Partner for Business Growth'
  const url = base + route
  let h = tpl
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(d)}"/>`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}"/>`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(d)}"/>`)
  const extra = `<link rel="canonical" href="${esc(url)}"/><meta property="og:url" content="${esc(url)}"/><meta name="twitter:title" content="${esc(title)}"/><meta name="twitter:description" content="${esc(d)}"/><meta name="twitter:image" content="${esc(base)}/og-image.png"/>`
  if (base) h = h.replace('</head>', extra + '</head>') // absolute links need VITE_SITE_URL; the app sets them at runtime too
  const out = route === '/' ? src : path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, h); n++
}
console.log(`prerender: wrote ${n} pages with their own meta tags`)