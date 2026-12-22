import { FIRM, NAV } from '../data.js'
import { Logo } from './Header.jsx'

const YEAR = new Date().getFullYear()

// Brand marks on a 24 × 24 grid, drawn in the footer's own colours (gold on hover).
function SocialMark({ id }) {
  if (id === 'instagram')
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5.2" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
      </svg>
    )
  if (id === 'facebook')
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d="M13.6 22v-8.2h2.8l.42-3.25H13.6V8.48c0-.94.27-1.58 1.62-1.58h1.72V4a23 23 0 0 0-2.5-.13c-2.48 0-4.18 1.51-4.18 4.3v2.38H7.45v3.25h2.81V22z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zM17.6 20.64h2.04L6.49 3.24H4.3z" />
    </svg>
  )
}
const [, PRODUCTS, DESK] = NAV

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo height={46} light />
            <p className="mono footer-tag">{FIRM.tagline}</p>
            <p>
              Independent SEBI-registered equity and ETF research combining quantitative research and models with
              analyst-led qualitative validation. Research only—no fund custody or trade execution.
            </p>
            <p className="mono footer-reg">
              SEBI RA: {FIRM.sebiReg} · BSE: {FIRM.bseEnlistment}
            </p>
            <div className="footer-addr">
              <b>{FIRM.registeredName}</b>
              <span>{FIRM.office}</span>
              <span className="mono">CIN: {FIRM.cin}</span>
            </div>
            <div className="footer-follow">
              <p className="footer-follow-h">Follow us</p>
              <ul className="footer-social" aria-label="Follow us">
                {FIRM.social.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`soc soc-${s.id}`}
                      aria-label={`${FIRM.brand} on ${s.label} (${s.handle})`}
                      title={`${s.label} · ${s.handle}`}
                    >
                      <SocialMark id={s.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-right">
            <div className="footer-links">
              <div>
                <h4 className="mono">{PRODUCTS.label}</h4>
                {PRODUCTS.items
                  .flatMap((it) => it.children || [it])
                  .map((it) => (
                    <a key={it.href} href={it.href}>
                      {it.label}
                    </a>
                  ))}
              </div>
              <div>
                <h4 className="mono">{DESK.label}</h4>
                {DESK.items.map((it) => (
                  <a key={it.href} href={it.href}>
                    {it.label}
                  </a>
                ))}
                <a href="#contact">Private research enquiry</a>
                <a href="https://scores.sebi.gov.in" target="_blank" rel="noreferrer">
                  SEBI SCORES
                </a>
                <a href="https://smartodr.in" target="_blank" rel="noreferrer">
                  SMART ODR
                </a>
              </div>
            </div>

            <div className="footer-warn">
              <p>
                <strong>Standard SEBI Statutory Warning:</strong> Investment in securities market are subject to market
                risks. Read all the related documents carefully before investing. Registration granted by SEBI and
                certification from NISM in no way guarantee performance of the intermediary or provide any assurance of
                returns to investors. We do not manage client funds or trading accounts. All illustrative views and
                ratings on this website are educational tools only.
              </p>
              <p className="footer-copy">
                © {YEAR} {FIRM.brand} ({FIRM.registeredName}). All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
