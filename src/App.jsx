import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Approach, { Process } from './components/Approach.jsx'
import Research, { Discipline } from './components/Research.jsx'
import Compare from './components/Products.jsx'
import InvestorDesk from './components/InvestorDesk.jsx'
import ProductPage from './components/ProductPage.jsx'
import Matcher from './components/Matcher.jsx'
// Stock Score section is hidden for now — kept for future use.
// import Scorecard from './components/Scorecard.jsx'
import Contact from './components/Contact.jsx'
import UpNext from './components/UpNext.jsx'
import Footer from './components/Footer.jsx'
import Analyser from './components/Analyser.jsx'
import PortfolioCta from './components/PortfolioCta.jsx'

/* Tiny hash router.
   #/product/<id>, #/compare, #/matcher, #/desk/<tab> and #/analyser are pages;
   any other hash (e.g. #contact) is a homepage section. Old #/products links open the matrix. */
function readRoute() {
  const h = window.location.hash
  const product = (h.match(/^#\/product\/([\w-]+)/) || [])[1]
  if (product) return { page: 'product', id: product }
  if (/^#\/(compare|products)/.test(h)) return { page: 'compare' }
  const desk = h.match(/^#\/desk(?:\/([\w-]+))?/)
  if (desk) return { page: 'desk', tab: desk[1] || 'charter' }
  if (h.startsWith('#/matcher')) return { page: 'matcher' }
  if (h.startsWith('#/analyser')) return { page: 'analyser' }
  return { page: 'home' }
}

export default function App() {
  const [service, setService] = useState('')
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHash = () => {
      const r = readRoute()
      setRoute(r)
      if (r.page !== 'home') {
        window.scrollTo(0, 0)
      } else if (window.location.hash.length > 1) {
        // Wait for the homepage to render, then jump to the requested section.
        requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView())
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const { page } = route

  return (
    <>
      <Header />
      <main>
        {page === 'analyser' ? (
          <Analyser />
        ) : page === 'product' ? (
          <ProductPage id={route.id} onEnquire={setService} />
        ) : page === 'compare' ? (
          <Compare />
        ) : page === 'desk' ? (
          <InvestorDesk tab={route.tab} />
        ) : page === 'matcher' ? (
          <Matcher onEnquire={setService} />
        ) : (
          <>
            <Hero />
            <Approach />
            <Process />
            <Research />
            <Discipline />
            {/* Stock Score — hidden for now, kept for future use: <Scorecard … /> */}
            <UpNext
              label="Up Next · Research Products"
              title="SANKALP, EDGE & SHIFT"
              text="Explore dedicated pages for each of our three research products, or review them side by side in the Product Comparison Matrix."
              cta="Explore SANKALP"
              href="#/product/sankalp"
              items={[
                {
                  title: 'SANKALP · Monthly Compounders',
                  text: 'One fundamentally researched stock each month for long-term wealth compounding.',
                  href: '#/product/sankalp',
                  tone: 'green',
                },
                {
                  title: 'EDGE · Fundamentum Growth',
                  text: 'Up to 15 stocks combining fundamental strength with price momentum.',
                  href: '#/product/edge',
                  tone: 'navy',
                },
                {
                  title: 'SHIFT · Value & Contrarian',
                  text: 'Data-driven value and contrarian sector allocation through liquid ETFs.',
                  href: '#/product/alphashift',
                  tone: 'gold',
                },
                {
                  title: 'Product Comparison Matrix',
                  text: 'Compare all three research products side by side.',
                  href: '#/compare',
                  tone: 'teal',
                },
              ]}
            />
            <Contact service={service} onService={setService} />
          </>
        )}
      </main>
      {page !== 'analyser' && <Footer />}
      {page !== 'analyser' && <PortfolioCta />}
    </>
  )
}
