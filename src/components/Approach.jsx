import { JOURNEY } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

// "How We Research": the approach (data first, then understanding) and the five research stages, on a warm ivory band
// so it reads as its own section between the hero and the FORT framework.
export default function Approach() {
  return (
    <section id="how-we-research" className="band band-ap ap">
      <div className="container">
        <div id="research-process" className="ap-process">
          <Reveal className="ap-sub">
            <span className="badge badge-gold">Our Approach</span>
            <h2 className="h2">
              Screen with data. <span>Validate with understanding.</span>
            </h2>
            <p className="lead">
              We start with data to scan the market, compare companies and shortlist ideas. Then qualitative research
              tests the business behind the numbers (its position, management, growth drivers and risks) for a
              structured, evidence-led investment view.
            </p>
          </Reveal>
          <ol className="stages">
            {JOURNEY.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className={`stage st-${s.tone}`}>
                <span className="stage-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="stage-tx">
                  <span className="stage-k">Step {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="ap-note">
            <Icon name="shield" size={18} />
            <span>FORT is applied throughout the process—not added as a final scorecard.</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
