import { JOURNEY } from '../data.js'
import { Reveal } from '../hooks.jsx'

// "How We Research": the approach (data first, then understanding) and the five research stages, in one section.
export default function Approach() {
  return (
    <section id="how-we-research" className="band band-soft">
      <div className="container">
        <div className="split">
          <Reveal className="split-l">
            <span className="badge badge-blue">Our Approach</span>
            <h2 className="h2 ap-h">Screen with data. Validate with understanding.</h2>
          </Reveal>
          <Reveal delay={80} className="split-r panel">
            <p className="body">
              Our process begins with data—quantitative research helps us measure, scan the investment universe,
              identify patterns, compare companies, and shortlist opportunities. Qualitative research then investigates
              the business behind the numbers—its competitive position, management, growth drivers, and risks—testing
              assumptions and challenging what the data appears to show.
            </p>
            <p className="panel-foot">
              Together, these research lenses support a structured, evidence-led investment view.
            </p>
          </Reveal>
        </div>

        <div id="research-process" className="ap-process">
          <Reveal className="ap-sub">
            <p className="mono kicker-green">Research Process</p>
            <h3 className="h3">From Screening to Conviction.</h3>
            <p className="body">Five stages. One disciplined research process. FORT at every step.</p>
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
