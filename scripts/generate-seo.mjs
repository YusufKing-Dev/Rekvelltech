// Writes public/robots.txt for the preferred domain. Runs automatically before `npm run build`.
// /sitemap.xml is no longer a file: api/sitemap.js builds it live from Supabase (see vercel.json).
import fs from 'fs'
import { site, loadContent } from './content-source.mjs'
const { content, live } = await loadContent()
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /app-shell.html\n\nSitemap: ${site}/sitemap.xml\n`)
console.log(`SEO files written for ${site} (${live ? 'live content' : 'built-in content'})`)