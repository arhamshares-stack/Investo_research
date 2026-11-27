import { FORT } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

/* Four FORT walls shown side by side, joined by arrow connectors. Hovering (or
   focusing) a card cross-fades to its six checks and passing condition. */
export default function Framework() {
  return (
    <section id="framework" className="section section-soft">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Process · The FORT Framework</span>
          <h2>Four walls every stock must pass</h2>
          <p>Every company clears all four research stages, in order. Hover over a wall to see what we check.</p>
        </Reveal>

        <div className="fort-grid">
          {FORT.map((f, i) => (
            <Reveal key={f.key} delay={i * 80} className={`fort-wall tone-${f.color}`}>
              <div className="fort-wall-inner" tabIndex={0}>
                <div className="fort-front">
                  <span className="fort-step">Stage {i + 1}</span>
                  <span className="fort-letter">{f.key}</span>
                  <h3>{f.name}</h3>
                  <p className="fort-q">{f.question}</p>
                  <p className="fort-sum">{f.summary}</p>
                  <span className="fort-hint">
                    Hover to see 6 checks <Icon name="arrow" size={14} />
                  </span>
                </div>
                <div className="fort-back">
                  <span className="fort-back-title">
                    <b>{f.key}</b> {f.name} · 6 checks
                  </span>
                  <ul>
                    {f.params.map((p, n) => (
                      <li key={p.name} title={p.criteria} style={{ '--n': n }}>
                        <Icon name="check" size={14} /> {p.name}
                      </li>
                    ))}
                  </ul>
                  <div className="fort-pass">
                    <Icon name="shield" size={16} />
                    <span>{f.pass}</span>
                  </div>
                </div>
              </div>
              {i < FORT.length - 1 && (
                <span className="fort-arrow" aria-hidden="true">
                  <Icon name="arrow" size={14} />
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
