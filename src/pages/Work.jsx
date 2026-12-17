import { useState } from 'react'
import { useContent } from '../ContentContext'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
import Slideshow from '../components/Slideshow'
import Cta from '../components/Cta'
export default function Work() {
  const { c } = useContent()
  const [f, setF] = useState('All')
  usePage('Our Work', 'Selected web projects developed before Rekvell Technologies was established.')
  const list = c.projects.filter((p) => p.show), cats = ['All', ...new Set(list.map((p) => p.cat))]
  return (<><PageHero title="Our Work"><p>{c.t.work_p}</p></PageHero>
    <section className="sec"><div className="wrap">
      <div className="chips" role="group" aria-label="Filter projects">{cats.map((x) => <button key={x} className={`chip ${x === f ? 'on' : ''}`} onClick={() => setF(x)}>{x}</button>)}</div>
      <Slideshow key={f} items={list.filter((p) => f === 'All' || p.cat === f)} /></div></section>
    <Cta /></>)
}
