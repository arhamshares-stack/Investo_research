import { useEffect, useRef, useState } from 'react'
import { FIRM, QUIZ, QUIZ_DISCLAIMER, QUIZ_RESULTS } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import UpNext from './UpNext.jsx'

const CODES = ['A', 'B', 'C', 'D']
const ORDER = ['sankalp', 'edge', 'alphashift']

// Turn three answers into one product, or a combination of products.
function resolve(keys) {
  const singles = ORDER.filter((k) => keys.includes(k))
  const combos = keys.filter((k) => k === 'combo').length
  if (combos === 0 && singles.length === 1) return singles[0]
  if (combos === 0 && singles.length === 2) return singles.join('+')
  if (combos === 1 && singles.length === 1) {
    return { sankalp: 'sankalp+edge', edge: 'edge+alphashift', alphashift: 'sankalp+alphashift' }[singles[0]]
  }
  return 'all'
}

/* Find Your Perfect Product (#/matcher): three questions → a product or a combination. */
export default function Matcher({ onEnquire }) {
  const [answers, setAnswers] = useState({})
  const resultRef = useRef(null)
  const done = QUIZ.every((q) => answers[q.id] !== undefined)
  const count = Object.keys(answers).length
  const matchId = done ? resolve(QUIZ.map((q) => q.options[answers[q.id]].key)) : null
  const match = matchId && QUIZ_RESULTS[matchId]
  const single = matchId && ORDER.includes(matchId)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `Find Your Perfect Product · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [])

  // On small screens, bring the result into view once all three answers are in.
  useEffect(() => {
    if (matchId && window.innerWidth < 1024) {
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 140)
    }
  }, [matchId])

  return (
    <div className="mq">
      <section className="band band-white page-head">
        <div className="container">
          <Reveal>
            <p className="mono kicker-gold">Arham Quant · 3-Step Product Finder</p>
            <h1 className="h1">Find Your Perfect Product</h1>
            <p className="lead">
              Answer three questions to discover which Arham Quant research product—or combination of products—may align
              with your preferred investment style and portfolio objectives.
            </p>
            <a href="#/compare" className="link small-link">
              <Icon name="table" size={14} /> View Product Comparison Matrix
            </a>
          </Reveal>
        </div>
      </section>

      <section className="band band-soft">
        <div className="container">
          <Reveal className="mq-card">
            <div className="mq-top">
              <div>
                <p className="mono kicker-green">Interactive Alignment</p>
                <h2 className="h3">Find the research approach that aligns with your investment preferences.</h2>
              </div>
              {count > 0 && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setAnswers({})}>
                  <Icon name="rotate" size={14} /> Reset Quiz
                </button>
              )}
            </div>

            <div className="mq-prog">
              <span className="mono">Completion Progress</span>
              <span className="mono mq-count">
                {count} / {QUIZ.length}
              </span>
              <span className="mq-bar" aria-hidden="true">
                <i style={{ width: `${(count / QUIZ.length) * 100}%` }} />
              </span>
            </div>

            <div className="mq-qs">
              {QUIZ.map((q, qi) => (
                <fieldset key={q.id} className="mq-q">
                  <legend>
                    <span className="mono kicker-gold">
                      Question {qi + 1} of {QUIZ.length}
                    </span>
                    <span className="mq-q-h">{q.question}</span>
                  </legend>
                  {q.options.map((o, oi) => {
                    const on = answers[q.id] === oi
                    return (
                      <button
                        key={o.label}
                        type="button"
                        className={`mq-opt ${on ? 'is-on' : ''}`}
                        aria-pressed={on}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      >
                        <span className="mq-code mono">{CODES[oi]}</span>
                        <span>
                          <b>{o.label}</b>
                          <small>{o.detail}</small>
                        </span>
                      </button>
                    )
                  })}
                </fieldset>
              ))}
            </div>

            <div ref={resultRef} aria-live="polite">
              {match && (
                <div className="mq-result" key={matchId}>
                  <div className="mq-result-row">
                    <div>
                      <p className="mono kicker-gold">Your Product Match · {match.subtitle}</p>
                      <h3>{match.title}</h3>
                      <p>{match.text}</p>
                    </div>
                    <div className="mq-result-btns">
                      {single ? (
                        <a href={`#/product/${matchId}`} className="btn btn-ghost-dark">
                          Explore {match.title} <Icon name="arrow" size={15} />
                        </a>
                      ) : (
                        <a href="#/compare" className="btn btn-ghost-dark">
                          Compare in Matrix <Icon name="table" size={15} />
                        </a>
                      )}
                      <a href="#contact" className="btn btn-gold" onClick={() => onEnquire(match.title)}>
                        Enquire About {matchId === 'all' ? 'Combined Products' : match.title}{' '}
                        <Icon name="arrow" size={15} />
                      </a>
                    </div>
                  </div>
                  <p className="mq-disc">{QUIZ_DISCLAIMER}</p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <UpNext
        label="Up Next · Investor Desk"
        title="Investor Desk"
        text="Before you subscribe, review the SEBI Investor Charter, our disclosures and grievance process, or send a private research enquiry to our desk."
        cta="Open the Investor Desk"
        href="#/desk/charter"
        items={[
          {
            title: 'SEBI Investor Charter',
            text: 'Investor rights and duties, client terms and our regulatory details.',
            href: '#/desk/charter',
            tone: 'green',
          },
          {
            title: 'Disclosures & Grievances',
            text: 'What you get, what we don’t do, and how to raise a concern.',
            href: '#/desk/disclosures',
            tone: 'navy',
          },
          {
            title: 'Private research enquiry',
            text: 'Write directly to our research desk.',
            href: '#contact',
            tone: 'gold',
          },
        ]}
      />
    </div>
  )
}
