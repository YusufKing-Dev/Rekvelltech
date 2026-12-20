// Runs after `vite build`. For every public page it writes an HTML file that already contains the page's
// content, its own title, description, canonical link, social tags and structured data, so search engines
// and link previews (WhatsApp, X, LinkedIn) read everything without running JavaScript.
// The same React app then takes over in the browser (hydration).
// It also writes app-shell.html (empty app, used for the admin and for articles published after the last deploy)
// and 404.html (so unknown addresses return a real 404 status).
// If drawing the pages fails for any reason it falls back to writing only the head tags, and the build still succeeds.
import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'
import { getPrerenderPaths, headHtml } from '../src/seo.js'
import { slimContent } from '../src/content.js'
import { site, loadContent } from './content-source.mjs'
const dist = 'dist'
const src = path.join(dist, 'index.html')
if (!fs.existsSync(src)) { console.warn('prerender: dist/index.html not found, skipping'); process.exit(0) }
const tpl = fs.readFileSync(src, 'utf8')
if (!tpl.includes('<!--seo:start-->') || !tpl.includes('<!--app-->')) { console.warn('prerender: template markers missing, skipping'); process.exit(0) }
const { content } = await loadContent()
const slim = slimContent(content)
let render = null
try { ({ render } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href)) } catch (e) { console.warn('prerender: page renderer not available, writing head tags only.', e.message) }
const seoBlock = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
const json = JSON.stringify(slim).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '')
const build = (route, { ssr, shell }) => {
  let html = ''
  if (render && !shell) { try { html = render(route, slim) } catch (e) { console.warn(`prerender: could not draw ${route}: ${e.message}`) } }
  let h = tpl.replace(seoBlock, () => headHtml(route, content, site))
  h = h.replace('<!--app-->', () => html)
  if (html && ssr) {
    h = h.replace('<div id="root">', '<div id="root" data-ssr="1">')
    h = h.replace('</body>', () => `<script>window.__RK__=${json}</script></body>`)
  }
  return h
}
const write = (file, html) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html) }
// Order matters: the shell is written from the untouched template before index.html is replaced.
// The shell is served for addresses that have no file (admin, newly published articles). Its head is neutral:
// no canonical, no page-specific tags, no noindex. The browser sets the right values for the address that loaded.
const neutral = headHtml('/', content, site).replace(/<link rel="canonical"[^>]*>\n?/, '').replace(/<meta property="og:url"[^>]*>\n?/, '').replace(/<script type="application\/ld\+json"[\s\S]*?<\/script>/, '')
write(path.join(dist, 'app-shell.html'), tpl.replace(seoBlock, () => neutral).replace('<!--app-->', ''))
write(path.join(dist, '404.html'), build('/page-not-found', { ssr: false }))
let n = 0
for (const route of getPrerenderPaths(content)) {
  write(route === '/' ? src : path.join(dist, route, 'index.html'), build(route, { ssr: true })); n++
}
console.log(`prerender: wrote ${n} pages${render ? ' with their content' : ' with head tags only'}, plus app-shell.html and 404.html`)
