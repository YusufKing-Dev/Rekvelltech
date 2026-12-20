import { Link } from 'react-router-dom'
import { FaBullseye, FaWrench, FaChartLine, FaHandshake, FaCompass, FaLightbulb, FaLaptopCode, FaRocket, FaCheck, FaCode, FaGlobe, FaMagnifyingGlass, FaBullhorn, FaGears, FaCartShopping, FaBullseye as FaTarget, FaIdBadge, FaArrowRight } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { lines, rows, sid, short } from '../content'
import { SERVICE_ICONS, PRODUCT_ICONS } from '../icons'
import { SERVICE_PAGES } from '../services'
import Reveal from '../components/Reveal'
import Slideshow from '../components/Slideshow'
import Cta from '../components/Cta'
import Testimonials from '../components/Testimonials'
const SVC_ICON = { 'business-website-design': FaGlobe, 'ecommerce-website-development': FaCartShopping, 'landing-page-development': FaTarget, 'portfolio-website-development': FaIdBadge, 'seo-services': FaMagnifyingGlass, 'digital-marketing-and-advertising': FaBullhorn, 'custom-web-applications': FaCode }
const WI = [FaBullseye, FaWrench, FaCode, FaChartLine, FaHandshake], PI = [FaCompass, FaLightbulb, FaLaptopCode, FaRocket], PRI = [FaGlobe, FaMagnifyingGlass, FaBullhorn, FaGears]
export default function Home() {
  const { c } = useContent()
  return (<>
    <section className="hero dk"><div className="wrap g2">
      <div><h1>{c.t.hero_h}</h1><p className="lead">{c.t.hero_p}</p>
        <div className="btns"><Link className="btn" to="/contact">Let’s Build Something</Link><Link className="btn ghost" to="/services">Explore Our Services</Link></div></div>
      <div className="mock" aria-hidden="true"><i /><i /><i /><div className="row"><div className="bx b" style={{ flex: 2 }} /><div className="bx" /></div><div className="row"><div className="bx" /><div className="bx" /><div className="bx b" /></div>
        <svg viewBox="0 0 300 90" width="100%" style={{ marginTop: 12 }}><polyline points="0,80 50,60 100,66 150,36 200,42 250,16 300,8" fill="none" stroke="#5C93FF" strokeWidth="4" /></svg></div>
    </div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>{c.t.intro_h}</h2>{lines(c.t.intro_p).map((x) => <p key={x}>{x}</p>)}</Reveal>
      <Reveal><h2 className="sub">{c.t.about_seo_h}</h2>{lines(c.t.about_seo_p).map((x) => <p key={x}>{x}</p>)}</Reveal>
      <Reveal><h3>{c.t.serve_h}</h3></Reveal><div className="grid">
        {rows(c.t.serve_list).map(([t, d], i) => <Reveal key={t} className="card" delay={i * 70}><h4>{t}</h4><p>{d}</p></Reveal>)}</div>
      <Reveal><p style={{ marginTop: 24 }}><Link className="btn" to="/about">More About Rekvell</Link></p></Reveal></div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>{c.t.problems_h}</h2><p>{c.t.problems_p}</p></Reveal><div className="grid">
      {rows(c.t.problems_list).map(([t, d, to], i) => { const I = PRI[i % 4]; return (
        <Reveal key={t} className="card" delay={i * 80}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p>{to && <Link to={to}>See how we help</Link>}</Reveal>) })}
    </div></div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>{c.t.services_h}</h2></Reveal><div className="grid">
      {rows(c.t.services_list).map(([t, d, it], i) => { const I = SERVICE_ICONS[i % 3]; return (
        <Reveal key={t} className="card" delay={i * 100}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p>
          <ul className="ticks">{(it || '').split(';').map((x) => <li key={x}><FaCheck aria-hidden="true" /> {x}</li>)}</ul><Link to={`/services#${sid(t)}`}>Explore {short(t)}</Link></Reveal>) })}
    </div></div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>{c.t.svc_pages_h}</h2><p>{c.t.svc_pages_p}</p></Reveal><div className="grid">
      {SERVICE_PAGES.map((sv, i) => { const I = SVC_ICON[sv.slug] || FaCode; return (
        <Reveal key={sv.slug} className="card" delay={(i % 3) * 80}><span className="ico"><I aria-hidden="true" /></span><h3><Link to={`/services/${sv.slug}`}>{sv.name}</Link></h3><p>{sv.card}</p><Link to={`/services/${sv.slug}`}>Learn more <FaArrowRight aria-hidden="true" /></Link></Reveal>) })}
    </div></div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>{c.t.products_h}</h2><p>{c.t.products_p}</p></Reveal><div className="grid tiles">
      {rows(c.t.products_list).map(([t], i) => { const I = PRODUCT_ICONS[i % PRODUCT_ICONS.length]; return (
        <Reveal key={t} delay={(i % 3) * 70}><Link className="card tile" to={`/products#${sid(t)}`}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3></Link></Reveal>) })}
    </div><Reveal><p style={{ marginTop: 24 }}><Link className="btn" to="/products">View All Products</Link></p></Reveal></div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>{c.t.why_h}</h2></Reveal><div className="grid">
      {rows(c.t.why_list).map(([t, d], i) => { const I = WI[i % 5]; return <Reveal key={t} className="card" delay={i * 80}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></Reveal> })}
    </div></div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>{c.t.steps_h}</h2></Reveal><div className="grid">
      {rows(c.t.steps_list).map(([t, d], i) => { const I = PI[i % 4]; return <Reveal key={t} className="card" delay={i * 100}><span className="ico"><I aria-hidden="true" /></span><h3>{i + 1}. {t}</h3><p>{d}</p></Reveal> })}
    </div></div></section>
    <section className="sec alt"><div className="wrap"><Reveal><h2>{c.t.work_h}</h2><p>{c.t.work_p}</p></Reveal>
      <Slideshow items={c.projects.filter((p) => p.show)} />
      <Reveal><p style={{ marginTop: 24 }}><Link className="btn" to="/work">Explore Our Work</Link></p></Reveal></div></section>
    <Testimonials alt={false} />
    <Cta />
  </>)
}
