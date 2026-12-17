import { Link } from 'react-router-dom'
import { FaCheck } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows, sid } from '../content'
import { PRODUCT_ICONS } from '../icons'
import usePage from '../usePage'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
export default function Products() {
  const { c } = useContent()
  usePage('Our Products', 'E-commerce, school management, POS, booking, CBT, membership and payment platforms from Rekvell Technologies.')
  return (<><PageHero title={c.t.products_h}><p>{c.t.products_p}</p></PageHero>
    <section className="sec"><div className="wrap grid">
      {rows(c.t.products_list).map(([t, d, it], i) => { const I = PRODUCT_ICONS[i % PRODUCT_ICONS.length]; return (
        <Reveal key={t} id={sid(t)} className="card" delay={(i % 3) * 80}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p>
          <ul className="ticks">{(it || '').split(';').map((x) => <li key={x}><FaCheck aria-hidden="true" /> {x}</li>)}</ul>
          <Link className="btn sm" to={`/contact?service=${encodeURIComponent(t)}`}>Request this product</Link></Reveal>) })}
    </div></section><Cta /></>)
}
