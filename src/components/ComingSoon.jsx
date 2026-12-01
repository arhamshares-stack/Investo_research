import './ComingSoon.css'
import logoWhite from '../assets/arham-quant-logo-white.png'

export default function ComingSoon() {
  return (
    <main className="cs">
      <div className="cs-glow" aria-hidden="true" />
      <section className="cs-content">
        <img
          src={logoWhite}
          alt="Arham Quant - Research, Clarity, Conviction"
          className="cs-logo"
        />

        <span className="cs-label">Coming Soon</span>

        <h1 className="cs-title">
          Something thoughtful
          <span>is taking shape.</span>
        </h1>

        <p className="cs-text">
          We are building a smarter way to understand the markets.
          Our website will be launching soon.
        </p>

        <div className="cs-line" />
        <small className="cs-foot">Research &middot; Clarity &middot; Conviction</small>
      </section>
    </main>
  )
}
