import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Scroll to a homepage section without touching the URL hash (the hash drives the page router).
const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Very light backdrop: a faint chart grid with a rising price line, purely decorative. */}
      <svg className="hero-bg" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" />
          </pattern>
        </defs>
        <rect className="hero-grid" width="1440" height="640" fill="url(#hero-grid)" />
        <polyline
          className="hero-line"
          points="0,520 120,500 210,512 300,470 390,482 480,430 570,446 660,392 750,408 840,350 930,366 1020,300 1110,318 1200,252 1290,270 1440,196"
        />
        <g className="hero-bars">
          {[150, 330, 510, 690, 870, 1050, 1230, 1380].map((x, i) => (
            <rect key={x} x={x} y={600 - (i + 2) * 14} width="22" height={(i + 2) * 14} rx="3" />
          ))}
        </g>
      </svg>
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
            <a href="#/compare" className="btn btn-primary">
              Explore Strategies <Icon name="arrow" size={16} />
            </a>
            <a href="#how-we-research" className="btn btn-outline" onClick={jump('how-we-research')}>
              How We Research
            </a>
          </Reveal>
          <Reveal delay={260}>
            <p className="mono hero-note">
              Independent research. Evidence-led insights. Disciplined investment decisions.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
