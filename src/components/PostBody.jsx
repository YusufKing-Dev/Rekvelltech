import { Link } from 'react-router-dom'
// Renders article text. Blank line = new paragraph. "## " starts a heading. Lines starting "- " become a list.
// [link text](/services/seo-services) makes a link. Only addresses on this site (starting with /) and https:// addresses are linked.
const LINK = /\[([^\]]+)\]\(((?:\/(?!\/)|https:\/\/)[^)\s]*)\)/g
const inline = (text) => {
  const out = []
  let last = 0, m
  LINK.lastIndex = 0
  while ((m = LINK.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(m[2].startsWith('/') ? <Link key={m.index} to={m[2]}>{m[1]}</Link> : <a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>)
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}
export default function PostBody({ text = '' }) {
  const out = []
  let para = [], list = []
  const flush = () => {
    if (para.length) out.push(<p key={out.length}>{inline(para.join(' '))}</p>)
    if (list.length) out.push(<ul key={out.length}>{list.map((l, j) => <li key={j}>{inline(l)}</li>)}</ul>)
    para = []; list = []
  }
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    const l = raw.trim()
    if (!l) flush()
    else if (l.startsWith('## ')) { flush(); out.push(<h2 key={out.length}>{l.slice(3)}</h2>) }
    else if (l.startsWith('- ')) { if (para.length) flush(); list.push(l.slice(2)) }
    else { if (list.length) flush(); para.push(l) }
  }
  flush()
  return <div className="article">{out}</div>
}
