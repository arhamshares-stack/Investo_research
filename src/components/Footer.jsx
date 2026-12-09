import { FIRM, NAV } from '../data.js'
import { Logo } from './Header.jsx'

const YEAR = new Date().getFullYear()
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
