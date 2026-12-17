import { FaTiktok, FaXTwitter, FaWhatsapp, FaTelegram, FaLinkedinIn } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { waLink } from '../content'
export default function Socials() {
  const { c } = useContent()
  const list = [['TikTok', c.s.tt, FaTiktok], ['X', c.s.x, FaXTwitter], ['WhatsApp', c.s.wa && waLink(c.s.wa), FaWhatsapp], ['Telegram', c.s.tg, FaTelegram], ['LinkedIn', c.s.li, FaLinkedinIn]].filter((x) => x[1])
  return <div className="soc">{list.map(([n, u, I]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer" aria-label={`Rekvell on ${n}`}><I aria-hidden="true" /></a>)}</div>
}
