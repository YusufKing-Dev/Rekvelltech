// Writes public/sitemap.xml and public/robots.txt using VITE_SITE_URL. Runs automatically before `npm run build`.
import fs from 'fs'
import { defaults, slugOf } from '../src/content.js'
let env = {}
try { fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach((l) => { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '') }) } catch {}
const site = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').replace(/\/$/, '')
if (!site) console.warn('VITE_SITE_URL is not set. Using https://YOUR-DOMAIN. Set it in .env and on your host before launch.')
const base = site || 'https://YOUR-DOMAIN'
const pages = [['/', 1.0], ['/services', 0.9], ['/products', 0.9], ['/solutions', 0.8], ['/work', 0.8], ['/about', 0.7], ['/contact', 0.9], ['/faq', 0.6], ['/privacy', 0.3], ['/terms', 0.3], ...defaults.projects.filter((p) => p.show).map((p) => ['/work/' + slugOf(p), 0.6])]
const day = new Date().toISOString().slice(0, 10)
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, pr]) => `  <url><loc>${base}${p}</loc><lastmod>${day}</lastmod><changefreq>monthly</changefreq><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`SEO files written for ${base}`)
