import { Link } from 'react-router-dom'
import { useContent } from '../ContentContext'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
// Draft policy pages. Have them reviewed by a qualified adviser before relying on them,
// and update the date below whenever you change the text.
const UPDATED = '17 December 2026'
function Shell({ title, children }) {
  return (<><PageHero title={title}><p>Last updated: {UPDATED}</p></PageHero>
    <section className="sec"><div className="wrap legal">{children}</div></section></>)
}
export function Privacy() {
  const { c } = useContent()
  usePage('Privacy Policy', 'How Rekvell Technologies collects, uses and protects personal information.')
  const mail = <a href={`mailto:${c.s.email}`}>{c.s.email}</a>
  return (<Shell title="Privacy Policy">
    <p>Rekvell Technologies (“Rekvell”, “we”, “us”) is a technology company based in Ilorin, Kwara State, Nigeria. This policy explains what personal information we collect through this website and how we use it.</p>
    <h2>Information we collect</h2>
    <ul>
      <li><b>Enquiry form:</b> your name, email address, phone number, business name (optional), the service you are interested in and your message.</li>
      <li><b>WhatsApp, email and social media:</b> if you contact us on these channels, we receive the details you choose to share, under that platform’s own terms.</li>
      <li><b>Website usage:</b> if analytics is switched on, we may collect anonymous usage data such as pages viewed, device type and approximate location. Analytics may use cookies.</li>
    </ul>
    <h2>How we use it</h2>
    <ul>
      <li>To reply to your enquiry and prepare a quotation or proposal.</li>
      <li>To deliver, support and improve our services.</li>
      <li>To understand how the website is used and improve it.</li>
      <li>To protect the website from spam and misuse.</li>
    </ul>
    <p>We do not sell your personal information.</p>
    <h2>Where it is stored and who sees it</h2>
    <p>Enquiries are stored with our database provider, Supabase, and are visible only to Rekvell administrators. Our hosting provider (Vercel) and analytics provider (Google, if enabled) process technical data needed to run and measure the website. These providers may store data outside Nigeria.</p>
    <h2>How long we keep it</h2>
    <p>We keep enquiry details only as long as needed to respond, deliver work and keep business records. You can ask us to delete your details at any time.</p>
    <h2>Your rights</h2>
    <p>You may ask to access, correct or delete the personal information we hold about you, or object to how we use it. We aim to handle personal data in line with applicable Nigerian data protection law. To make a request, email {mail}.</p>
    <h2>Security</h2>
    <p>We use access controls and reputable providers to protect information. No online service can be guaranteed completely secure, so please avoid sending passwords or financial details through the enquiry form.</p>
    <h2>Children</h2>
    <p>Our services are for businesses and organisations. We do not knowingly collect information from children.</p>
    <h2>Changes</h2>
    <p>We may update this policy and will change the date above when we do. See also our <Link to="/terms">Terms of Service</Link>.</p>
    <h2>Contact</h2>
    <p>Rekvell Technologies, Ilorin, Kwara State, Nigeria. Email: {mail}.</p>
  </Shell>)
}
export function Terms() {
  const { c } = useContent()
  usePage('Terms of Service', 'The terms that apply to using the Rekvell Technologies website and engaging our services.')
  const mail = <a href={`mailto:${c.s.email}`}>{c.s.email}</a>
  return (<Shell title="Terms of Service">
    <p>These terms apply to your use of the Rekvell Technologies website and to our general approach to client work. Each project is governed by its own written agreement or accepted quotation, which prevails if it differs from these terms.</p>
    <h2>Using this website</h2>
    <p>You may browse and use the website for lawful purposes. Please do not misuse it, attempt to disrupt it, or submit false or harmful content through the enquiry form. The content, logo and design belong to Rekvell Technologies unless stated otherwise.</p>
    <h2>Our services</h2>
    <p>We provide web development, search engine optimization (SEO), paid advertising management and related digital solutions. Descriptions on this website are general and do not form an offer. Scope, deliverables, exclusions, price and timeline are confirmed in a written proposal before substantial work begins.</p>
    <h2>Quotations and payment</h2>
    <ul>
      <li>An agreed initial payment and any milestone schedule are due before or as work begins, as set out in the proposal.</li>
      <li>Advertising spend paid to platforms such as Google or Meta is separate from our management fee.</li>
      <li>Domain names, hosting and third-party subscriptions are charged separately unless the proposal says otherwise.</li>
    </ul>
    <h2>Client responsibilities</h2>
    <p>Clients are responsible for providing accurate information, content and timely feedback, and for having the right to use any materials they supply. Delays in these can affect timelines.</p>
    <h2>Ownership</h2>
    <p>Unless the written agreement says otherwise, ownership of the final delivered work transfers to the client once payment is complete. We keep the right to reuse general know-how and non-confidential components, and to show completed work in our portfolio unless the client asks us not to.</p>
    <h2>Results</h2>
    <p>We work to professional standards, but we cannot guarantee particular search rankings, advertising results, traffic or sales, because these depend on factors outside our control.</p>
    <h2>Third-party services</h2>
    <p>Projects may rely on third-party tools such as hosting, payment, email and advertising platforms. Their availability and terms are outside our control.</p>
    <h2>Limitation of liability</h2>
    <p>To the extent the law allows, Rekvell is not liable for indirect or consequential losses, and our total liability for a project is limited to the fees paid for that project.</p>
    <h2>Governing law</h2>
    <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
    <h2>Contact</h2>
    <p>Questions about these terms? Email {mail}. See also our <Link to="/privacy">Privacy Policy</Link>.</p>
  </Shell>)
}
