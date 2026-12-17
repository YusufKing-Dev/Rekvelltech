import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { fmtDate, postSlug, readMins } from '../content'
import usePage, { SITE } from '../usePage'
import PageHero from '../components/PageHero'
import PostBody from '../components/PostBody'
import Cta from '../components/Cta'
import NotFound from './NotFound'
export default function Post() {
  const { slug } = useParams()
  const { c } = useContent()
  const list = (c.posts || []).filter((p) => p.show && p.title).sort((a, b) => String(b.date).localeCompare(String(a.date)))
  const p = list.find((x) => postSlug(x) === slug)
  usePage(p ? p.title : 'Article not found', p ? p.summary : '', { noindex: !p })
  useEffect(() => {
    if (!p) return
    const base = SITE || window.location.origin
    const el = document.createElement('script')
    el.type = 'application/ld+json'; el.id = 'ld-post'
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.summary, datePublished: p.date,
      image: p.img || base + '/og-image.png', mainEntityOfPage: `${base}/blog/${postSlug(p)}`,
      author: { '@type': 'Organization', name: 'Rekvell Technologies' }, publisher: { '@type': 'Organization', name: 'Rekvell Technologies', logo: { '@type': 'ImageObject', url: base + '/logo.png' } } })
    document.head.appendChild(el)
    return () => el.remove()
  }, [p])
  if (!p) return <NotFound />
  const more = list.filter((x) => postSlug(x) !== slug).slice(0, 2)
  return (<>
    <PageHero title={p.title}><p>{fmtDate(p.date)} · {readMins(p)} min read</p><div className="btns"><Link className="btn ghost sm" to="/blog"><FaArrowLeft aria-hidden="true" /> All articles</Link></div></PageHero>
    <section className="sec"><div className="wrap">
      {p.img && <img className="cover" src={p.img} alt="" decoding="async" />}
      <PostBody text={p.body} />
      {more.length > 0 && <div className="article more"><h2>Keep reading</h2><ul>{more.map((x) => <li key={postSlug(x)}><Link to={`/blog/${postSlug(x)}`}>{x.title}</Link></li>)}</ul></div>}
    </div></section>
    <Cta />
  </>)
}