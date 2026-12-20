import { FaBullseye, FaEye, FaLightbulb, FaScaleBalanced, FaShieldHalved, FaAward, FaHandshake, FaArrowsRotate } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { lines } from '../content'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
const VI = [FaLightbulb, FaScaleBalanced, FaShieldHalved, FaAward, FaHandshake, FaArrowsRotate]
export default function About() {
  const { c } = useContent()
  const team = (c.team || []).filter((m) => m.show)
  return (<>
    <PageHero title="About Rekvell Technologies"><p className="lead">{c.t.about_h}</p></PageHero>
    <section className="sec"><Reveal className="wrap"><h2>Who we are</h2>{lines(c.t.about_p).map((x) => <p key={x}>{x}</p>)}<p>Explore our <Link to="/services">website design, SEO and advertising services</Link>, see <Link to="/work">our work</Link> or <Link to="/contact">get in touch</Link>.</p></Reveal></section>
    <section className="sec alt"><div className="wrap grid">
      <Reveal className="card"><span className="ico"><FaBullseye aria-hidden="true" /></span><h3>Our Mission</h3><p>{c.t.mission}</p></Reveal>
      <Reveal className="card" delay={100}><span className="ico"><FaEye aria-hidden="true" /></span><h3>Our Vision</h3><p>{c.t.vision}</p></Reveal></div></section>
    <section className="sec"><div className="wrap"><Reveal><h2>Our Values</h2></Reveal><div className="grid">
      {lines(c.t.values_list).map((v, i) => { const I = VI[i % 6]; return <Reveal key={v} className="card" delay={i * 60}><span className="ico"><I aria-hidden="true" /></span><h3>{v}</h3></Reveal> })}</div></div></section>
    {team.length > 0 && <section className="sec alt"><div className="wrap"><Reveal><h2>{c.t.team_h}</h2><p>{c.t.team_p}</p></Reveal><div className="grid team">
      {team.map((m, i) => (
        <Reveal key={m.name + i} className="card member" delay={(i % 3) * 80}>
          {m.photo ? <img src={m.photo} alt={`${m.name}, ${m.role} of Rekvell Technologies`} width="480" height="475" loading="lazy" decoding="async" /> : <div className="avatar" aria-hidden="true">{m.name.slice(0, 1)}</div>}
          <h3>{m.name}</h3><span className="role">{m.role}</span>{m.bio && <p>{m.bio}</p>}{m.link && <p><a href={/^https?:/.test(m.link) ? m.link : 'https://' + m.link} target="_blank" rel="noopener noreferrer">{m.linkLabel || 'Personal website'}</a></p>}
        </Reveal>))}
    </div></div></section>}
    <Cta />
  </>)
}
