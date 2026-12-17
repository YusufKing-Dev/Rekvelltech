// Shared by the build scripts. Reads your published projects and articles from Supabase at build time,
// so new case studies and articles reach the sitemap and per-page tags on the next deploy.
// If Supabase is not reachable it falls back to the built-in defaults, so the build never fails.
import fs from 'fs'
import { defaults } from '../src/content.js'
export const env = {}
try { fs.readFileSync('.env', 'utf8').split(/\r?\n/).forEach((l) => { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '') }) } catch {}
const val = (k) => process.env[k] || env[k] || ''
export const site = val('VITE_SITE_URL').replace(/\/$/, '')
export async function loadContent() {
  const url = val('VITE_SUPABASE_URL').replace(/\/$/, ''), key = val('VITE_SUPABASE_ANON_KEY')
  let data = null
  if (url && key) {
    try {
      const headers = { apikey: key }
      if (!key.startsWith('sb_')) headers.Authorization = `Bearer ${key}`
      const r = await fetch(`${url}/rest/v1/site_content?id=eq.1&select=data`, { headers, signal: AbortSignal.timeout(8000) })
      if (r.ok) data = (await r.json())?.[0]?.data || null
      else console.warn(`content-source: Supabase answered ${r.status}, using built-in content`)
    } catch (e) { console.warn('content-source: could not reach Supabase, using built-in content') }
  }
  return { projects: data?.projects || defaults.projects, posts: data?.posts || defaults.posts, live: !!data }
}