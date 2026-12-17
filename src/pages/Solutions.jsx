import { FaGlobe, FaCartShopping, FaUserPlus, FaLaptopCode, FaLocationDot, FaBullseye } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows } from '../content'
import usePage from '../usePage'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
const I6 = [FaGlobe, FaCartShopping, FaUserPlus, FaLaptopCode, FaLocationDot, FaBullseye]
export default function Solutions() {
  const { c } = useContent()
  usePage('Solutions', 'Business-focused digital solutions from Rekvell Technologies.')
  return (<><PageHero title={c.t.solutions_h} />
    <section className="sec"><div className="wrap grid">{rows(c.t.solutions_list).map(([t, d], i) => { const I = I6[i % 6]; return <Reveal key={t} className="card" delay={i * 70}><span className="ico"><I aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></Reveal> })}</div></section>
    <Cta /></>)
}
