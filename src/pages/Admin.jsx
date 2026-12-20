import { useEffect, useState } from 'react'
import { useContent } from '../ContentContext'
import { supabase } from '../supabase'
import { postSlug } from '../content'
import PageHero from '../components/PageHero'
const FK = { email: 'Email', wa: 'WhatsApp number (digits with country code)', tg: 'Telegram link', x: 'X link', tt: 'TikTok link', li: 'LinkedIn link (leave empty to hide)' }
const BUCKET = 'site-media'
const LONG = new Set(['desc', 'problem', 'solution', 'results'])
const PROJECT_FIELDS = [['name', 'Name'], ['cat', 'Category'], ['url', 'Website address'], ['desc', 'Short description'], ['attr', 'Attribution (be transparent about work done before Rekvell)'],
  ['client', 'Client or organisation (case study)'], ['problem', 'The problem (case study)'], ['solution', 'What we delivered (case study)'], ['tech', 'Tools used, separated with ; (case study)'], ['results', 'Verified results only, leave empty if none (case study)']]
// Resize in the browser, then encode as WebP where the browser supports it, otherwise JPEG.
const toBlob = (file, max, q, square) => new Promise((res, rej) => {
  const r = new FileReader()
  r.onerror = () => rej(new Error('Could not read the image.'))
  r.onload = () => {
    const im = new Image()
    im.onerror = () => rej(new Error('That file is not a usable image.'))
    im.onload = () => {
      const cv = document.createElement('canvas'), ctx = cv.getContext('2d')
      if (square) { const s = Math.min(im.width, im.height); cv.width = cv.height = max; ctx.drawImage(im, (im.width - s) / 2, (im.height - s) * 0.15, s, s, 0, 0, max, max) }
      else { const k = Math.min(1, max / Math.max(im.width, im.height)); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); ctx.drawImage(im, 0, 0, cv.width, cv.height) }
      const webp = cv.toDataURL('image/webp').startsWith('data:image/webp'), type = webp ? 'image/webp' : 'image/jpeg'
      cv.toBlob((b) => (b ? res({ blob: b, type, ext: webp ? 'webp' : 'jpg' }) : rej(new Error('Could not process the image.'))), type, q)
    }
    im.src = r.result
  }
  r.readAsDataURL(file)
})
const blobToData = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b) })
// Uploads to Supabase Storage and returns a public link. Falls back to an inline image if storage is not set up yet.
async function sendImage(file, folder, max, q, square) {
  const { blob, type, ext } = await toBlob(file, max, q, square)
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: type, cacheControl: '31536000' })
  if (error) return { url: await blobToData(blob), warn: `Image stored inline because uploading failed: ${error.message}. Run the storage part of supabase.sql.` }
  return { url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl }
}
export default function Admin() {
  const { c, setC } = useContent()
  const [sess, setSess] = useState(undefined), [tab, setTab] = useState('t'), [msg, setMsg] = useState(''), [enq, setEnq] = useState(null), [cred, setCred] = useState({ email: '', password: '' }), [busy, setBusy] = useState(false)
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
  const team = c.team || [], projects = c.projects || [], tests = c.testimonials || [], posts = c.posts || []
  const upT = (k, val) => setC({ ...c, t: { ...c.t, [k]: val } })
  const upS = (k, val) => setC({ ...c, s: { ...c.s, [k]: val } })
  const upP = (i, k, val) => setC({ ...c, projects: projects.map((p, j) => (j === i ? { ...p, [k]: val } : p)) })
  const upM = (i, k, val) => setC({ ...c, team: team.map((m, j) => (j === i ? { ...m, [k]: val } : m)) })
  const upB = (i, k, val) => setC({ ...c, posts: posts.map((p, j) => (j === i ? { ...p, [k]: val, updated: new Date().toISOString().slice(0, 10) } : p)) })
  const upQ = (i, k, val) => setC({ ...c, testimonials: tests.map((q, j) => (j === i ? { ...q, [k]: val } : q)) })
  const pick = async (e, folder, max, q, square, apply) => {
    const f = e.target.files[0]; if (!f) return
    setBusy(true); setMsg('Uploading image…')
    try { const r = await sendImage(f, folder, max, q, square); apply(r.url); setMsg(r.warn || 'Image ready. Select Save changes to publish it.') }
    catch (err) { setMsg(err.message || 'Could not use that image.') }
    setBusy(false)
  }
  // Moves images already saved inside the content (old inline images) into Storage.
  const migrate = async () => {
    setBusy(true); setMsg('Moving images…')
    const mv = async (v, folder) => {
      if (!v || !v.startsWith('data:')) return v
      const b = await (await fetch(v)).blob()
      const { blob, type, ext } = await toBlob(new File([b], 'x'), 1000, 0.8, false)
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
      const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: type, cacheControl: '31536000' })
      if (error) throw error
      return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
    }
    try {
      const np = await Promise.all(projects.map(async (p) => ({ ...p, img: await mv(p.img, 'projects') })))
      const nt = await Promise.all(team.map(async (m) => ({ ...m, photo: await mv(m.photo, 'team') })))
      setC({ ...c, projects: np, team: nt }); setMsg('Images moved to Storage. Select Save changes to keep this.')
    } catch (err) { setMsg(`Could not move images: ${err.message || err}`) }
    setBusy(false)
  }
  const save = async () => {
    if (c.__slim) { setMsg('Your saved content is still loading. Wait a few seconds and try again.'); return }
    const { error } = await supabase.from('site_content').upsert({ id: 1, data: c })
    if (error) console.error('Save error:', error)
    setMsg(error ? `Could not save: ${error.message}` : 'Saved.')
  }
  return (<><PageHero title="Site admin"><p>Edit any part of the site, then select Save changes.</p><button className="btn ghost sm" onClick={() => supabase.auth.signOut()}>Sign out</button></PageHero>
    <section className="sec"><div className="wrap adm">
      <div className="chips">{[['t', 'Text'], ['m', 'Team'], ['p', 'Projects'], ['b', 'Articles'], ['r', 'Testimonials'], ['s', 'Links and contact'], ['q', 'Enquiries']].map(([k, n]) => <button key={k} className={`chip ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>{n}</button>)}</div>
      {tab === 't' && <>{Object.keys(c.t).map((k) => <label key={k}>{k}<textarea rows={Math.min(8, Math.ceil((c.t[k] || '').length / 70) + 1)} value={c.t[k] || ''} onChange={(e) => upT(k, e.target.value)} /></label>)}<p>Lists use one item per line. Separate fields with | and sub-items with ;</p></>}
      {tab === 'm' && <>{team.map((m, i) => <div className="rowp" key={i}>
        {[['name', 'Name'], ['role', 'Role'], ['bio', 'Short bio'], ['link', 'Personal website link (leave empty to hide)'], ['linkLabel', 'Link text, e.g. YusufTech']].map(([k, l]) => <label key={k}>{l}<input value={m[k] || ''} onChange={(e) => upM(i, k, e.target.value)} /></label>)}
        <label>Photo<input type="file" accept="image/*" disabled={busy} onChange={(e) => pick(e, 'team', 480, 0.82, true, (u) => upM(i, 'photo', u))} />{m.photo && <img src={m.photo} alt="" style={{ maxWidth: 120, borderRadius: 6 }} />}</label>
        <label className="chk"><input type="checkbox" checked={!!m.show} onChange={(e) => upM(i, 'show', e.target.checked)} /> Show on site</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, team: team.filter((_, j) => j !== i) })}>Remove member</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, team: [...team, { name: 'New member', role: '', bio: '', photo: '', link: '', linkLabel: '', show: false }] })}>Add team member</button></>}
      {tab === 'p' && <>{projects.map((p, i) => <div className="rowp" key={i}>
        {PROJECT_FIELDS.map(([k, l]) => <label key={k}>{l}{LONG.has(k) ? <textarea rows={3} value={p[k] || ''} onChange={(e) => upP(i, k, e.target.value)} /> : <input value={p[k] || ''} onChange={(e) => upP(i, k, e.target.value)} />}</label>)}
        <label>Screenshot (optional)<input type="file" accept="image/*" disabled={busy} onChange={(e) => pick(e, 'projects', 1000, 0.78, false, (u) => upP(i, 'img', u))} />{p.img && <img src={p.img} alt="" style={{ maxWidth: 160 }} />}</label>
        <label className="chk"><input type="checkbox" checked={!!p.show} onChange={(e) => upP(i, 'show', e.target.checked)} /> Show on site</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, projects: projects.filter((_, j) => j !== i) })}>Remove project</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, projects: [...projects, { name: 'New project', cat: 'Business Websites', url: '', desc: '', attr: '', client: '', problem: '', solution: '', tech: '', results: '', show: false }] })}>Add project</button>
        <p><button className="btn ghost sm" onClick={migrate} disabled={busy}>Move old inline images to Storage</button></p></>}
      {tab === 'b' && <>{posts.map((p, i) => <div className="rowp" key={i}>
        <label>Title<input value={p.title || ''} onChange={(e) => upB(i, 'title', e.target.value)} /></label>
        <label>Web address ending (leave empty to create it from the title)<input value={p.slug || ''} onChange={(e) => upB(i, 'slug', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))} placeholder={postSlug(p)} /></label>
        <label>Date<input type="date" value={p.date || ''} onChange={(e) => upB(i, 'date', e.target.value)} /></label>
        <label>Summary (shown in the list and on Google, about 150 characters)<textarea rows={2} value={p.summary || ''} onChange={(e) => upB(i, 'summary', e.target.value)} /></label>
        <label>Article text<textarea rows={14} value={p.body || ''} onChange={(e) => upB(i, 'body', e.target.value)} /></label>
        <label>Cover image (optional)<input type="file" accept="image/*" disabled={busy} onChange={(e) => pick(e, 'blog', 1200, 0.8, false, (u) => upB(i, 'img', u))} />{p.img && <img src={p.img} alt="" style={{ maxWidth: 200 }} />}</label>
        <label>Cover image description (alt text, say what the picture shows)<input value={p.imgAlt || ''} onChange={(e) => upB(i, 'imgAlt', e.target.value)} /></label>
        <label className="chk"><input type="checkbox" checked={!!p.show} onChange={(e) => upB(i, 'show', e.target.checked)} /> Published</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, posts: posts.filter((_, j) => j !== i) })}>Remove article</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, posts: [{ title: 'New article', slug: '', date: new Date().toISOString().slice(0, 10), summary: '', body: '', img: '', show: false }, ...posts] })}>Add article</button>
        <p>Writing tips: leave a blank line between paragraphs, start a heading with ## and start list items with - . Link to another page with [link text](/services/seo-services). Tick Published when it is ready. New articles reach the sitemap the next time the site is deployed.</p></>}
      {tab === 'r' && <>{tests.map((q, i) => <div className="rowp" key={i}>
        {[['name', 'Client name'], ['role', 'Role'], ['biz', 'Business or organisation']].map(([k, l]) => <label key={k}>{l}<input value={q[k] || ''} onChange={(e) => upQ(i, k, e.target.value)} /></label>)}
        <label>Quote (real feedback only)<textarea rows={4} value={q.quote || ''} onChange={(e) => upQ(i, 'quote', e.target.value)} /></label>
        <label className="chk"><input type="checkbox" checked={!!q.show} onChange={(e) => upQ(i, 'show', e.target.checked)} /> Show on site</label>
        <button className="btn ghost sm" onClick={() => setC({ ...c, testimonials: tests.filter((_, j) => j !== i) })}>Remove testimonial</button></div>)}
        <button className="btn ghost" onClick={() => setC({ ...c, testimonials: [...tests, { name: '', role: '', biz: '', quote: '', show: false }] })}>Add testimonial</button>
        <p>The testimonials section stays hidden until at least one is marked Show on site.</p></>}
      {tab === 's' && Object.keys(FK).map((k) => <label key={k}>{FK[k]}<input value={c.s[k] || ''} onChange={(e) => upS(k, e.target.value)} /></label>)}
      {tab === 'q' && (enq === null ? <p>Loading enquiries…</p> : enq.length ? enq.map((x) => <div className="rowp" key={x.id}><b>{x.name}</b><span>{x.email} {x.phone}</span><span>{x.service}{x.biz ? ` for ${x.biz}` : ''}</span><p>{x.msg}</p></div>) : <p>No enquiries yet.</p>)}
      {tab !== 'q' && <p><button className="btn" onClick={save} disabled={busy}>Save changes</button> <span role="status">{msg}</span></p>}
    </div></section></>)
}