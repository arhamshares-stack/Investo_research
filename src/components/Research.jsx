import { FORT } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

const TONES = ['g', 'b', 'y', 't']

// "How We Research": FORT dimensions as sticky cards that stack on scroll.
export default function Research() {
  return (
    <section id="research" className="section section-soft rs">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">The FORT framework</span>
          <h2>Screen with data. Validate with understanding.</h2>
          <p>
            Four dimensions, one consistent checklist. Each is examined quantitatively and qualitatively, so the key
            questions stay the same whoever does the research.
          </p>
        </Reveal>

        <div className="stack">
          {FORT.map((f, i) => (
            <article key={f.letter} className={`stack-card st-${TONES[i]}`} style={{ '--i': i }}>
              <div className="st-main">
                <span className="st-count">
                  {f.name} <b>0{i + 1} / 04</b>
                </span>
                <h3>{f.q}</h3>
                <div className="st-cols">
                  {[
                    ['Quantitative', f.quant],
                    ['Qualitative', f.qual],
                  ].map(([k, c]) => (
                    <div key={k}>
                      <h4>
                        {k} · <em>{c.label}</em>
                      </h4>
                      <ul>
                        {c.items.map((t) => (
                          <li key={t}>
                            <Icon name="check" size={15} /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {f.note && <p className="st-note">{f.note}</p>}
              </div>
              <div className="st-art" aria-hidden="true">
                <span className="st-ring r1" />
                <span className="st-ring r2" />
                <span className="st-letter">{f.letter}</span>
                <span className="st-name">{f.name}</span>
                <span className="st-sub">{f.sub}</span>
              </div>
            </article>
          ))}
        </div>

        <Reveal className="rs-principle">
          <h3>FORT is our research discipline, not a shortcut to an investment decision.</h3>
          <p>
            Quantitative analysis helps us <strong>measure and screen</strong>. Qualitative research helps us{' '}
            <strong>interpret and validate</strong>. Markets and narratives will change; the discipline behind our
            research should not.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
