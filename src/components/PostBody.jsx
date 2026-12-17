// Renders article text. Blank line = new paragraph. "## " starts a heading. Lines starting "- " become a list.
export default function PostBody({ text = '' }) {
  const out = []
  let para = [], list = []
  const flush = () => {
    if (para.length) out.push(<p key={out.length}>{para.join(' ')}</p>)
    if (list.length) out.push(<ul key={out.length}>{list.map((l, j) => <li key={j}>{l}</li>)}</ul>)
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