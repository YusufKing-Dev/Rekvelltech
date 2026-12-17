import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { waLink } from '../content'
import Reveal from './Reveal'
export default function Cta() {
  const { c } = useContent()
  return (
    <section className="sec dk"><Reveal className="wrap">
      <h2>{c.t.cta_h}</h2><p>{c.t.cta_p}</p>
      <div className="btns"><Link className="btn" to="/contact">Start a Project</Link>
        <a className="btn ghost" href={waLink(c.s.wa, 'Hello Rekvell Technologies, I would like to talk to your team.')} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Contact Our Team</a></div>
    </Reveal></section>
  )
}
