import { Link } from 'react-router-dom'
import usePage from '../usePage'
import PageHero from '../components/PageHero'
export default function NotFound() {
  usePage('Page not found', '', { noindex: true })
  return <PageHero title="Page not found"><p>The page you’re looking for doesn’t exist.</p><Link className="btn" to="/">Back to Home</Link></PageHero>
}
