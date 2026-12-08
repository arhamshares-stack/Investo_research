import { JOURNEY } from '../data.js'
import { Reveal } from '../hooks.jsx'

// "How We Research": what Arham Quant does, in one calm editorial block.
export default function Approach() {
  return (
    <section id="how-we-research" className="band band-soft">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-gold">How We Research</span>
          <h2 className="h2">A structured approach to equity research.</h2>
          <p className="lead">
            Arham Quant brings together quantitative research and models with qualitative fundamental research to
            evaluate businesses, understand their prospects, and identify the factors that may influence an investment
            view.
          </p>
        </Reveal>

        <Reveal className="rule rule-lg" aria-hidden="true" />

        <div className="split">
          <Reveal className="split-l">
            <p className="mono kicker-green">Our Approach</p>
            <h3 className="h3">Screen with data. Validate with understanding.</h3>
          </Reveal>
          <Reveal delay={80} className="split-r panel">
            <p className="body">
              Our process begins with data—quantitative research helps us measure, scan the investment universe,
              identify patterns, compare companies, and shortlist opportunities. Qualitative research then investigates
              the business behind the numbers—its competitive position, management, growth drivers, and risks—testing
              assumptions and challenging what the data appears to show.
            </p>
            <p className="panel-foot">Together, these research lenses support a structured, evidence-led investment view.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// "From Screening to Conviction": the five research stages.
export function Process() {
  return (
    <section id="research-process" className="band band-white">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-blue">Research Process</span>
          <h2 className="h2">From Screening to Conviction.</h2>
          <p className="lead">Five stages. One disciplined research process. FORT at every step.</p>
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
    </section>
  )
}
