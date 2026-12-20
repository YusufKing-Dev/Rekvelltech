import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { href, slugOf } from '../content'
const DELAY = 5000 // milliseconds each project stays on screen
export default function Slideshow({ items, heading = 'h3' }) {
  const H = heading // h2 where the page has no section heading above the gallery
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const x0 = useRef(null)
  const n = items.length
  // Loops forever. Pauses while the visitor hovers, touches or focuses the slideshow,
  // and does not auto-advance for people who prefer reduced motion.
  useEffect(() => {
    if (n < 2 || paused) return
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % n), DELAY)
    return () => clearInterval(t)
  }, [n, paused])
  if (!n) return <p>Projects will appear here soon.</p>
  const k = Math.min(i, n - 1), p = items[k]
  const go = (d) => setI((k + d + n) % n)
  return (
    <div className="show" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Project gallery"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { if (x0.current == null) return; const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); x0.current = null }}>
      <div className="stage">
        <div className="slide" key={p.name} aria-live="off">
          <div className="frame big"><div className="tb"><i /><i /><i /> {p.url}</div>
            {p.img ? <div className="shot"><img src={p.img} alt={`${p.name} website`} loading="lazy" decoding="async" /></div>
              : <div className="ph big" aria-hidden="true" />}
          </div>
        </div>
      </div>
      <div className="meta"><span className="tag">{p.cat}</span><H className={heading === 'h2' ? 'h3' : undefined}>{p.name}</H><p>{p.desc}</p><small>{p.attr}</small>
        <div className="btns"><a className="btn sm" href={href(p.url)} target="_blank" rel="noopener noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> View Project</a><Link className="btn ghost sm" to={`/work/${slugOf(p)}`}>Case study</Link><span className="count">{k + 1} / {n}</span></div></div>
    </div>
  )
}
