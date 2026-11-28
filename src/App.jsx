import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustStrip from './components/TrustStrip.jsx'
import Calculator from './components/Calculator.jsx'
import Framework from './components/Framework.jsx'
import Services from './components/Services.jsx'
import SampleReport from './components/SampleReport.jsx'
import ProductPage from './components/ProductPage.jsx'
import { Deliverables, Expectations, Grievances } from './components/Sections.jsx'
import FAQ from './components/FAQ.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Analyser from './components/Analyser.jsx'
import PortfolioCta from './components/PortfolioCta.jsx'
import './App.css'
import './v2.css'
import './v3.css'
import './v4.css'
import './v5.css'
import './v6.css'
import './v7.css'
import './v8.css'

const productFromHash = () => (window.location.hash.match(/^#\/product\/([\w-]+)/) || [])[1] || null
const analyserFromHash = () => window.location.hash.startsWith('#/analyser')

export default function App() {
  const [service, setService] = useState('')
  const [product, setProduct] = useState(productFromHash)
  const [analyser, setAnalyser] = useState(analyserFromHash)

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
          <>
            <ProductPage id={product} onEnquire={setService} />
          </>
        ) : (
          <>
            <Hero />
            <TrustStrip />
            <Framework />
            <Services onEnquire={setService} />
            <SampleReport />
            <Calculator />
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
