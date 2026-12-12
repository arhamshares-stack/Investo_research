import { JOURNEY } from '../data.js'
import { Reveal } from '../hooks.jsx'

// "How We Research": the approach (data first, then understanding) and the five research stages, in one section.
export default function Approach() {
  return (
    <section id="how-we-research" className="band band-soft">
      <div className="container">
        <div id="research-process" className="ap-process">
          <Reveal className="ap-sub">
            <span className="badge badge-blue">Our Approach</span>
            <h2 className="h2">Screen with data. Validate with understanding.</h2>
            <p className="lead">
              We start with data to scan the market, compare companies and shortlist ideas. Then qualitative research
              tests the business behind the numbers (its position, management, growth drivers and risks) for a
              structured, evidence-led investment view.
            </p>
          </Reveal>
          <ol className="stages">
            {JOURNEY.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className={`stage top-${s.tone}`}>
                <span className="stage-n mono">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="note-gold">FORT is applied throughout the process—not added as a final scorecard.</Reveal>
        </div>
      </div>
    </section>
  )
}
