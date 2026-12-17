import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaChevronLeft, FaChevronRight, FaArrowUpRightFromSquare, FaPlay } from 'react-icons/fa6'
import { href, slugOf } from '../content'
export default function Slideshow({ items }) {
  const [i, setI] = useState(0)
  const [live, setLive] = useState({})
  const x0 = useRef(null)
  const n = items.length
  if (!n) return <p>Projects will appear here soon.</p>
  const k = Math.min(i, n - 1), p = items[k]
  const go = (d) => setI((k + d + n) % n)
  const load = <button className="btn sm" onClick={() => setLive({ ...live, [p.name]: true })}><FaPlay aria-hidden="true" /> Load live preview</button>
  return (
    <div className="show" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Project gallery"
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { if (x0.current == null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); x0.current = null }}>
      <div className="stage">
        <button className="arrow l" onClick={() => go(-1)} aria-label="Previous project"><FaChevronLeft aria-hidden="true" /></button>
        <div className="slide" key={p.name} aria-live="polite">
          <div className="frame big"><div className="tb"><i /><i /><i /> {p.url}</div>
            {live[p.name] ? (<><iframe title={`Live preview of ${p.name}`} src={href(p.url)} sandbox="allow-scripts allow-same-origin allow-forms" /><div className="ph"><small>If the preview stays blank, the site does not allow embedding. Use View Project.</small></div></>)
              : p.img ? <div className="shot"><img src={p.img} alt={`${p.name} website`} loading="lazy" decoding="async" />{load}</div>
              : <div className="ph big">{load}</div>}
          </div>
        </div>
        <button className="arrow r" onClick={() => go(1)} aria-label="Next project"><FaChevronRight aria-hidden="true" /></button>
      </div>
      <div className="meta"><span className="tag">{p.cat}</span><h3>{p.name}</h3><p>{p.desc}</p><small>{p.attr}</small>
        <div className="btns"><a className="btn sm" href={href(p.url)} target="_blank" rel="noopener noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> View Project</a><Link className="btn ghost sm" to={`/work/${slugOf(p)}`}>Case study</Link><span className="count">{k + 1} / {n}</span></div></div>
      <div className="thumbs" role="tablist" aria-label="Choose a project">
        {items.map((q, j) => (
          <button key={q.name} role="tab" aria-selected={j === k} className={`th ${j === k ? 'on' : ''}`} onClick={() => setI(j)}>
            {q.img ? <img src={q.img} alt="" loading="lazy" decoding="async" /> : <span className="ini">{q.name.slice(0, 1)}</span>}<span>{q.name}</span>
          </button>))}
      </div>
    </div>
  )
}
