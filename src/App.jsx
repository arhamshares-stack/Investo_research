import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import Approach from './components/Approach.jsx'
import Services from './components/Services.jsx'
import Scorecard from './components/Scorecard.jsx'
import ProductPage from './components/ProductPage.jsx'
import { Deliverables, Expectations, Grievances } from './components/Sections.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Analyser from './components/Analyser.jsx'
import PortfolioCta from './components/PortfolioCta.jsx'
import { POPULAR } from './stocks.js'

const productFromHash = () => (window.location.hash.match(/^#\/product\/([\w-]+)/) || [])[1] || null
const analyserFromHash = () => window.location.hash.startsWith('#/analyser')
const toScorecard = () =>
  requestAnimationFrame(() => document.getElementById('scorecard')?.scrollIntoView({ behavior: 'smooth' }))

export default function App() {
  const [service, setService] = useState('')
  const [product, setProduct] = useState(productFromHash)
  const [analyser, setAnalyser] = useState(analyserFromHash)
  const [stock, setStock] = useState(POPULAR[0])
  const [missed, setMissed] = useState('')

  // `scroll` is true when the search happens outside the Stock Score section (e.g. the hero).
  const pickStock = (symbol, scroll) => {
    setStock(symbol)
    setMissed('')
    if (scroll) toScorecard()
  }
  const requestStock = (query, scroll) => {
    setMissed(query)
    setService(`Coverage request: ${query}`)
    if (scroll) toScorecard()
  }

  // Tiny hash router: #/product/<id> shows a product page; any other hash is a homepage section.
  useEffect(() => {
    const onHash = () => {
      const p = productFromHash()
      const a = analyserFromHash()
      setProduct(p)
      setAnalyser(a)
      if (a || p) window.scrollTo(0, 0)
      if (!p && !a && window.location.hash.length > 1) {
        // Wait for the homepage to render, then jump to the requested section.
        requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView())
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <Header />
      <main>
        {analyser ? (
          <Analyser />
        ) : product ? (
          <ProductPage id={product} onEnquire={setService} />
        ) : (
          <>
            <Hero onPick={(s) => pickStock(s, true)} onRequest={(q) => requestStock(q, true)} />
            <TrustStrip />
            <Approach />
            <Services onEnquire={setService} />
            <Scorecard symbol={stock} missed={missed} onPick={(s) => pickStock(s)} onRequest={(q) => requestStock(q)} />
            <Deliverables />
            <Expectations />
            <FAQ />
            <Grievances />
            <Contact service={service} onService={setService} />
          </>
        )}
      </main>
      {!analyser && <Footer />}
      {!analyser && <PortfolioCta />}
    </>
  )
}
