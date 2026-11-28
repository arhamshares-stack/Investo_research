import { FACTORS, STOCKS } from '../stocks.js'
import { FIRM } from '../data.js'
import mark from '../assets/mark.png'
import StockSearch from './StockSearch.jsx'
import Icon from './Icon.jsx'

export default function Hero({ onPick, onRequest }) {
  return (
    <section id="home" className="hero">
      <img src={mark} alt="" className="hero-mark" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <i className="pill-dot" /> Quant-driven equity research
          </span>
          <h1>
            Research that <span className="hl">earns trust.</span>
          </h1>
          <p className="lead">
            {FIRM.brand} pairs rules-based quantitative screening with hands-on analyst research. Every idea comes with
            the numbers, the reasoning and the risks, laid out clearly.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Explore strategies <Icon name="arrow" size={18} />
            </a>
            <a href="#approach" className="btn btn-ghost">
              How we research
            </a>
          </div>
          <ul className="hero-proof">
            <li>
              <Icon name="check" size={15} /> Rule-based process
            </li>
            <li>
              <Icon name="check" size={15} /> No tips, no hype
            </li>
            <li>
              <Icon name="check" size={15} /> Clear entry & exit rules
            </li>
          </ul>
        </div>

        <div className="hero-panel">
          <div className="hp-head">
            <span className="hp-badge">
              <Icon name="chart" size={18} />
            </span>
            <div>
              <strong>Score any stock</strong>
              <span>{STOCKS.length} large & mid caps · rated 0–100</span>
            </div>
          </div>
          <StockSearch size="md" onPick={onPick} onMiss={onRequest} placeholder="Try Reliance, ITC, BEL…" />
          <ul className="hp-factors">
            {FACTORS.map((f, i) => (
              <li key={f.key} style={{ '--i': i }}>
                <Icon name={f.icon} size={16} />
                <span>{f.name}</span>
                <i style={{ '--w': `${f.weight * 4}%` }} />
                <small>{f.weight}%</small>
              </li>
            ))}
          </ul>
          <p className="hp-note">Five factors, weighted into one score. A research screen, not a recommendation.</p>
        </div>
      </div>
    </section>
  )
}
