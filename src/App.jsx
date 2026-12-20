import { Component, Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Loader from './components/Loader'
import Header from './components/Header'
import Footer from './components/Footer'
import Seo from './components/Seo'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import Solutions from './pages/Solutions'
import Work from './pages/Work'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import ServicePage from './pages/ServicePage'
import NotFound from './pages/NotFound'
import CaseStudy from './pages/CaseStudy'
import Blog from './pages/Blog'
import Post from './pages/Post'
import { Privacy, Terms } from './pages/Legal'
import WhatsAppFab from './components/WhatsAppFab'
// The admin is only for the site owner, so it loads as a separate file and visitors never download it.
const Admin = lazy(() => import('./pages/Admin'))
class Boundary extends Component {
  state = { err: null }
  static getDerivedStateFromError(err) { return { err } }
  render() {
    if (!this.state.err) return this.props.children
    return <section className="sec"><div className="wrap"><h2>Something went wrong</h2><p>Please reload the page. If it keeps happening, contact us.</p><pre style={{ whiteSpace: 'pre-wrap', color: '#C0261B' }}>{String(this.state.err.message || this.state.err)}</pre></div></section>
  }
}
export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (el) { const t = setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); return () => clearTimeout(t) }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return (
    <>
      <Seo />
      <Loader />
      <Header />
      <main>
        <Boundary key={pathname}>
          <Routes>
            <Route path="/" element={<Home />} /><Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} /><Route path="/services/:slug" element={<ServicePage />} /><Route path="/products" element={<Products />} /><Route path="/solutions" element={<Solutions />} />
            <Route path="/work" element={<Work />} /><Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/blog" element={<Blog />} /><Route path="/blog/:slug" element={<Post />} />
            <Route path="/privacy" element={<Privacy />} /><Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} /><Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Boundary>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}