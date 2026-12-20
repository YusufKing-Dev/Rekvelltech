/* From Uiverse.io by uxRakhal - https://uiverse.io/uxRakhal/fat-donkey-92
   MIT License, Copyright (c) Nawsome, uxRakhal (Debayan mukherjee) */
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
// Shows only when the visitor first lands on the home page. Other pages never show it.
export default function Loader() {
  const { pathname } = useLocation() // same value on the server and in the browser, so the prerendered page matches
  const [phase, setPhase] = useState(() => (pathname === '/' ? 'on' : 'gone'))
  useEffect(() => {
    if (phase === 'gone') return
    const a = setTimeout(() => setPhase('out'), 1800)
    const b = setTimeout(() => setPhase('gone'), 2400)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])
  if (phase === 'gone') return null
  return (
    <div className={`rk-load ${phase === 'out' ? 'out' : ''}`} role="status" aria-label="Loading">
      <svg viewBox="0 0 240 240" height="240" width="240" className="rk-pl">
        <circle strokeLinecap="round" strokeDashoffset="-330" strokeDasharray="0 660" strokeWidth="20" stroke="#000" fill="none" r="105" cy="120" cx="120" className="rk-pl__ring rk-pl__ring--a" />
        <circle strokeLinecap="round" strokeDashoffset="-110" strokeDasharray="0 220" strokeWidth="20" stroke="#000" fill="none" r="35" cy="120" cx="120" className="rk-pl__ring rk-pl__ring--b" />
        <circle strokeLinecap="round" strokeDasharray="0 440" strokeWidth="20" stroke="#000" fill="none" r="70" cy="120" cx="85" className="rk-pl__ring rk-pl__ring--c" />
        <circle strokeLinecap="round" strokeDasharray="0 440" strokeWidth="20" stroke="#000" fill="none" r="70" cy="120" cx="155" className="rk-pl__ring rk-pl__ring--d" />
      </svg>
    </div>
  )
}
