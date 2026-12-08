import { useState } from 'react'
import { FAQS } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// Two-pane FAQ: questions on the left, the selected answer on the right.
export default function FAQ() {
  const [open, setOpen] = useState(0)
  const f = FAQS[open]
  return (
    <section id="faq" className="band band-soft">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-blue">Research FAQs</span>
          <h2 className="h2">Frequently asked questions.</h2>
          <p className="lead">
            Still unsure?{' '}
            <a href="#contact" className="link">
              Ask our research desk
            </a>
            .
          </p>
        </Reveal>
        <Reveal className="faq2">
          <div className="faq2-list" role="tablist" aria-label="Questions">
            {FAQS.map((x, i) => (
              <button
                key={x.q}
                type="button"
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={open === i}
                aria-controls="faq-panel"
                className={`faq2-q ${open === i ? 'is-open' : ''}`}
                onClick={() => setOpen(i)}
              >
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span>{x.q}</span>
                <Icon name="arrow" size={15} />
              </button>
            ))}
          </div>
          <div className="faq2-a" id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${open}`}>
            <p className="mono kicker-gold">Answer {String(open + 1).padStart(2, '0')}</p>
            <h3>{f.q}</h3>
            <p key={open}>{f.a}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
