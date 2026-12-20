import { Link } from 'react-router-dom'
import { FaCode, FaMagnifyingGlass, FaBullhorn, FaCheck, FaArrowRight } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows, sid } from '../content'
import { PARENT_LINKS, serviceBySlug } from '../services'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
const SI = [FaCode, FaMagnifyingGlass, FaBullhorn]
export default function Services() {
  const { c } = useContent()
  return (<>
    <PageHero title="Services built to help your business grow"><p className="lead">Website design and development, SEO and paid advertising for businesses in Ilorin, across Kwara State and throughout Nigeria.</p></PageHero>
    {rows(c.t.services_list).map(([t, d, it, pr, who], i) => { const I = SI[i % 3]; return (
      <section key={t} id={sid(t)} className={`sec ${i % 2 ? 'alt' : ''}`}><Reveal className="wrap g2">
        <div><span className="ico"><I aria-hidden="true" /></span><h2>{t}</h2><p>{d}</p><h3>Problems it solves</h3><p>{pr}</p><h3>Who benefits</h3><p>{who}</p><Link className="btn" to="/contact">Request a Quote</Link></div>
        <div className="card"><h3>What’s included</h3><ul className="ticks">{(it || '').split(';').map((x) => <li key={x}><FaCheck aria-hidden="true" /> {x}</li>)}</ul>
          {(PARENT_LINKS[sid(t)] || []).length > 0 && <><h3>Explore in detail</h3><ul className="ticks">{PARENT_LINKS[sid(t)].map((sl) => serviceBySlug(sl)).filter(Boolean).map((sv) => <li key={sv.slug}><FaArrowRight aria-hidden="true" /> <Link to={`/services/${sv.slug}`}>{sv.name}</Link></li>)}</ul></>}</div>
      </Reveal></section>) })}
    <Cta />
  </>)
}
