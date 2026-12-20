import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { fmtDate, postSlug, readMins } from '../content'
import PageHero from '../components/PageHero'
import PostBody from '../components/PostBody'
import Cta from '../components/Cta'
import NotFound from './NotFound'
export default function Post() {
  const { slug } = useParams()
  const { c } = useContent()
  const list = (c.posts || []).filter((p) => p.show && p.title).sort((a, b) => String(b.date).localeCompare(String(a.date)))
  const p = list.find((x) => postSlug(x) === slug)
  if (!p) return <NotFound />
  const more = list.filter((x) => postSlug(x) !== slug).slice(0, 2)
  return (<>
    <PageHero title={p.title}><p>{fmtDate(p.date)} · {readMins(p)} min read</p><div className="btns"><Link className="btn ghost sm" to="/blog"><FaArrowLeft aria-hidden="true" /> All articles</Link></div></PageHero>
    <section className="sec"><div className="wrap">
      {p.img && <img className="cover" src={p.img} alt={p.imgAlt || p.title} decoding="async" />}
      <PostBody text={p.body} />
      <div className="article more"><h2>Need help with your website?</h2><p>Rekvell Technologies provides <Link to="/services/business-website-design">business website design</Link>, <Link to="/services/seo-services">SEO services</Link> and <Link to="/services/digital-marketing-and-advertising">paid advertising</Link> in Nigeria. <Link to="/contact">Tell us about your project</Link> and we will suggest a sensible starting point.</p></div>
      {more.length > 0 && <div className="article more"><h2>Keep reading</h2><ul>{more.map((x) => <li key={postSlug(x)}><Link to={`/blog/${postSlug(x)}`}>{x.title}</Link></li>)}</ul></div>}
    </div></section>
    <Cta />
  </>)
}