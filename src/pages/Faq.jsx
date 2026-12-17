import { FaPlus } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows } from '../content'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
import Cta from '../components/Cta'
export default function Faq() {
  const { c } = useContent()
  usePage('FAQ', 'Answers to common questions about Rekvell Technologies’ services and process.')
  return (<><PageHero title="Frequently asked questions" />
    <section className="sec"><div className="wrap">{rows(c.t.faq_list).map(([q, a]) => <details key={q}><summary>{q}<FaPlus aria-hidden="true" /></summary><p>{a}</p></details>)}</div></section>
    <Cta /></>)
}
