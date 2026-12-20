import { useState } from 'react'
import { useContent } from '../ContentContext'
import PageHero from '../components/PageHero'
import Slideshow from '../components/Slideshow'
import Cta from '../components/Cta'
export default function Work() {
  const { c } = useContent()
  const [f, setF] = useState('All')
  const list = c.projects.filter((p) => p.show), cats = ['All', ...new Set(list.map((p) => p.cat))]
  return (<><PageHero title="Our Work"><p>{c.t.work_p}</p></PageHero>
    <section className="sec"><div className="wrap">
      <div className="chips" role="group" aria-label="Filter projects">{cats.map((x) => <button key={x} className={`chip ${x === f ? 'on' : ''}`} onClick={() => setF(x)}>{x}</button>)}</div>
      <Slideshow key={f} heading="h2" items={list.filter((p) => f === 'All' || p.cat === f)} /></div></section>
    <Cta /></>)
}
