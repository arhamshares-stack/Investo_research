import { APPROACH } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

const TONES = ['g', 'b', 'y', 't']

export default function Approach() {
  return (
    <section id="approach" className="section jr">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">The research journey</span>
          <h2>
            From a broad universe to a <span className="jr-hl">considered view</span>
          </h2>
          <p>Data finds the candidates; analysts decide what is worth your attention.</p>
        </Reveal>
        <ol className="jr-grid">
          <span className="jr-line" aria-hidden="true">
            <i />
          </span>
          {APPROACH.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 120} className={`jr-card jr-${TONES[i]}`}>
              <span className="jr-bg-n" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="jr-icon">
                <Icon name={a.icon} size={24} />
              </span>
              <span className="jr-step">Step 0{i + 1}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <span className="jr-bar" aria-hidden="true" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
