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

        <span className="cs-label">Launching soon</span>

        <h1 className="cs-title">
          Our research is ready.
          <span>Our platform is almost here.</span>
        </h1>

        <div className="cs-line" />
        <small className="cs-foot">Research &middot; Clarity &middot; Conviction</small>
      </section>
    </main>
  )
}
