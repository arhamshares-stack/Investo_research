import { useState } from 'react'
import { FAQS } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Compact two-pane FAQ: questions on the left, the selected answer on the right.
export default function FAQ() {
  const [open, setOpen] = useState(0)
  const f = FAQS[open]
  return (
    <section id="faq" className="section sec-fx sec-faq">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Still unsure? <a href="#contact" className="link">Ask us directly</a>. Our team is happy to help.</p>
        </Reveal>
        <Reveal className="faq2 card">
          <div className="faq2-list" role="tablist" aria-label="Questions">
            {FAQS.map((x, i) => (
              <button
                key={x.q}
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={open === i}
                aria-controls="faq-panel"
                className={`faq2-q ${open === i ? 'is-open' : ''}`}
                onClick={() => setOpen(i)}
              >
                <span>{x.q}</span>
                <Icon name="arrow" size={16} />
              </button>
            ))}
          </div>
          <div className="faq2-a" id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${open}`}>
            <span className="faq2-n">{String(open + 1).padStart(2, '0')}</span>
            <h3>{f.q}</h3>
            <p key={open}>{f.a}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
