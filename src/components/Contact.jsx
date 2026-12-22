import { useState } from 'react'
import { FIRM, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import { leadsEnabled, sendLead } from '../leads.js'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

export function CopyRow({ label, value }) {
  const [copied, setCopied] = useState(false)
  const onCopy = async () => {
    if (await copyText(value)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }
  return (
    <div className="copy-row">
      <div className="copy-text">
        <span className="mono">{label}</span>
        <strong>{value}</strong>
      </div>
      <button
        type="button"
        className={`copy-btn ${copied ? 'is-copied' : ''}`}
        onClick={onCopy}
        aria-label={`Copy ${label}`}
      >
        <Icon name={copied ? 'check' : 'copy'} size={14} />
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}

// Opens the visitor's email app with the enquiry filled in (shared by this form and the hero quick enquiry).
export function mailEnquiry(product, { name, email, phone, horizon, notes }) {
  const subject = encodeURIComponent(`Research enquiry: ${product}`)
  const body = encodeURIComponent(
    [
      `Hello ${FIRM.brand} research desk,`,
      '',
      product === 'Not sure yet' ? 'I have a question for your team.' : `I would like to know more about ${product}.`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '-'}`,
      horizon ? `${horizon.includes('·') ? 'Query type' : 'Investment horizon'}: ${horizon}` : '',
      '',
      notes ? `Notes / questions:\n${notes}` : '',
    ].join('\n'),
  )
  window.location.href = `mailto:${FIRM.email}?subject=${subject}&body=${body}`
}

// Who is writing in, and the topics each of them usually has. New visitors are the default (most traffic).
const AUDIENCES = {
  new: {
    label: "I'm new here",
    short: 'New visitor',
    topics: ['Which plan suits me', 'Pricing & fees', 'How the research works', 'Something else'],
    placeholder: 'Ask us anything: how the research works, what a plan includes, fees, sample reports…',
  },
  existing: {
    label: "I'm already a subscriber",
    short: 'Subscriber',
    topics: ['Report or access issue', 'Renewal & billing', 'Complaint', 'Feedback or idea'],
    placeholder: 'Tell us what happened, with dates or report names if you have them, so we can sort it out quickly.',
  },
}
const NOT_SURE = 'Not sure yet'

// "How can we help?": one box for questions from new visitors and queries or complaints from subscribers (homepage, #contact).
export default function Contact({ service, onService }) {
  const [who, setWho] = useState('new')
  const [topic, setTopic] = useState(AUDIENCES.new.topics[0])
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(null) // { name, email, emailed } once the message is saved
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const aud = AUDIENCES[who]
  const isNew = who === 'new'

  // The quiz can pre-select a combination (e.g. "SANKALP + EDGE"), so keep that as an option too.
  const products = SERVICES.map((s) => s.name)
  const base = isNew ? [NOT_SURE, ...products] : products
  const options = service && !base.includes(service) ? [...base, service] : base
  const product = service && options.includes(service) ? service : options[0]

  const pickWho = (w) => {
    setWho(w)
    setTopic(AUDIENCES[w].topics[0])
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const digits = form.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter your name and a valid email address.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!isNew && !form.notes.trim()) {
      setError('Please tell us a little about your query so we can help.')
      return
    }
    if (isNew && !agree) {
      setError('Please confirm the acknowledgement to continue.')
      return
    }
    setError('')
    const queryType = `${aud.short} · ${topic}`
    const payload = { ...form, horizon: queryType, topic: queryType }
    if (!leadsEnabled) return mailEnquiry(product, payload) // sheet not connected yet: email the desk instead
    setSending(true)
    const res = await sendLead('enquiry', { ...payload, phone: `+91 ${digits}`, product })
    setSending(false)
    if (res.ok)
      setSent({ name: form.name.trim().split(' ')[0], email: form.email.trim(), emailed: Boolean(res.emailed) })
    else setError(`We couldn't send this right now. Please try again, or email us at ${FIRM.email}.`)
  }

  return (
    <section id="contact" className="band band-white contact">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-green">Talk to Us</span>
          <h2 className="h2">Questions? Just ask.</h2>
          <p className="lead">
            Exploring {FIRM.brand} for the first time, or already a subscriber with a query or complaint? Write to us
            and a real person from our research desk will reply.
          </p>
        </Reveal>

        <div className="desk">
          <Reveal as="form" className="enq" onSubmit={submit} noValidate>
            <h3>How can we help?</h3>
            <div className="enq-who" role="radiogroup" aria-label="Who is writing">
              {Object.entries(AUDIENCES).map(([k, a]) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={who === k}
                  className={who === k ? 'is-on' : ''}
                  onClick={() => pickWho(k)}
                >
                  <Icon name={k === 'new' ? 'help' : 'user'} size={15} /> {a.label}
                </button>
              ))}
            </div>

            <div>
              <span className="enq-label">{isNew ? 'What would you like to know?' : 'What is this about?'}</span>
              <div className="enq-topics" role="radiogroup" aria-label="Topic">
                {aud.topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={topic === t}
                    className={topic === t ? 'is-on' : ''}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <label>
              <span>{isNew ? 'Your question' : 'Describe your query *'}</span>
              <textarea rows={4} value={form.notes} onChange={set('notes')} placeholder={aud.placeholder} />
            </label>

            {topic === 'Complaint' && (
              <p className="enq-note">
                <Icon name="shield" size={15} /> Complaints are logged and answered within 30 days. If you are not
                satisfied, you can escalate on SEBI SCORES or the SMART ODR portal.
              </p>
            )}

            <div className="enq-grid">
              <label>
                <span>Full Name *</span>
                <input value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
              </label>
              <label>
                <span>Email Address *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder={isNew ? 'name@example.com' : 'Email used for your subscription'}
                  autoComplete="email"
                />
              </label>
            </div>
            <div className="enq-grid">
              <label>
                <span>Mobile *</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="+91 98XXX XXXXX"
                  autoComplete="tel"
                />
              </label>
              <label>
                <span>{isNew ? 'Product of interest' : 'Your plan'}</span>
                <select value={product} onChange={(e) => onService(e.target.value)}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            </div>

            {isNew && (
              <label className="enq-check">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <span>
                  I understand {FIRM.brand} provides SEBI-registered research only, with no fund custody and no
                  guaranteed returns.
                </span>
              </label>
            )}
            {error && (
              <p className="enq-err" role="alert">
                <Icon name="alert" size={15} /> {error}
              </p>
            )}
            {sent ? (
              <p className="enq-ok" role="status">
                <Icon name="checkCircle" size={18} /> Thank you, {sent.name}. Your message has reached our research desk
                and we will get back to you within one working day.
                {sent.emailed && ` A copy has been sent to ${sent.email}.`}
              </p>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending…' : isNew ? 'Ask Our Team' : 'Send My Query'} <Icon name="send" size={15} />
              </button>
            )}
            <p className="enq-fine">
              Your details go only to our research desk and are used to reply to this message. No spam, no sales calls
              you didn't ask for.
            </p>
          </Reveal>

          <div className="desk-side">
            <Reveal delay={80} className="desk-card">
              <p className="mono kicker-gold">Direct Desk Contact</p>
              <h3>{FIRM.brand} Research Desk</h3>
              <p className="mono desk-reg">SEBI RA: {FIRM.sebiReg}</p>
              <ul>
                <li>
                  <span className="desk-ic">
                    <Icon name="mail" size={16} />
                  </span>
                  <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
                </li>
                <li>
                  <span className="desk-ic">
                    <Icon name="phone" size={16} />
                  </span>
                  <span>
                    <a href={`tel:${FIRM.phone.replace(/\s/g, '')}`}>{FIRM.phone}</a> · {FIRM.hours}
                  </span>
                </li>
                <li>
                  <span className="desk-ic">
                    <Icon name="pin" size={16} />
                  </span>
                  <span>
                    <b>{FIRM.registeredName}</b>
                    {FIRM.office}
                    <small className="mono">CIN: {FIRM.cin}</small>
                  </span>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={140} className="reg-card">
              <p className="mono kicker-blue">Regulatory Information</p>
              <CopyRow label="SEBI Research Analyst Reg. No." value={FIRM.sebiReg} />
              <CopyRow label="BSE Enlistment No." value={FIRM.bseEnlistment} />
              <CopyRow label="Compliance officer" value={FIRM.complianceOfficer} />
              <CopyRow label="Grievance contact" value={FIRM.grievance} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
