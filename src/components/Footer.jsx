import { Link } from 'react-router-dom'
import { FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows, sid, short } from '../content'
import Socials from './Socials'
export default function Footer() {
  const { c } = useContent()
  return (
    <footer className="dk foot"><div className="wrap">
      <div className="grid f4">
        <div><img className="flogo" src="/logo-white.png" alt="Rekvell Technologies" /><p>{c.t.foot_p}</p><Socials /></div>
        <div><h3>Quick links</h3><ul><li><Link to="/">Home</Link></li><li><Link to="/about">About</Link></li><li><Link to="/products">Our Products</Link></li><li><Link to="/solutions">Solutions</Link></li><li><Link to="/work">Our Work</Link></li><li><Link to="/blog">Blog</Link></li><li><Link to="/faq">FAQ</Link></li></ul></div>
        <div><h3>Services</h3><ul>{rows(c.t.services_list).map((r) => <li key={r[0]}><Link to={`/services#${sid(r[0])}`}>{short(r[0])}</Link></li>)}</ul></div>
        <div><h3>Contact</h3><ul><li><FaEnvelope aria-hidden="true" /> <a href={`mailto:${c.s.email}`}>{c.s.email}</a></li><li><FaLocationDot aria-hidden="true" /> Ilorin, Kwara State, Nigeria</li></ul></div>
      </div>
      <p className="cp">© {new Date().getFullYear()} Rekvell Technologies. All rights reserved. <Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link></p>
    </div></footer>
  )
}