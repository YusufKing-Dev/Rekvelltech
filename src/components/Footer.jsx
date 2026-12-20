import { Link } from 'react-router-dom'
import { FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { SERVICE_PAGES } from '../services'
import Socials from './Socials'
export default function Footer() {
  const { c } = useContent()
  return (
    <footer className="dk foot"><div className="wrap">
      <div className="grid f4">
        <div><img className="flogo" src="/logo-white-sm.png" alt="Rekvell Technologies" width="200" height="40" loading="lazy" decoding="async" /><p>{c.t.foot_p}</p><Socials /></div>
        <div><h2 className="h3">Quick links</h2><ul><li><Link to="/">Home</Link></li><li><Link to="/about">About</Link></li><li><Link to="/products">Our Products</Link></li><li><Link to="/solutions">Solutions</Link></li><li><Link to="/work">Our Work</Link></li><li><Link to="/blog">Blog</Link></li><li><Link to="/faq">FAQ</Link></li></ul></div>
        <div><h2 className="h3">Services</h2><ul><li><Link to="/services">All services</Link></li>{SERVICE_PAGES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.nav}</Link></li>)}</ul></div>
        <div><h2 className="h3">Contact</h2><ul><li><FaEnvelope aria-hidden="true" /> <a href={`mailto:${c.s.email}`}>{c.s.email}</a></li><li><FaLocationDot aria-hidden="true" /> Ilorin, Kwara State, Nigeria</li></ul></div>
      </div>
      <p className="cp">© {new Date().getFullYear()} Rekvell Technologies. All rights reserved. <Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link></p>
    </div></footer>
  )
}