/* Menu button: From Uiverse.io by Mohsinech - https://uiverse.io/Mohsinech/good-duck-38
   MIT License, Copyright (c) Mohsinech (MOHSSINE CHEDGANE) */
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { FaHouse, FaCircleInfo, FaGears, FaBoxOpen, FaBriefcase, FaNewspaper, FaEnvelope, FaChevronDown } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows, sid } from '../content'
import { SERVICE_PAGES } from '../services'
import { SERVICE_NAV_ICONS, PRODUCT_ICONS } from '../icons'
export default function Header() {
  const { c } = useContent()
  const [open, setOpen] = useState(false)
  const [grp, setGrp] = useState(null)
  const nav = useNavigate()
  const { pathname, hash } = useLocation()
  const last = useRef(0), timer = useRef()
  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [])
  // Single tap goes Home; double tap (or double click) opens the admin.
  const logo = () => {
    const now = Date.now()
    if (now - last.current < 650) { clearTimeout(timer.current); last.current = 0; nav('/admin') }
    else { last.current = now; timer.current = setTimeout(() => { last.current = 0; nav('/') }, 650) }
  }
  const G = ({ id, label, Icon, items, icons }) => (
    <div className="grp">
      <button className="gh" aria-expanded={grp === id} onClick={() => setGrp(grp === id ? null : id)}>
        <span><Icon aria-hidden="true" /> {label}</span><FaChevronDown className="chev" aria-hidden="true" />
      </button>
      <div className={`gb ${grp === id ? 'open' : ''}`}><div>
        {items.map(([t, to], i) => { const I = icons[i % icons.length]; return <Link key={to} to={to}><I aria-hidden="true" /> {t}</Link> })}
      </div></div>
    </div>
  )
  return (
    <header className="hdr">
      <div className="wrap bar">
        <button className="logo" onClick={logo} aria-label="Rekvell Technologies home"><img src="/logo-sm.png" alt="Rekvell Technologies" width="190" height="38" /></button>
        <nav className="dnav" aria-label="Primary">
          <NavLink to="/" end>Home</NavLink>
          <div className="dd">
            <NavLink to="/services">Services <FaChevronDown aria-hidden="true" /></NavLink>
            <div className="dd-menu">
              {SERVICE_PAGES.map((s) => <Link key={s.slug} to={`/services/${s.slug}`} onClick={(e) => e.currentTarget.blur()}>{s.nav}</Link>)}
            </div>
          </div>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link to="/contact" className="btn sm quote">Get a Quote</Link>
        <button className={`rk-toggle ${open ? 'open' : ''}`} aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <nav id="menu" className={`drawer ${open ? 'open' : ''}`} aria-label="Main" aria-hidden={!open}>
        <NavLink to="/" end><FaHouse aria-hidden="true" /> Home</NavLink>
        <NavLink to="/about"><FaCircleInfo aria-hidden="true" /> About Us</NavLink>
        {G({ id: 's', label: 'Our Services', Icon: FaGears, items: [['All Services', '/services'], ...SERVICE_PAGES.map((s) => [s.nav, `/services/${s.slug}`])], icons: SERVICE_NAV_ICONS })}
        {G({ id: 'p', label: 'Our Products', Icon: FaBoxOpen, items: rows(c.t.products_list).map(([t]) => [t, `/products#${sid(t)}`]), icons: PRODUCT_ICONS })}
        <NavLink to="/work"><FaBriefcase aria-hidden="true" /> Our Work</NavLink>
        <NavLink to="/blog"><FaNewspaper aria-hidden="true" /> Blog</NavLink>
        <NavLink to="/contact"><FaEnvelope aria-hidden="true" /> Contact</NavLink>
        <div className="dq"><Link to="/contact" className="btn">Get a Quote</Link></div>
      </nav>
    </header>
  )
}