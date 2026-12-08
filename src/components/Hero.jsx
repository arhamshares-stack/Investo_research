import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Scroll to a homepage section without touching the URL hash (the hash drives the page router).
const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
  return (
    <section id="home" className="hero band band-white">
      <div className="container">
        <Reveal className="hero-meta">
          <span className="mono">SEBI Registered Research Analyst · BSE Enlisted</span>
        </Reveal>
        <Reveal as="h1" delay={60} className="hero-h">
          Research. Clarity. <span>Conviction.</span>
        </Reveal>
        <Reveal delay={120} className="rule" aria-hidden="true" />
        <div className="hero-copy">
          <Reveal delay={160}>
            <p className="lead">Markets move on numbers, narratives, and expectations. We look beyond the noise.</p>
            <p className="body">
              At Arham Quant, quantitative precision meets fundamental research to uncover opportunities, assess risks,
              and identify what the market may be overlooking.
            </p>
            <p className="body">
              Our systematic, independent, evidence-led process turns complexity into clarity—and clarity into
              conviction.
            </p>
          </Reveal>
          <Reveal delay={220} className="hero-actions">
            <a href="#/products" className="btn btn-primary">
              Explore Strategies <Icon name="arrow" size={16} />
            </a>
            <a href="#how-we-research" className="btn btn-outline" onClick={jump('how-we-research')}>
              How We Research
            </a>
          </Reveal>
          <Reveal delay={260}>
            <p className="mono hero-note">Independent research. Evidence-led insights. Disciplined investment decisions.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
