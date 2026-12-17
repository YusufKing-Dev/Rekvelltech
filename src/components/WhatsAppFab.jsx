import { useLocation } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa6'
import { useContent } from '../ContentContext'
import { waLink } from '../content'
// Floating WhatsApp button. Hidden on the admin pages and when no number is set.
export default function WhatsAppFab() {
  const { c } = useContent()
  const { pathname } = useLocation()
  if (!c.s.wa || pathname.startsWith('/admin')) return null
  return (
    <a className="wafab" href={waLink(c.s.wa, 'Hello Rekvell Technologies, I would like to talk about a project.')} target="_blank" rel="noopener noreferrer" aria-label="Chat with Rekvell Technologies on WhatsApp">
      <FaWhatsapp aria-hidden="true" />
    </a>
  )
}
