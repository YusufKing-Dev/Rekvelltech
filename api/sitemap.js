// Live /sitemap.xml. Reads the published articles (and case studies) straight from Supabase on every request,
// so publishing, editing, unpublishing or deleting in the admin shows up here without a new deployment.
// Uses the same public (anon) key the website already uses, never the service-role key.
import { defaults, mergeContent } from '../src/content.js'
import { getRoutes, sitemapXml } from '../src/seo.js'
import { DEFAULT_SITE, cleanSite } from '../src/site.js'

const site = () => cleanSite(process.env.VITE_SITE_URL) || DEFAULT_SITE

export default async function handler(req, res) {
  const url = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '').replace(/\/$/, '')
  const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || ''
  let data = null
  try {
    if (!url || !key) throw new Error('Supabase variables are missing')
    const headers = { apikey: key }
    if (!key.startsWith('sb_')) headers.Authorization = `Bearer ${key}`
    const r = await fetch(`${url}/rest/v1/site_content?id=eq.1&select=data`, { headers, signal: AbortSignal.timeout(8000) })
    if (!r.ok) throw new Error('Supabase answered ' + r.status)
    data = (await r.json())?.[0]?.data || null // no saved row yet means the built-in content is what the site shows
  } catch (e) {
    // Never publish a sitemap that silently drops articles: tell crawlers to try again shortly.
    console.error('sitemap:', e.message)
    res.setHeader('Retry-After', '300')
    res.setHeader('Cache-Control', 'no-store')
    return res.status(503).send('Sitemap temporarily unavailable')
  }
  const xml = sitemapXml(getRoutes(data ? mergeContent(data) : defaults), site())
  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  // Edge cache for one minute so a new article appears within about a minute of publishing.
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=120')
  res.status(200).send(xml)
}