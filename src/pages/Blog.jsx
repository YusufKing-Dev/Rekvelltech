import { Link } from 'react-router-dom'
import { useContent } from '../ContentContext'
import { fmtDate, postSlug, readMins } from '../content'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Cta from '../components/Cta'
export default function Blog() {
  const { c } = useContent()
  usePage('Blog', 'Practical advice on websites, search visibility and digital advertising for businesses in Nigeria, from Rekvell Technologies.')
  const list = (c.posts || []).filter((p) => p.show && p.title).sort((a, b) => String(b.date).localeCompare(String(a.date)))
  return (<><PageHero title="Blog"><p>{c.t.blog_p}</p></PageHero>
    <section className="sec"><div className="wrap">
      {list.length ? <div className="grid">{list.map((p, i) => (
        <Reveal key={postSlug(p)} className="card post-card" delay={(i % 3) * 80}>
          {p.img && <img src={p.img} alt="" loading="lazy" decoding="async" />}
          <p className="post-meta">{fmtDate(p.date)} · {readMins(p)} min read</p>
          <h3><Link to={`/blog/${postSlug(p)}`}>{p.title}</Link></h3>
          <p>{p.summary}</p>
          <Link to={`/blog/${postSlug(p)}`}>Read article</Link>
        </Reveal>))}</div> : <p>Articles will appear here soon.</p>}
    </div></section>
    <Cta />
  </>)
}