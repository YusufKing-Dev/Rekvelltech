import { useEffect, useState } from 'react'
import { useContent } from '../ContentContext'
import { supabase } from '../supabase'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
const FK = { email: 'Email', wa: 'WhatsApp number (digits with country code)', tg: 'Telegram link', x: 'X link', tt: 'TikTok link', li: 'LinkedIn link (leave empty to hide)' }
const toData = (file, max, q, square) => new Promise((res) => {
  const r = new FileReader()
  r.onload = () => { const im = new Image(); im.onload = () => {
    const cv = document.createElement('canvas'), ctx = cv.getContext('2d')
    if (square) { const s = Math.min(im.width, im.height); cv.width = cv.height = max; ctx.drawImage(im, (im.width - s) / 2, (im.height - s) * 0.15, s, s, 0, 0, max, max) }
    else { const k = Math.min(1, max / Math.max(im.width, im.height)); cv.width = im.width * k; cv.height = im.height * k; ctx.drawImage(im, 0, 0, cv.width, cv.height) }
    res(cv.toDataURL('image/jpeg', q)) }; im.src = r.result }
  r.readAsDataURL(file)
})
export default function Admin() {
  const { c, setC } = useContent()
  const [sess, setSess] = useState(undefined), [tab, setTab] = useState('t'), [msg, setMsg] = useState(''), [enq, setEnq] = useState(null), [cred, setCred] = useState({ email: '', password: '' })
  usePage('Admin', '', { noindex: true })
  useEffect(() => {
    if (!supabase) return setSess(null)
    supabase.auth.getSession().then(({ data }) => setSess(data.session))
    const { data } = supabase.auth.onAuthStateChange((_, s) => setSess(s))
    return () => data.subscription.unsubscribe()
  }, [])
  useEffect(() => {
    if (tab === 'q' && sess) supabase.from('enquiries').select('*').order('created_at', { ascending: false }).then(({ data }) => setEnq(data || []))
  }, [tab, sess])
  if (!supabase) return <><PageHero title="Admin" /><section className="sec"><div className="wrap"><p>The admin needs Supabase. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see README.md), then reload.</p></div></section></>
  if (sess === undefined) return <PageHero title="Admin" />
  if (!sess) return (<><PageHero title="Admin sign in" />
    <section className="sec"><div className="wrap"><form onSubmit={async (e) => { e.preventDefault(); const { error } = await supabase.auth.signInWithPassword(cred); setMsg(error ? 'Sign in failed. Check your email and password.' : '') }}>
      <label>Email<input type="email" value={cred.email} onChange={(e) => setCred({ ...cred, email: e.target.value })} autoComplete="username" /></label>
      <label>Password<input type="password" value={cred.password} onChange={(e) => setCred({ ...cred, password: e.target.value })} autoComplete="current-password" /></label>
      <button className="btn" type="submit">Sign in</button><p className="err" role="alert">{msg}</p></form></div></section></>)
  const upT = (k, val) => setC({ ...c, t: { ...c.t, [k]: val } })
  const upS = (k, val) => setC({ ...c, s: { ...c.s, [k]: val } })
  const upP = (i, k, val) => setC({ ...c, projects: c.projects.map((p, j) => (j === i ? { ...p, [k]: val } : p)) })
  const upM = (i, k, val) => setC({ ...c, team: c.team.map((m, j) => (j === i ? { ...m, [k]: val } : m)) })
  const save = async () => {
  const { error } = await supabase.from('site_content').upsert({ id: 1, data: c })
  if (error) console.error('Save error:', error)
  setMsg(error ? `Could not save: ${error.message}` : 'Saved.')
  }
  return (<><PageHero title="Site admin"><p>Edit any part of the site, then select Save changes.</p><button className="btn ghost sm" onClick={() => supabase.auth.signOut()}>Sign out</button></PageHero>
    <section className="sec"><div className="wrap adm">
      <div className="chips">{[['t', 'Text'], ['m', 'Team'], ['p', 'Projects'], ['s', 'Links and contact'], ['q', 'Enquiries']].map(([k, n]) => <button key={k} className={`chip ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>{n}</button>)}</div>
      {tab === 't' && <>{Object.keys(c.t).map((k) => <label key={k}>{k}<textarea rows={Math.min(8, Math.ceil(c.t[k].length / 70) + 1)} value={c.t[k]} onChange={(e) => upT(k, e.target.value)} /></label>)}<p>Lists use one item per line. Separate fields with | and sub-items with ;</p></>}
      {tab === 'm' && <>{c.team.map((m, i) => <div className="rowp" key={i}>
        {[['name', 'Name'], ['role', 'Role'], ['bio', 'Short bio']].map(([k, l]) => <label key={k}>{l}<input value={m[k]} onChange={(e) => upM(i, k, e.target.value)} /></label>)}
        <label>Photo<input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files[0]; if (f) upM(i, 'photo', await toData(f, 480, 0.82, true)) }} />{m.photo && <img src={m.photo} alt="" style={{ maxWidth: 120, borderRadius: 6 }} />}</label>
        <label className="chk"><input type="checkbox" checked={m.show} onChange={(e) => upM(i, 'show', e.target.checked)} /> Show on site</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, team: c.team.filter((_, j) => j !== i) })}>Remove member</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, team: [...c.team, { name: 'New member', role: '', bio: '', photo: '', show: false }] })}>Add team member</button></>}
      {tab === 'p' && <>{c.projects.map((p, i) => <div className="rowp" key={i}>
        {[['name', 'Name'], ['cat', 'Category'], ['url', 'Website address'], ['desc', 'Description'], ['attr', 'Attribution']].map(([k, l]) => <label key={k}>{l}<input value={p[k]} onChange={(e) => upP(i, k, e.target.value)} /></label>)}
        <label>Screenshot (optional)<input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files[0]; if (f) upP(i, 'img', await toData(f, 1000, 0.75)) }} />{p.img && <img src={p.img} alt="" style={{ maxWidth: 160 }} />}</label>
        <label className="chk"><input type="checkbox" checked={p.show} onChange={(e) => upP(i, 'show', e.target.checked)} /> Show on site</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, projects: c.projects.filter((_, j) => j !== i) })}>Remove project</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, projects: [...c.projects, { name: 'New project', cat: 'Business Websites', url: '', desc: '', attr: '', show: false }] })}>Add project</button></>}
      {tab === 's' && Object.keys(FK).map((k) => <label key={k}>{FK[k]}<input value={c.s[k]} onChange={(e) => upS(k, e.target.value)} /></label>)}
      {tab === 'q' && (enq === null ? <p>Loading enquiries…</p> : enq.length ? enq.map((x) => <div className="rowp" key={x.id}><b>{x.name}</b><span>{x.email} {x.phone}</span><span>{x.service}{x.biz ? ` for ${x.biz}` : ''}</span><p>{x.msg}</p></div>) : <p>No enquiries yet.</p>)}
      {tab !== 'q' && <p><button className="btn" onClick={save}>Save changes</button> <span role="status">{msg}</span></p>}
    </div></section></>)
}
