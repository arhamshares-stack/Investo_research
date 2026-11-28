import Icon from './Icon.jsx'

/* Split hero: tagline-led copy on the left, an illustrative "insight → wealth"
   research card on the right. Nothing in the card is real market data. */

const WALLS = [
  { k: 'F', name: 'Fundamental', note: 'Business quality & numbers', tone: 'cyan' },
  { k: 'O', name: 'Overview', note: 'Sector, peers & management', tone: 'green' },
  { k: 'R', name: 'Risk', note: 'What could go wrong', tone: 'orange' },
  { k: 'T', name: 'Trigger', note: 'Why now, and at what price', tone: 'gold' },
]

const BARS = [22, 30, 27, 38, 35, 46, 52, 49, 61, 68, 74, 86]

const TICKER = [
  'Research Driven', 'Wealth Focused', 'Where Research Meets Returns', 'Insights Today', 'Wealth Tomorrow',
  'Intelligence Behind Every Investment', 'SEBI-Registered', 'Rule-based FORT process',
]

export default function Hero() {
  return (
    <section id="home" className="hero hx">
      <div className="hx-aurora" aria-hidden="true">
        <i className="a1" />
        <i className="a2" />
        <i className="a3" />
      </div>
      <div className="hx-dots" aria-hidden="true" />

      <div className="container hx-grid">
        <div className="hx-copy">
          <span className="pill">
            <Icon name="shield" size={15} /> SEBI-Registered Research Analyst
          </span>

          <p className="hx-kicker">
            Research Driven <span aria-hidden="true">•</span> Wealth Focused
          </p>

          <h1>
            Where research
            <br />
            meets <span className="hl">returns.</span>
          </h1>

          <p className="lead">
            <b>Intelligence behind every investment.</b> We do the deep, disciplined homework on every stock, so
            you can act with clarity instead of noise.
          </p>

          <div className="hero-actions">
            <a href="#services" className="btn btn-gold">
              Explore services <Icon name="arrow" size={18} />
            </a>
            <a href="#framework" className="btn btn-outline-light">
              How we research
            </a>
          </div>

          <ul className="hx-proof">
            <li>
              <Icon name="check" size={14} /> Rule-based FORT framework
            </li>
            <li>
              <Icon name="check" size={14} /> No tips, no hype
            </li>
            <li>
              <Icon name="check" size={14} /> Transparent reports
            </li>
          </ul>
        </div>

        <div className="hx-visual" aria-label="How an idea moves from research today to wealth tomorrow">
          <div className="hx-card">
            <div className="hx-card-head">
              <span className="hx-badge">
                <Icon name="report" size={16} />
              </span>
              <div>
                <strong>Research note</strong>
                <span>Every idea clears four walls</span>
              </div>
              <em className="hx-live">
                <i /> In review
              </em>
            </div>

            <ol className="hx-walls">
              {WALLS.map((w, i) => (
                <li key={w.k} className={`tone-${w.tone}`} style={{ '--n': i }}>
                  <b>{w.k}</b>
                  <span>
                    {w.name}
                    <small>{w.note}</small>
                  </span>
                  <Icon name="check" size={16} className="hx-tick" />
                </li>
              ))}
            </ol>

            <div className="hx-journey">
              <div className="hx-bars" aria-hidden="true">
                {BARS.map((h, i) => (
                  <i key={i} style={{ '--h': `${h}%`, '--n': i }} />
                ))}
              </div>
              <div className="hx-ends">
                <span>
                  <i className="d1" /> Insights today
                </span>
                <span>
                  Wealth tomorrow <i className="d2" />
                </span>
              </div>
            </div>
            <p className="hx-note">Illustration only. Not a performance claim.</p>
          </div>

          <div className="hx-chip c1">
            <Icon name="chart" size={16} /> Research driven
          </div>
          <div className="hx-chip c2">
            <Icon name="badge" size={16} /> Wealth focused
          </div>
        </div>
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
