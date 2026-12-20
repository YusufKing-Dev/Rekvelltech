import { Link, useParams } from 'react-router-dom'
import { FaCheck, FaPlus, FaArrowRight } from 'react-icons/fa6'
import { SERVICE_PAGES, serviceBySlug } from '../services'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import NotFound from './NotFound'
// What to preselect in the contact form's "Service required" list (matches the names on the Services page).
const FORM = { 'seo-services': 'Search Engine Optimization (SEO)', 'digital-marketing-and-advertising': 'Paid Advertising', 'ecommerce-website-development': 'E-commerce Platforms', 'custom-web-applications': 'Custom Web Applications' }
// One page per service, written once in src/services.js. Titles, descriptions and structured data come from the same data.
export default function ServicePage() {
  const { slug } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const related = s.related.map((r) => serviceBySlug(r)).filter(Boolean)
  return (<>
    <PageHero title={s.h1}><p className="lead">{s.lead}</p>
      <div className="btns"><Link className="btn" to={`/contact?service=${encodeURIComponent(FORM[s.slug] || 'Web Development')}`}>Request a Quote</Link><Link className="btn ghost" to="/services">All services</Link></div></PageHero>
    <section className="sec"><div className="wrap g2">
      <Reveal><h2>{s.name} from Rekvell Technologies</h2>{s.intro.map((x) => <p key={x}>{x}</p>)}<h3>Who it is for</h3>
        <ul className="ticks">{s.who.map((x) => <li key={x}><FaCheck aria-hidden="true" /> {x}</li>)}</ul></Reveal>
      <Reveal className="card" delay={100}><h2>What is included</h2>
        {s.includes.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</Reveal>
    </div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>Problems this service solves</h2></Reveal><div className="grid">
      {s.solves.map(([t, d], i) => <Reveal key={t} className="card" delay={i * 80}><h3>{t}</h3><p>{d}</p></Reveal>)}</div></div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>How we work</h2><p>Every project follows the same four steps, adapted to this service.</p></Reveal><div className="grid">
      {s.steps.map(([t, d], i) => <Reveal key={t} className="card" delay={i * 80}><h3>{i + 1}. {t}</h3><p>{d}</p></Reveal>)}</div></div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>Frequently asked questions</h2></Reveal>
      {s.faqs.map(([q, a]) => <details key={q}><summary>{q}<FaPlus aria-hidden="true" /></summary><p>{a}</p></details>)}</div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>Related services</h2></Reveal><div className="grid">
      {related.map((r, i) => <Reveal key={r.slug} className="card" delay={i * 80}><h3><Link to={`/services/${r.slug}`}>{r.name}</Link></h3><p>{r.card}</p><Link to={`/services/${r.slug}`}>Learn more <FaArrowRight aria-hidden="true" /></Link></Reveal>)}</div>
      {s.links.length > 0 && <p style={{ marginTop: 24 }}>{s.links.map(([to, label], i) => <span key={to}>{i > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</p>}</div></section>
    <Cta />
  </>)
}
