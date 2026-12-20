// Used only at build time by scripts/prerender.mjs to draw each page as HTML.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { ContentProvider } from './ContentContext'
export function render(url, content) {
  return renderToString(<StaticRouter location={url}><ContentProvider initial={content}><App /></ContentProvider></StaticRouter>)
}
