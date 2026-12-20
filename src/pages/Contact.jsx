import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaWhatsapp, FaEnvelope, FaLocationDot, FaPaperPlane } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { rows, waLink } from '../content'
import PageHero from '../components/PageHero'
import Socials from '../components/Socials'
const empty = { name: '', email: '', phone: '', biz: '', service: '', msg: '' }
export default function Contact() {
  const { c } = useContent()
  const [v, setV] = useState(empty), [er, setEr] = useState({}), [st, setSt] = useState(null)
  const [sp] = useSearchParams()
  const [hp, setHp] = useState(''), t0 = useRef(Date.now())
  useEffect(() => { const s = sp.get('service'); if (s) setV((x) => ({ ...x, service: s })) }, [sp])
  const services = [...rows(c.t.services_list).map((r) => r[0]), ...rows(c.t.products_list).map((r) => r[0]), 'Other']
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    const x = {}
    if (v.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email address.'
    if (v.phone.replace(/\D/g, '').length < 7) x.phone = 'Enter a valid phone number.'
    if (v.msg.trim().length < 10) x.msg = 'Describe your project in a few words.'
    setEr(x)
    if (Object.keys(x).length) return
    // Spam protection: a hidden field bots fill in, a minimum fill time, and a small per-browser limit.
    if (hp || Date.now() - t0.current < 2500) { setSt('ok'); setV(empty); return }
    let log = []
    try { log = JSON.parse(localStorage.getItem('rk_enq') || '[]').filter((n) => Date.now() - n < 600000) } catch { /* storage unavailable */ }
    if (log.length >= 3) { setSt('limit'); return }
    setSt('sending')
    try {
      const { supabase } = await import('../supabase') // loaded only when someone sends the form
      if (!supabase) throw new Error('not configured')
      const { error } = await supabase.from('enquiries').insert({ ...v, service: v.service || services[0] })
      if (error) throw error
      try { localStorage.setItem('rk_enq', JSON.stringify([...log, Date.now()])) } catch { /* ignore */ }
      setSt('ok'); setV(empty)
    } catch { setSt('fail') }
  }
  const wa = waLink(c.s.wa, `Hello Rekvell Technologies. I'm ${v.name}. Service: ${v.service || services[0]}. ${v.msg} Email: ${v.email}, phone: ${v.phone}`)
  const F = ({ k, label, ...p }) => <label>{label}<input value={v[k]} onChange={set(k)} aria-invalid={!!er[k]} {...p} />{er[k] && <span className="err">{er[k]}</span>}</label>
  return (<><PageHero title="Contact Rekvell Technologies"><p>Tell us about your website, online store, SEO or advertising project and we’ll get back to you. We are based in Ilorin, Kwara State, and work with clients across Nigeria.</p></PageHero>
    <section className="sec"><div className="wrap g2">
      <form onSubmit={submit} noValidate>
        {F({ k: 'name', label: 'Name', autoComplete: 'name' })}{F({ k: 'email', label: 'Email', type: 'email', autoComplete: 'email' })}
        {F({ k: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' })}{F({ k: 'biz', label: 'Business name (optional)' })}
        <label>Service required<select value={v.service || services[0]} onChange={set('service')}>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Project description<textarea value={v.msg} onChange={set('msg')} />{er.msg && <span className="err">{er.msg}</span>}</label>
        <div className="hp" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
        <button className="btn" type="submit" disabled={st === 'sending'}><FaPaperPlane aria-hidden="true" /> {st === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <p><small>By sending this form you agree to our <Link to="/privacy">Privacy Policy</Link>.</small></p>
        <div role="status">{st === 'limit' && <p className="ok">You have sent several enquiries in a short time. Please wait a few minutes, or use WhatsApp.</p>}{st === 'ok' && <p className="ok">Thank you. Your enquiry has been received and we will get back to you.</p>}
          {st === 'fail' && <p className="ok">We couldn’t send your enquiry through the form. <a href={wa} target="_blank" rel="noopener noreferrer">Send it on WhatsApp instead</a>.</p>}</div>
      </form>
      <div><h2 className="h3">Other ways to reach us</h2>
        <p><a className="btn" href={waLink(c.s.wa, 'Hello Rekvell Technologies, I would like to start a project.')} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Chat on WhatsApp</a></p>
        <p><FaEnvelope aria-hidden="true" /> <a href={`mailto:${c.s.email}`}>{c.s.email}</a></p><p><FaLocationDot aria-hidden="true" /> Ilorin, Kwara State, Nigeria</p><Socials /></div>
    </div></section></>)
}
