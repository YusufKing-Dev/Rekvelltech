import { useState } from 'react'
import { FaArrowUpRightFromSquare, FaPlay } from 'react-icons/fa6'
import { href } from '../content'
export default function ProjectCard({ p }) {
  const [live, setLive] = useState(false)
  return (
    <article className="card pj">
      <span className="tag">{p.cat}</span><h3>{p.name}</h3><p>{p.desc}</p><small>{p.attr}</small>
      <div className="frame"><div className="tb"><i /><i /><i /> {p.url}</div>
        {live ? (<><iframe title={`Live preview of ${p.name}`} src={href(p.url)} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms" /><div className="ph"><small>If the preview stays blank, the site does not allow embedding. Use View Project.</small></div></>)
          : <div className="ph"><button className="btn ghost sm" onClick={() => setLive(true)}><FaPlay aria-hidden="true" /> Load live preview</button></div>}
      </div>
      <a className="btn sm" href={href(p.url)} target="_blank" rel="noopener noreferrer"><FaArrowUpRightFromSquare aria-hidden="true" /> View Project</a>
    </article>
  )
}
