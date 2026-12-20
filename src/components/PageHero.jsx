import { Link, useLocation } from 'react-router-dom'
import { useContent } from '../ContentContext'
import { getCrumbs } from '../seo'
// Dark page header with one H1. Shows a breadcrumb trail on inner pages; it matches the BreadcrumbList structured data.
export default function PageHero({ title, children }) {
  const { c } = useContent()
  const { pathname } = useLocation()
  const crumbs = getCrumbs(pathname, c)
  return (
    <section className="hero dk"><div className="wrap">
      {crumbs.length > 1 && <nav className="crumbs" aria-label="Breadcrumb"><ol>{crumbs.map((x, i) => (
        <li key={x.to}>{i < crumbs.length - 1 ? <Link to={x.to}>{x.name}</Link> : <span aria-current="page">{x.name}</span>}</li>))}</ol></nav>}
      <h1>{title}</h1>{children}
    </div></section>
  )
}
