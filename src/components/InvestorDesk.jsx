import { useEffect, useMemo, useState } from 'react'
import {
  COMPLAINT_ANNUAL,
  COMPLAINT_MONTH,
  COMPLAINT_MONTHLY,
  DISCLOSURES,
  FAQ_CATS,
  FAQS,
  FIRM,
  INVESTOR_CHARTER,
  MITC,
} from '../data.js'
import { Reveal } from '../hooks.jsx'
import { CopyRow } from './Contact.jsx'
import Icon from './Icon.jsx'
import { DeliverableCards, ExpectCards } from './Sections.jsx'
import UpNext from './UpNext.jsx'

const TABS = [
  { id: 'charter', label: 'SEBI Investor Charter', short: 'Charter', icon: 'fileCheck' },
  { id: 'disclosures', label: 'Disclosures & Grievances', short: 'Disclosures', icon: 'scale' },
  { id: 'faqs', label: 'Research FAQs', short: 'FAQs', icon: 'help' },
]

const LEDGER = [
  ['Brand / trade name', FIRM.brand],
  ['Registered entity name', FIRM.registeredName],
  ['Corporate Identity Number (CIN)', FIRM.cin],
  ['SEBI registration no.', FIRM.sebiReg],
  ['SEBI registration status', FIRM.registrationStatus],
  ['BSE enlistment no.', FIRM.bseEnlistment],
  ['Registered office', FIRM.office],
  ['Research desk email', FIRM.email],
  ['Telephone / desk hours', `${FIRM.phone} · ${FIRM.hours}`],
  ['Compliance officer', FIRM.complianceOfficer],
  ['Principal officer', FIRM.principalOfficer],
  ['Grievance redressal desk', FIRM.grievance],
]

// Scroll within the page without touching the URL hash (the hash drives the page router).
const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function SecHead({ badge, tone = 'blue', title, text, children }) {
  return (
    <div className="dk-sec-head">
      <div>
        <span className={`badge badge-${tone}`}>{badge}</span>
        <h2 className="h3">{title}</h2>
        {text && <p className="dk-sec-text">{text}</p>}
      </div>
      {children}
    </div>
  )
}

/* ── Tab 1: SEBI Investor Charter ─────────────────────────── */
function Charter() {
  const [open, setOpen] = useState(() => MITC.map((m) => m.title))
  const allOpen = open.length === MITC.length
  const toggle = (t) => setOpen((o) => (o.includes(t) ? o.filter((x) => x !== t) : [...o, t]))

  return (
    <>
      <div className="dk-charter">
        <Reveal className="dk-card">
          <span className="badge badge-blue">SEBI Annexure-A · Investor Charter</span>
          <p className="mono dk-vision-k">Vision</p>
          <h2 className="dk-vision">{INVESTOR_CHARTER.vision}</h2>
          <p className="dk-mission">
            <b>Mission.</b> {INVESTOR_CHARTER.mission}
          </p>

          <h3 className="dk-h">Business transacted by the Research Analyst</h3>
          <ul className="dk-checks">
            {INVESTOR_CHARTER.business.map((t) => (
              <li key={t}>
                <Icon name="checkCircle" size={16} /> {t}
              </li>
            ))}
          </ul>

          <div className="dk-dd">
            <div className="dk-do">
              <p className="mono">Investor do’s</p>
              <ul>
                {INVESTOR_CHARTER.dos.map((t) => (
                  <li key={t}>
                    <Icon name="check" size={15} /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="dk-dont">
              <p className="mono">Investor don’ts</p>
              <ul>
                {INVESTOR_CHARTER.donts.map((t) => (
                  <li key={t}>
                    <Icon name="x" size={15} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="dk-card dk-ledger">
          <span className="badge badge-gold">Statutory identification</span>
          <h2 className="dk-card-h">Regulatory ledger</h2>
          <p className="dk-sec-text">Every detail can be copied, so you can verify it on the SEBI and BSE websites.</p>
          <div className="dk-ledger-rows">
            {LEDGER.map(([k, v]) => (
              <CopyRow key={k} label={k} value={v} />
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal className="dk-card dk-mitc">
        <SecHead
          badge="SEBI mandatory client terms"
          tone="green"
          title="Most Important Terms & Conditions (MITC)"
          text="The terms that govern our research service: what we provide, how fees work, market risk, and KYC before onboarding."
        >
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setOpen(allOpen ? [] : MITC.map((m) => m.title))}
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </SecHead>
        <div className="dk-mitc-grid">
          {MITC.map((m, i) => {
            const isOpen = open.includes(m.title)
            return (
              <div key={m.title} className={`dk-acc acc-${m.tone} ${isOpen ? 'is-open' : ''}`}>
                <button type="button" aria-expanded={isOpen} onClick={() => toggle(m.title)}>
                  <span className="mono dk-acc-n">0{i + 1}</span>
                  <span className="dk-acc-t">
                    <b>{m.title}</b>
                    <small>{m.summary}</small>
                  </span>
                  <Icon name="chevron" size={18} className="dk-acc-chev" />
                </button>
                {isOpen && <p className="dk-acc-body">{m.detail}</p>}
              </div>
            )
          })}
        </div>
      </Reveal>
    </>
  )
}

/* ── Tab 2: Disclosures & Grievances ──────────────────────── */
const DISC_NAV = [
  ['dk-get', 'What you get'],
  ['dk-boundaries', 'What we do & don’t'],
  ['dk-disc', 'Disclosures'],
  ['dk-complaints', 'Complaint data'],
  ['dk-escalate', 'Escalation'],
]

function Num({ n }) {
  return <span className={n ? 'dk-num is-on' : 'dk-num'}>{n}</span>
}

function Disclosures() {
  return (
    <>
      <nav className="dk-onpage" aria-label="On this page">
        <span className="mono">On this page</span>
        {DISC_NAV.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={jump(id)}>
            {label}
          </a>
        ))}
      </nav>

      <section id="dk-get" className="dk-block">
        <SecHead
          badge="Subscriber research delivery"
          tone="green"
          title="What you get as a client."
          text="Our research doesn’t stop at the first report. Every company or ETF we cover is tracked against its thesis."
        />
        <DeliverableCards />
      </section>

      <section id="dk-boundaries" className="dk-block">
        <SecHead badge="Client expectations" tone="gold" title="Clear about what we do, and what we don’t." />
        <ExpectCards />
      </section>

      <section id="dk-disc" className="dk-block">
        <SecHead
          badge="SEBI RA · Disclosures"
          title="How we use technology, and how we stay independent."
          text="Standard disclosures that apply to all of our research. Report-specific disclosures appear in every published report."
        />
        <div className="dk-disc-grid">
          {DISCLOSURES.map((d, i) => (
            <Reveal key={d.title} delay={i * 80} className="dk-card dk-disc">
              <div className="dk-disc-top">
                <span className="dk-disc-ic">
                  <Icon name={d.icon} size={20} />
                </span>
                <span>
                  <span className="mono dk-disc-k">{d.label}</span>
                  <h3>{d.title}</h3>
                </span>
              </div>
              {d.points.map((p) => (
                <div key={p.h} className="dk-disc-pt">
                  <h4>{p.h}</h4>
                  <p>{p.t}</p>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="dk-complaints" className="dk-block">
        <SecHead
          badge="SEBI Annexure-B"
          title="Investor complaint data."
          text="Published every month, as SEBI requires of every registered Research Analyst."
        />
        <Reveal className="dk-card dk-table-card">
          <div className="dk-table-h">
            <h3>Monthly complaint status</h3>
            <span className="mono">{COMPLAINT_MONTH}</span>
          </div>
          <div className="dk-table-scroll">
            <table className="dk-table">
              <thead>
                <tr>
                  <th scope="col">Received from</th>
                  <th scope="col">Pending at start</th>
                  <th scope="col">Received</th>
                  <th scope="col">Resolved</th>
                  <th scope="col">Total pending</th>
                  <th scope="col">Pending &gt; 3 months</th>
                  <th scope="col">Avg. resolution</th>
                </tr>
              </thead>
              <tbody>
                {COMPLAINT_MONTHLY.map((r) => (
                  <tr key={r.source} className={r.total ? 'is-total' : ''}>
                    <th scope="row">{r.source}</th>
                    <td>
                      <Num n={r.start} />
                    </td>
                    <td>
                      <Num n={r.received} />
                    </td>
                    <td>
                      <Num n={r.resolved} />
                    </td>
                    <td>
                      <Num n={r.pending} />
                    </td>
                    <td>
                      <Num n={r.over3} />
                    </td>
                    <td className="mono">{r.avg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal className="dk-card dk-table-card">
          <div className="dk-table-h">
            <h3>Annual disposal of complaints</h3>
            <span className="mono">Year-wise</span>
          </div>
          <div className="dk-table-scroll">
            <table className="dk-table">
              <thead>
                <tr>
                  <th scope="col">Financial year</th>
                  <th scope="col">Carried forward</th>
                  <th scope="col">Received</th>
                  <th scope="col">Resolved</th>
                  <th scope="col">Pending</th>
                </tr>
              </thead>
              <tbody>
                {COMPLAINT_ANNUAL.map((r) => (
                  <tr key={r.year}>
                    <th scope="row">{r.year}</th>
                    <td>
                      <Num n={r.carried} />
                    </td>
                    <td>
                      <Num n={r.received} />
                    </td>
                    <td>
                      <Num n={r.resolved} />
                    </td>
                    <td>
                      <Num n={r.pending} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className="dk-swipe">Swipe sideways to see every column →</p>
      </section>

      <section id="dk-escalate" className="dk-block">
        <SecHead
          badge="Grievance redressal"
          tone="green"
          title="Three steps to resolve a concern."
          text="Start with our grievance desk. If you are not satisfied, escalate to SEBI SCORES, then to SMART ODR."
        />
        <ol className="dk-tiers">
          <Reveal as="li" className="dk-tier tier-1">
            <span className="mono dk-tier-n">Step 01 · Internal</span>
            <h3>Our grievance officer</h3>
            <p>Write to our Compliance &amp; Grievance Officer. Every grievance is logged and tracked.</p>
            <dl>
              <div>
                <dt>Officer</dt>
                <dd>{FIRM.complianceOfficerName}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${FIRM.complianceEmail}`}>{FIRM.complianceEmail}</a>
                </dd>
              </div>
              <div>
                <dt>Principal officer</dt>
                <dd>
                  <a href={`mailto:${FIRM.principalOfficerEmail}`}>{FIRM.principalOfficerEmail}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`}>{FIRM.phone}</a>
                </dd>
              </div>
            </dl>
            <p className="dk-tier-foot">
              <Icon name="clock" size={14} /> Resolved within 21 calendar days
            </p>
          </Reveal>
          <Reveal as="li" delay={80} className="dk-tier tier-2">
            <span className="mono dk-tier-n">Step 02 · SEBI</span>
            <h3>SEBI SCORES 2.0</h3>
            <p>
              If your concern is not resolved, lodge a formal complaint on SEBI’s centralised grievance redressal
              system.
            </p>
            <dl>
              <div>
                <dt>SEBI toll-free</dt>
                <dd>1800 22 7575 / 1800 266 7575</dd>
              </div>
            </dl>
            <a className="dk-tier-link" href="https://scores.sebi.gov.in" target="_blank" rel="noopener noreferrer">
              scores.sebi.gov.in <Icon name="external" size={14} />
            </a>
          </Reveal>
          <Reveal as="li" delay={160} className="dk-tier tier-3">
            <span className="mono dk-tier-n">Step 03 · Online dispute resolution</span>
            <h3>SMART ODR</h3>
            <p>
              Still unsatisfied after SCORES? Start online conciliation and arbitration on the SEBI-mandated SMART ODR
              portal.
            </p>
            <dl>
              <div>
                <dt>Mechanism</dt>
                <dd>Online conciliation, then binding arbitration under SEBI ODR guidelines</dd>
              </div>
            </dl>
            <a className="dk-tier-link" href="https://smartodr.in" target="_blank" rel="noopener noreferrer">
              smartodr.in <Icon name="external" size={14} />
            </a>
          </Reveal>
        </ol>
        <p className="dk-foot">
          <Icon name="building" size={16} />
          <span>
            <b>SEBI regional office:</b> investors may also write to the SEBI Western Regional / Local Office — SEBI
            Bhavan, Plot No. C4-A, ‘G’ Block, Bandra-Kurla Complex, Bandra (East), Mumbai 400051 / Ahmedabad Local
            Office.
          </span>
        </p>
      </section>
    </>
  )
}

/* ── Tab 3: Research FAQs ─────────────────────────────────── */
function Faqs() {
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(FAQS[0].q)

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FAQS.filter(
      (f) => (cat === 'All' || f.cat === cat) && (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)),
    )
  }, [cat, query])

  return (
    <div className="dk-faq">
      <aside className="dk-faq-side">
        <label className="dk-search">
          <Icon name="search" size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search FAQs"
          />
        </label>
        <div className="dk-cats" role="group" aria-label="Filter by topic">
          {FAQ_CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              className={cat === c ? 'is-on' : ''}
              onClick={() => setCat(c)}
            >
              {c}
              <span className="mono">{c === 'All' ? FAQS.length : FAQS.filter((f) => f.cat === c).length}</span>
            </button>
          ))}
        </div>
        <div className="dk-ask">
          <b>Still have a question?</b>
          <p>Our research desk answers every enquiry personally.</p>
          <a href="#contact" className="link">
            Ask the research desk <Icon name="arrow" size={14} />
          </a>
        </div>
      </aside>

      <div className="dk-faq-list">
        {list.length === 0 && (
          <p className="dk-empty">
            No questions match “{query}”. Try another word, or{' '}
            <a href="#contact" className="link">
              ask the research desk
            </a>
            .
          </p>
        )}
        {list.map((f) => {
          const isOpen = open === f.q
          return (
            <div key={f.q} className={`dk-q ${isOpen ? 'is-open' : ''}`}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : f.q)}>
                <span>
                  <span className="mono dk-q-cat">{f.cat}</span>
                  <b>{f.q}</b>
                </span>
                <span className="dk-q-ic">
                  <Icon name="plus" size={16} />
                </span>
              </button>
              {isOpen && <p className="dk-q-a">{f.a}</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const NEXT = {
  charter: {
    label: 'Up Next · Investor Desk',
    title: 'Disclosures & Grievances',
    text: 'What you get as a client, our regulatory boundaries, standard disclosures, complaint data and the three-step escalation process.',
    cta: 'Open Disclosures & Grievances',
    href: '#/desk/disclosures',
    items: [
      {
        title: 'What you get & what we don’t do',
        text: 'Research deliverables and the limits of our service.',
        href: '#/desk/disclosures',
        tone: 'green',
      },
      {
        title: 'AI tools & conflict of interest',
        text: 'How we use quantitative models and stay independent.',
        href: '#/desk/disclosures',
        tone: 'navy',
      },
      {
        title: 'Complaints & escalation',
        text: 'Annexure-B tables, SEBI SCORES and SMART ODR.',
        href: '#/desk/disclosures',
        tone: 'gold',
      },
    ],
  },
  disclosures: {
    label: 'Up Next · Investor Desk',
    title: 'Research FAQs',
    text: 'Short, searchable answers on SEBI registration, our three products, the FORT framework and grievance redressal.',
    cta: 'Explore Research FAQs',
    href: '#/desk/faqs',
    items: [
      {
        title: 'SEBI & compliance',
        text: 'Registration, no fund custody and risk.',
        href: '#/desk/faqs',
        tone: 'green',
      },
      { title: 'Products', text: 'How SANKALP, EDGE and SHIFT differ.', href: '#/desk/faqs', tone: 'navy' },
      { title: 'Process', text: 'FORT, onboarding and report delivery.', href: '#/desk/faqs', tone: 'gold' },
    ],
  },
  faqs: {
    label: 'Continue Exploring',
    title: 'Research products & enquiry',
    text: 'Ready to look at our research products, or to talk to the Arham Quant research desk?',
    cta: 'Open Comparison Matrix',
    href: '#/compare',
    items: [
      {
        title: 'Product Comparison Matrix',
        text: 'SANKALP, EDGE and SHIFT side by side.',
        href: '#/compare',
        tone: 'green',
      },
      {
        title: 'Find Your Perfect Product',
        text: 'Three quick questions to find your fit.',
        href: '#/matcher',
        tone: 'navy',
      },
      { title: 'Private research enquiry', text: 'Write to our research desk.', href: '#contact', tone: 'gold' },
      { title: 'Back to Home', text: 'Our approach, process and FORT framework.', href: '#home', tone: 'teal' },
    ],
  },
}

/* The Investor Desk (#/desk/<tab>): SEBI charter, disclosures & grievances, and FAQs. */
export default function InvestorDesk({ tab = 'charter' }) {
  const active = TABS.some((t) => t.id === tab) ? tab : 'charter'
  const current = TABS.find((t) => t.id === active)

  useEffect(() => {
    document.title = `${current.label} · Investor Desk · ${FIRM.brand}`
    return () => {
      document.title = `${FIRM.brand} | ${FIRM.tagline}`
    }
  }, [current])

  return (
    <div className="dk">
      <section className="dk-head band band-white">
        <div className="container dk-head-grid">
          <div>
            <span className="badge badge-gold">Client Desk &amp; Statutory Governance</span>
            <h1 className="h1">Investor Desk</h1>
            <p className="lead">
              Your rights as an investor, our regulatory details and disclosures, how to raise a concern, and answers to
              common questions, all in one place.
            </p>
          </div>
          <dl className="dk-id">
            <div>
              <dt className="mono">SEBI RA reg. no.</dt>
              <dd>{FIRM.sebiReg}</dd>
            </div>
            <div>
              <dt className="mono">BSE enlistment no.</dt>
              <dd>{FIRM.bseEnlistment}</dd>
            </div>
            <div>
              <dt className="mono">Grievance desk</dt>
              <dd>
                <a href={`mailto:${FIRM.complianceEmail}`}>{FIRM.complianceEmail}</a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="container">
          <nav className="dk-tabs" aria-label="Investor Desk sections">
            {TABS.map((t) => (
              <a
                key={t.id}
                href={`#/desk/${t.id}`}
                className={t.id === active ? 'is-on' : ''}
                aria-current={t.id === active ? 'page' : undefined}
              >
                <Icon name={t.icon} size={16} />
                <span className="dk-tab-l">{t.label}</span>
                <span className="dk-tab-s">{t.short}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="band band-soft dk-body">
        <div className="container" key={active}>
          {active === 'charter' && <Charter />}
          {active === 'disclosures' && <Disclosures />}
          {active === 'faqs' && <Faqs />}
        </div>
      </section>

      <UpNext {...NEXT[active]} />
    </div>
  )
}
