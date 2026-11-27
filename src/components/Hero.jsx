import { useScrollProgress } from '../hooks.jsx'
import Icon from './Icon.jsx'

/* Full-width hero: one centred column over an animated market line that sweeps
   across the whole section. The line is decorative, not market data. */
const LINE =
  'M0,520 C80,515 120,470 200,480 S320,430 400,445 S520,380 600,400 S720,330 800,350 S920,270 1000,290 S1120,210 1200,220 S1320,140 1400,120 L1440,110'

const NOT = ['Tips', 'Hype', 'Guesswork']

const WALLS = [
  { k: 'F', name: 'Fundamental', tone: 'cyan' },
  { k: 'O', name: 'Overview', tone: 'green' },
  { k: 'R', name: 'Risk', tone: 'orange' },
  { k: 'T', name: 'Trigger', tone: 'gold' },
]

const TICKER = [
  'Research first', 'Rule-based', 'Risk before return', 'Long-term thinking', 'Disciplined process',
  'Transparent', 'SEBI-registered', 'No tips, only research',
]

export default function Hero() {
  const sectionRef = useScrollProgress('exit')

  return (
    <section id="home" className="hero hero-full hero-c" ref={sectionRef}>
      <svg className="hf-bg" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hfFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#feb709" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#feb709" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hfStroke" x1="0" x2="1">
            <stop offset="0%" stopColor="#feb709" stopOpacity="0" />
            <stop offset="30%" stopColor="#feb709" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffd76a" />
          </linearGradient>
        </defs>
        <path className="hf-area" d={`${LINE} L1440,600 L0,600 Z`} fill="url(#hfFill)" />
        <path className="hf-line" d={LINE} stroke="url(#hfStroke)" pathLength="1" />
        <circle className="hf-dot" cx="1400" cy="120" r="6" />
        <circle className="hf-dot-ring" cx="1400" cy="120" r="6" />
      </svg>
      <div className="hf-grid" aria-hidden="true" />
      <div className="hc-halo" aria-hidden="true" />

      <div className="container hf-copy">
        <span className="pill">
          <Icon name="shield" size={15} /> SEBI-Registered Research Analyst
        </span>
        <h1>
          Invest with <span className="hl">research</span>, not noise.
        </h1>
        <ul className="hc-not" aria-label="What we don't do">
          {NOT.map((w) => (
            <li key={w}>
              <Icon name="x" size={13} /> No {w.toLowerCase()}
            </li>
          ))}
          <li className="hc-yes">
            <Icon name="check" size={13} /> Only research
          </li>
        </ul>
        <p className="lead">
          Disciplined, rule-based equity research. Every idea is tested against four walls of research before it
          reaches you, so you invest on evidence, not on noise.
        </p>
        <div className="hero-actions">
          <a href="#services" className="btn btn-gold">
            Explore services <Icon name="arrow" size={18} />
          </a>
          <a href="#framework" className="btn btn-outline-light">
            How we research
          </a>
        </div>
        <a href="#framework" className="hc-walls" aria-label="The FORT framework: Fundamental, Overview, Risk, Trigger">
          {WALLS.map((w, i) => (
            <span key={w.k} className={`hc-wall tone-${w.tone}`} style={{ '--n': i }}>
              <b>{w.k}</b>
              {w.name}
              {i < WALLS.length - 1 && <i className="hc-sep" aria-hidden="true" />}
            </span>
          ))}
        </a>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {TICKER.map((t) => (
                <em key={t}>
                  <i /> {t}
                </em>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
