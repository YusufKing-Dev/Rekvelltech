import { FaQuoteLeft } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import Reveal from './Reveal'
// Shows only testimonials marked "Show on site" in the admin. Renders nothing until there is at least one.
export default function Testimonials({ alt = true }) {
  const { c } = useContent()
  const list = (c.testimonials || []).filter((t) => t.show && t.quote)
  if (!list.length) return null
  return (
    <section className={`sec ${alt ? 'alt' : ''}`}><div className="wrap">
      <Reveal><h2>{c.t.testimonials_h}</h2><p>{c.t.testimonials_p}</p></Reveal>
      <div className="grid">
        {list.map((t, i) => (
          <Reveal key={t.name + i} className="card tst" delay={(i % 3) * 80}>
            <span className="ico"><FaQuoteLeft aria-hidden="true" /></span>
            <blockquote>{t.quote}</blockquote>
            <cite>{t.name}</cite>
            <small>{[t.role, t.biz].filter(Boolean).join(', ')}</small>
          </Reveal>))}
      </div>
    </div></section>
  )
}
