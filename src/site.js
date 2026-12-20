// One place for the preferred domain and the business facts used by metadata and structured data.
// Only facts that are visible on the website belong here.
export const DEFAULT_SITE = 'https://www.rekvelltechnologies.com.ng'
let fromEnv = ''
try { fromEnv = import.meta.env.VITE_SITE_URL || '' } catch { /* running in Node, the build scripts pass the site in */ }
export const cleanSite = (v = '') => {
  const s = String(v).trim().replace(/\/+$/, '')
  return /^https:\/\//.test(s) && !/YOUR-DOMAIN/i.test(s) ? s : ''
}
// Always the preferred domain unless VITE_SITE_URL is set to another valid https address.
export const SITE = cleanSite(fromEnv) || DEFAULT_SITE
export const BRAND = 'Rekvell Technologies'
export const LOCALE = 'en_NG'
