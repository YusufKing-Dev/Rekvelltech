// Writes public/sitemap.xml and public/robots.txt using VITE_SITE_URL. Runs automatically before `npm run build`.
import fs from 'fs'
import { slugOf, postSlug } from '../src/content.js'
import { site, loadContent } from './content-source.mjs'
if (!site) console.warn('VITE_SITE_URL is not set. Using https://YOUR-DOMAIN. Set it in .env and on your host before launch.')
const base = site || 'https://YOUR-DOMAIN'
const { projects, posts, live } = await loadContent()
const day = new Date().toISOString().slice(0, 10)
const pages = [['/', 1.0], ['/services', 0.9], ['/products', 0.9], ['/solutions', 0.8], ['/work', 0.8], ['/blog', 0.8], ['/about', 0.7], ['/contact', 0.9], ['/faq', 0.6], ['/privacy', 0.3], ['/terms', 0.3],
  ...projects.filter((p) => p.show).map((p) => ['/work/' + slugOf(p), 0.6]),
  ...posts.filter((p) => p.show && p.title).map((p) => ['/blog/' + postSlug(p), 0.7, p.date])]
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, pr, d]) => `  <url><loc>${base}${p}</loc><lastmod>${d || day}</lastmod><changefreq>monthly</changefreq><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${base}/sitemap.xml\n`)
console.log(`SEO files written for ${base} (${pages.length} pages, ${live ? 'live content' : 'built-in content'})`)