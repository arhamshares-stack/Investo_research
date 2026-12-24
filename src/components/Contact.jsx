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
export function mailEnquiry(product, { name, email, phone, horizon, topic, notes }) {
  const subject = encodeURIComponent(topic ? `Website enquiry: ${topic}` : `Research enquiry: ${product}`)
  const body = encodeURIComponent(
    [
      `Hello ${FIRM.brand} research desk,`,
      '',
      product === 'Not sure yet' ? 'I have a question for your team.' : `I would like to know more about ${product}.`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '-'}`,
      topic ? `Subject: ${topic}` : horizon ? `Investment horizon: ${horizon}` : '',
      topic ? `Product: ${product}` : '',
      '',
      notes ? `Notes / questions:\n${notes}` : '',
    ].join('\n'),
  )
  window.location.href = `mailto:${FIRM.email}?subject=${subject}&body=${body}`
}

// What the enquiry is about: kept short, covers newcomers' questions and subscribers' support or complaints.
const SUBJECTS = [
  'General question',
  'Plans & pricing',
  'Which plan suits me',
  'Existing subscription / support',
  'Complaint',
  'Feedback',
]
const NOT_SURE = 'Not sure yet'

// "Send us an enquiry": one simple form for questions, support and complaints (homepage, #contact).
export default function Contact({ service, onService }) {
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(null) // { name, email, emailed } once the message is saved
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // The quiz can pre-select a combination (e.g. "SANKALP + EDGE"), so keep that as an option too.
  const products = [NOT_SURE, ...SERVICES.map((s) => s.name)]
  const options = service && !products.includes(service) ? [...products, service] : products
  const product = service && options.includes(service) ? service : options[0]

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
    if (!form.notes.trim()) {
      setError('Please write your message so we know how to help.')
      return
    }
    if (!agree) {
      setError('Please tick the acknowledgement to continue.')
      return
    }
    setError('')
    const payload = { ...form, horizon: subject, topic: subject }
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
          <span className="badge badge-green">Contact Us</span>
          <h2 className="h2">Have a question? Write to us.</h2>
          <p className="lead">
            Questions about our research or plans, help with your subscription, or a complaint: send us a message and
            our research desk will reply within one working day.
          </p>
        </Reveal>

        <div className="desk">
          <Reveal as="form" className="enq" onSubmit={submit} noValidate>
            <h3>Send us an enquiry</h3>
            <p className="enq-sub">Fields marked * are required.</p>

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
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <div className="enq-grid enq-3">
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
                <span>Subject</span>
                <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                  {SUBJECTS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Product</span>
                <select value={product} onChange={(e) => onService(e.target.value)}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              <span>Message *</span>
              <textarea
                rows={4}
                value={form.notes}
                onChange={set('notes')}
                placeholder="How can we help? Tell us your question, or the details of your query."
              />
            </label>

            {subject === 'Complaint' && (
              <p className="enq-note">
                <Icon name="shield" size={15} /> Complaints are logged and answered within 30 days. If you are not
                satisfied, you can escalate on SEBI SCORES or the SMART ODR portal.
              </p>
            )}

            <label className="enq-check">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>
                I understand {FIRM.brand} provides SEBI-registered research only, with no fund custody and no
                guaranteed returns.
              </span>
            </label>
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
                {sending ? 'Sending…' : 'Send Enquiry'} <Icon name="send" size={15} />
              </button>
            )}
            <p className="enq-fine">Your details go only to our research desk and are used only to reply to you.</p>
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
