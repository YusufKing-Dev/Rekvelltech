import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaArrowUpRightFromSquare, FaCheck } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { href, lines, slugOf } from '../content'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
import NotFound from './NotFound'
const Block = ({ title, text }) => text ? <div className="card"><h3>{title}</h3>{lines(text).map((x) => <p key={x}>{x}</p>)}</div> : null
export default function CaseStudy() {
  const { slug } = useParams()
  const { c } = useContent()
  const p = c.projects.find((x) => x.show && slugOf(x) === slug)
  usePage(p ? `${p.name} case study` : 'Project not found', p ? (p.desc || `A project by Rekvell Technologies: ${p.name}.`) : '', { noindex: !p })
  if (!p) return <NotFound />
  const tech = (p.tech || '').split(';').map((x) => x.trim()).filter(Boolean)
  return (<>
    <PageHero title={p.name}><p>{p.desc}</p><div className="btns">
      {p.url && <a className="btn" href={href(p.url)} target="_blank" rel="noopener noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> View live project</a>}
      <Link className="btn ghost" to="/work"><FaArrowLeft aria-hidden="true" /> All projects</Link></div></PageHero>
    <section className="sec"><div className="wrap cs-grid">
      <div style={{ display: 'grid', gap: 20 }}>
        <Block title="The problem" text={p.problem} />
        <Block title="What we delivered" text={p.solution} />
        <Block title="Results" text={p.results} />
        {p.img && <div className="cs-shot"><img src={p.img} alt={`${p.name} website`} loading="lazy" decoding="async" /></div>}
        {!p.problem && !p.solution && !p.results && !p.img && <div className="card"><p>The full case study for this project is coming soon.</p></div>}
      </div>
      <aside className="card">
        <h3>Project details</h3>
        <p><span className="tag">{p.cat}</span></p>
        {p.client && <p><b>Client:</b> {p.client}</p>}
        {tech.length > 0 && <><b>Built with</b><ul className="ticks">{tech.map((t) => <li key={t}><FaCheck aria-hidden="true" /> {t}</li>)}</ul></>}
        {p.attr && <p><small>{p.attr}</small></p>}
      </aside>
    </div></section>
    <Cta />
  </>)
}
