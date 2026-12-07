import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import Approach from './components/Approach.jsx'
import Services from './components/Services.jsx'
// Stock Score section is hidden for now — kept for future use.
// import Scorecard from './components/Scorecard.jsx'
import Research from './components/Research.jsx'
import ProductPage from './components/ProductPage.jsx'
// Grievances ("A clear path to resolution") is hidden for now — re-add it to this import to restore.
import { Deliverables, Expectations } from './components/Sections.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Analyser from './components/Analyser.jsx'
import PortfolioCta from './components/PortfolioCta.jsx'
// import { POPULAR } from './stocks.js' // used by the Stock Score section

const productFromHash = () => (window.location.hash.match(/^#\/product\/([\w-]+)/) || [])[1] || null
const analyserFromHash = () => window.location.hash.startsWith('#/analyser')
const productsFromHash = () => /^#\/products\/?$/.test(window.location.hash)
export default function App() {
  const [service, setService] = useState('')
  const [product, setProduct] = useState(productFromHash)
  const [analyser, setAnalyser] = useState(analyserFromHash)
  const [products, setProducts] = useState(productsFromHash)

  // Stock Score state — hidden for now, kept for future use.
  // const [stock, setStock] = useState(POPULAR[0])
  // const [missed, setMissed] = useState('')
  // const pickStock = (symbol) => {
  //   setStock(symbol)
  //   setMissed('')
  // }
  // const requestStock = (query) => {
  //   setMissed(query)
  //   setService(`Coverage request: ${query}`)
  // }

  // Tiny hash router: #/product/<id> shows a product page; any other hash is a homepage section.
  useEffect(() => {
    const onHash = () => {
      const p = productFromHash()
      const a = analyserFromHash()
      const ps = productsFromHash()
      setProduct(p)
      setAnalyser(a)
      setProducts(ps)
      if (a || p || ps) window.scrollTo(0, 0)
      if (!p && !a && !ps && window.location.hash.length > 1) {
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
        ) : products ? (
          <>
            <Services onEnquire={setService} page />
            <Contact service={service} onService={setService} />
          </>
        ) : (
          <>
            <Hero />
            <TrustStrip />
            <Approach />
            {/* Products moved to their own page: #/products */}
            <Research />
            {/* Stock Score — hidden for now, kept for future use:
            <Scorecard symbol={stock} missed={missed} onPick={pickStock} onRequest={requestStock} /> */}
            <Deliverables />
            <Expectations />
            <FAQ />
            {/* "A clear path to resolution" — hidden for now:
            <Grievances /> */}
            <Contact service={service} onService={setService} />
          </>
        )}
      </main>
      {!analyser && <Footer />}
      {!analyser && <PortfolioCta />}
    </>
  )
}
