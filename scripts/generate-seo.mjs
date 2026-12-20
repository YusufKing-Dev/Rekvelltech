// Writes public/sitemap.xml and public/robots.txt for the preferred domain. Runs automatically before `npm run build`.
import fs from 'fs'
import { getRoutes } from '../src/seo.js'
import { site, loadContent } from './content-source.mjs'
const { content, live } = await loadContent()
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const routes = getRoutes(content)
// lastmod appears only where a real date exists (articles). Search engines ignore dates that are always "today".
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${esc(site + (r.path === '/' ? '/' : r.path))}</loc>${r.lastmod ? `<lastmod>${esc(r.lastmod)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync('public/sitemap.xml', xml)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /app-shell.html\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`SEO files written for ${site} (${routes.length} pages, ${live ? 'live content' : 'built-in content'})`)
