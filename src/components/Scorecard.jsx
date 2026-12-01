import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { DATA_AS_OF, FACTORS, POPULAR, STOCKS, band, pricePath, reportNotes, riskLevel, scoreStock } from '../stocks.js'
import { Reveal, useCountUp, useInView, useScrollProgress } from '../hooks.jsx'
import { useUser } from '../auth.js'
import StockSearch from './StockSearch.jsx'
import LoginModal from './LoginModal.jsx'
import Icon from './Icon.jsx'

const sign = (v) => (v > 0 ? `+${v}` : `${v}`)

function useWidth() {
  const ref = useRef(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, w]
}

/* ── Decorative candlestick trend that draws itself as the section scrolls ── */
const BG = Array.from({ length: 36 }, (_, i) => ({
  x: 20 + i * 40,
  y: 760 - i * 17 + Math.sin(i * 0.8) * 28 + Math.sin(i * 0.31 + 1) * 40,
}))
const BG_LINE = BG.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y.toFixed(1)}`).join('')
const BG_LINE2 = BG.map((p, i) => `${i ? 'L' : 'M'}${p.x},${(p.y + 90 + Math.sin(i * 0.5) * 30).toFixed(1)}`).join('')

function TrendBackdrop() {
  return (
    <div className="sc-bg" aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="scBgLine" x1="0" x2="1">
            <stop offset="0" style={{ stopColor: 'var(--royal)' }} />
            <stop offset="0.6" style={{ stopColor: 'var(--green)' }} />
            <stop offset="1" style={{ stopColor: 'var(--lime)' }} />
          </linearGradient>
        </defs>
        {[180, 360, 540, 720].map((y) => (
          <line key={y} x1="0" x2="1440" y1={y} y2={y} className="sc-bg-grid" />
        ))}
        {BG.slice(1).map((p, i) => {
          const prev = BG[i].y
          const up = p.y < prev
          const top = Math.min(prev, p.y)
          const h = Math.max(6, Math.abs(prev - p.y))
          const wick = 10 + ((i * 7) % 13)
          return (
            <g key={p.x} className={`sc-candle ${up ? 'up' : 'down'}`} style={{ '--t': (p.x / 1440).toFixed(3) }}>
              <line x1={p.x} x2={p.x} y1={top - wick} y2={top + h + wick} />
              <rect x={p.x - 7} y={top} width="14" height={h} rx="2" />
            </g>
          )
        })}
        <path d={BG_LINE2} pathLength="1" className="sc-bg-line l2" />
        <path d={BG_LINE} pathLength="1" className="sc-bg-line l1" stroke="url(#scBgLine)" />
      </svg>
    </div>
  )
}

/* ── Indicative 1-year price chart ─────────────────────────────────────── */
const H = 236
const PAD = { t: 14, r: 64, b: 28, l: 6 }

function PriceChart({ stock }) {
  const id = useId().replace(/:/g, '')
  const [plotRef, measured] = useWidth()
  const { pts, start, end, high, iHigh } = useMemo(() => pricePath(stock), [stock])
  const W = Math.max(measured || 520, 260)
  const lo = Math.min(...pts) * 0.97
  const hi = high * 1.05
  const n = pts.length - 1
  const x = (i) => PAD.l + (i / n) * (W - PAD.l - PAD.r)
  const y = (v) => PAD.t + (1 - (v - lo) / (hi - lo)) * (H - PAD.t - PAD.b)
  const line = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('')
  const area = `${line}L${x(n)},${H - PAD.b}L${x(0)},${H - PAD.b}Z`

  const highTop = y(high * 1.015)
  const highBot = y(high * 0.975)
  const baseY = y(start)
  const tight = Math.abs(baseY - highBot) < 30
  const up = end >= start

  return (
    <div className="pc" ref={plotRef}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Indicative one-year trend: ${sign(stock.ret1y)}% over the year, ${stock.offHigh}% below the 52-week high`}>
        <defs>
          <linearGradient id={`${id}a`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--chart)', stopOpacity: 0.28 }} />
            <stop offset="1" style={{ stopColor: 'var(--chart)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={PAD.l} x2={W - PAD.r} y1={PAD.t + f * (H - PAD.t - PAD.b)} y2={PAD.t + f * (H - PAD.t - PAD.b)} className="pc-grid" />
        ))}

        {/* 52-week high zone */}
        <rect className="pc-zone hi" x={PAD.l} y={highTop} width={W - PAD.l - PAD.r} height={highBot - highTop} rx="4" />
        <text className="pc-zlabel hi" x={PAD.l + 8} y={highTop - 5}>
          52-week high zone
        </text>

        {/* Year-ago level */}
        <line className="pc-base" x1={PAD.l} x2={W - PAD.r} y1={baseY} y2={baseY} />
        <text className="pc-zlabel base" x={PAD.l + 8} y={tight ? baseY + 15 : baseY - 6}>
          Level a year ago
        </text>

        <path d={area} fill={`url(#${id}a)`} className="pc-area" />
        <path d={line} pathLength="1" className="pc-line" />

        <circle cx={x(iHigh)} cy={y(high)} r="4.5" className="pc-pt hi" />

        <g className="pc-now">
          <circle cx={x(n)} cy={y(end)} r="12" className="pc-pulse" />
          <circle cx={x(n)} cy={y(end)} r="5.5" className="pc-pt now" />
          <g transform={`translate(${x(n) + 10}, ${Math.min(Math.max(y(end), PAD.t + 12), H - PAD.b - 12)})`}>
            <rect x="0" y="-12" width="50" height="24" rx="12" className={`pc-chip ${up ? 'up' : 'down'}`} />
            <text x="25" y="4" textAnchor="middle" className="pc-chip-t">
              {sign(stock.ret1y)}%
            </text>
          </g>
        </g>

        <text className="pc-axis" x={PAD.l} y={H - 8}>
          12m ago
        </text>
        <text className="pc-axis" x={(PAD.l + W - PAD.r) / 2} y={H - 8} textAnchor="middle">
          6m
        </text>
        <text className="pc-axis" x={W - PAD.r} y={H - 8} textAnchor="end">
          Now
        </text>
      </svg>
    </div>
  )
}

function FactorBar({ f, data, start }) {
  return (
    <li className={`rp-fx band-${band(data.score).tone}`} title={`${f.weight}% weight · ${f.hint}`}>
      <div className="rp-fx-top">
        <span className="rp-letter">{f.name[0]}</span>
        <span className="rp-fx-name">{f.name}</span>
        <b>{data.score}</b>
      </div>
      <div className="rp-track">
        <span style={{ width: start ? `${data.score}%` : 0 }} />
      </div>
      <small>{data.metrics.map(([k, v]) => `${k} ${v}`).join(' · ')}</small>
    </li>
  )
}

const crore = (v) => (v == null ? 'n/a' : `₹${v.toLocaleString('en-IN')} Cr`)
const growth = (now, then) => (now > 0 && then > 0 ? `${sign(Math.round((now / then - 1) * 1000) / 10)}%` : '–')

/* The reported numbers behind the score, so every rating can be traced back to the accounts. */
function Financials({ stock }) {
  const rows = [
    ['Revenue', stock.revenue],
    ['Net profit', stock.profit],
  ]
  return (
    <section className="rp-panel rp-fin">
      <div className="rp-chart-head">
        <h4>Reported financials</h4>
        <span className="rp-flag">Last 2 financial years</span>
      </div>
      <div className="rp-fin-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">₹ crore</th>
              {stock.fy.map((y) => (
                <th scope="col" key={y}>
                  {y}
                </th>
              ))}
              <th scope="col">Latest YoY</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, v]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {v.map((n, i) => (
                  <td key={i} className={n < 0 ? 'neg' : ''}>
                    {crore(n)}
                  </td>
                ))}
                <td>{growth(v[2], v[1])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rp-foot">
        Consolidated figures. ROE, {stock.fin ? 'ROA and capital ratio' : 'ROCE, debt and interest cover'} use the{' '}
        {stock.fy[2]} accounts; growth rates compare {stock.fy[2]} with {stock.fy[0]}.
      </p>
    </section>
  )
}

function Report({ stock }) {
  const result = useMemo(() => scoreStock(stock), [stock])
  const notes = useMemo(() => reportNotes(stock), [stock])
  const risk = riskLevel(result)
  const [ref, inView] = useInView(0.15)
  const chartRef = useScrollProgress()
  const total = useCountUp(result.total, inView, 900)
  const sorted = [...FACTORS].sort((a, b) => result.factors[b.key].score - result.factors[a.key].score)

  return (
    <article className="rp" ref={ref}>
      <header className="rp-head">
        <div>
          <span className="tag">{stock.sector}</span>
          <h3>{stock.name}</h3>
          <p className="muted">
            NSE: {stock.symbol} · Strongest on <b>{sorted[0].name.toLowerCase()}</b>, weakest on{' '}
            <b>{sorted[sorted.length - 1].name.toLowerCase()}</b>
          </p>
        </div>
        <div className={`rp-total band-${result.band.tone}`}>
          <span>Stock score</span>
          <strong>
            {total}
            <small>/100</small>
          </strong>
          <em className="sc-band">{result.band.label}</em>
        </div>
      </header>

      <div className="rp-grid">
        <section className="rp-panel rp-scores">
          <h4>Factor scores</h4>
          <ul>
            {FACTORS.map((f) => (
              <FactorBar key={f.key} f={f} data={result.factors[f.key]} start={inView} />
            ))}
          </ul>
        </section>

        <section className="rp-panel rp-chart" ref={chartRef}>
          <div className="rp-chart-head">
            <h4>1-year price trend</h4>
            <span className="rp-flag">Indicative path</span>
          </div>
          <PriceChart stock={stock} />
          <p className="rp-foot">Sketched from the 1-year return and distance from the 52-week high, not daily prices.</p>
        </section>

        <div className="rp-stats">
          <div className="rp-stat">
            <span>Risk rating</span>
            <strong>{risk.label}</strong>
            <div className="rp-meter" data-n={risk.n}>
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="rp-stat">
            <span>Valuation</span>
            <strong>{stock.pe ? `${stock.pe}x P/E` : 'n/a'}</strong>
            <small>{stock.pe ? `Peer median ${stock.sectorPe}x` : 'Loss-making, P/E not meaningful'}</small>
          </div>
          <div className="rp-stat">
            <span>1-year return</span>
            <strong>{sign(stock.ret1y)}%</strong>
            <small>{stock.offHigh}% below 52-week high</small>
          </div>
          <div className="rp-stat">
            <span>Promoter holding</span>
            <strong>{stock.promoter >= 1 ? `${stock.promoter}%` : 'Professionally run'}</strong>
            <small>Last price ₹{stock.price.toLocaleString('en-IN')}</small>
          </div>
        </div>
      </div>

      <Financials stock={stock} />

      <div className="rp-notes">
        <section className="rp-panel rp-note good">
          <h4>
            <Icon name="check" size={18} /> What’s working
          </h4>
          <ul>
            {notes.good.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
        <section className="rp-panel rp-note watch">
          <h4>
            <Icon name="alert" size={18} /> What to watch
          </h4>
          <ul>
            {notes.watch.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  )
}

export default function Scorecard({ symbol, onPick, onRequest, missed }) {
  const stock = STOCKS.find((s) => s.symbol === symbol)
  const sectionRef = useScrollProgress()
  const user = useUser()
  const [login, setLogin] = useState(false)
  const pending = useRef(null)
  const closeLogin = useCallback(() => {
    pending.current = null
    setLogin(false)
  }, [])
  // Stock search is for logged-in visitors: anything else opens the "please log in" popup,
  // then carries on with what the visitor was trying to do.
  const gate = (action) => {
    if (user) return action?.()
    pending.current = action
    setLogin(true)
  }

  return (
    <section id="scorecard" className="section section-sky sc-section" ref={sectionRef}>
      <TrendBackdrop />
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Stock Score</span>
          <h2>Search a stock. See how it scores.</h2>
          <p>
            {STOCKS.length} NSE stocks, each rated 0–100 on five factors our analysts use to shortlist ideas, built from
            the company’s last two years of reported financials. Search by company name or NSE symbol.
          </p>
        </Reveal>

        <Reveal className="sc-search">
          <StockSearch onPick={onPick} onMiss={onRequest} locked={!user} onLocked={() => gate()} />
          <div className="sc-popular">
            <span>Popular:</span>
            {POPULAR.map((p) => (
              <button key={p} className={`chip ${p === symbol ? 'is-active' : ''}`} onClick={() => gate(() => onPick(p))}>
                {p}
              </button>
            ))}
          </div>
        </Reveal>

        <LoginModal
          open={login}
          onClose={closeLogin}
          icon="search"
          title="Please log in to search stocks"
          subtitle={`Get the Arham Quant score for ${STOCKS.length} NSE stocks, built from each company's last two years of reported financials.`}
          stats={[
            [String(STOCKS.length), 'stocks scored'],
            ['5', 'factors'],
            ['2 yrs', 'of financials'],
          ]}
          source="Stock search"
          cta="Search stocks"
          onSignedIn={() => {
            const next = pending.current
            pending.current = null
            setLogin(false)
            next?.()
          }}
        />

        {missed && (
          <div className="sc-miss" role="status">
            <Icon name="alert" size={18} />
            <span>
              <b>“{missed}”</b> isn’t in our scored universe yet.
            </span>
            <a href="#contact" className="link">
              Request coverage <Icon name="arrow" size={14} />
            </a>
          </div>
        )}

        {stock && <Report stock={stock} key={stock.symbol} />}

        <p className="sc-note">
          <Icon name="alert" size={15} />
          <span>
            {DATA_AS_OF}. Scores are generated by a rules-based model from reported financials and price data. They
            are a research screen, not a recommendation to buy, sell or hold any security. Please read the full
            disclaimer below.
          </span>
        </p>
      </div>
    </section>
  )
}
