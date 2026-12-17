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
      `I would like to know more about ${product}.`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '-'}`,
      horizon ? `Investment horizon: ${horizon}` : '',
      '',
      notes ? `Notes / questions:\n${notes}` : '',
    ].join('\n'),
  )
  window.location.href = `mailto:${FIRM.email}?subject=${subject}&body=${body}`
}

const HORIZONS = ['Under 1 year', '1–3 years', '3–5 years', '5+ years']

// "Private research enquiry": the enquiry form plus the research desk and regulatory details (homepage, #contact).
export default function Contact({ service, onService }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', horizon: '3–5 years', notes: '' })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(null) // { name, email, emailed } once the enquiry is saved
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // The quiz can pre-select a combination (e.g. "SANKALP + EDGE"), so keep that as an option too.
  const products = SERVICES.map((s) => s.name)
  const options = service && !products.includes(service) ? [...products, service] : products
  const product = service || products[0]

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
    if (!agree) {
      setError('Please confirm the acknowledgement to continue.')
      return
    }
    setError('')
    if (!leadsEnabled) return mailEnquiry(product, form) // sheet not connected yet: email the desk instead
    setSending(true)
    const res = await sendLead('enquiry', { ...form, phone: `+91 ${digits}`, product })
    setSending(false)
    if (res.ok)
      setSent({ name: form.name.trim().split(' ')[0], email: form.email.trim(), emailed: Boolean(res.emailed) })
    else setError(`We couldn't send this right now. Please try again, or email us at ${FIRM.email}.`)
  }

  return (
    <section id="contact" className="band band-white contact">
      <div className="container">
        <Reveal className="intro">
          <span className="badge badge-green">Direct Research Desk</span>
          <h2 className="h2">Private research enquiry.</h2>
          <p className="lead">
            Request product documentation, the fee structure, or a conversation with an analyst. Everything is handled
            through official channels only.
          </p>
        </Reveal>

        <div className="desk">
          <Reveal as="form" className="enq" onSubmit={submit} noValidate>
            <h3>Send your enquiry</h3>
            <p className="enq-sub">Fields marked * are required. We reply from our official research desk email.</p>
            <div className="enq-grid">
              <label>
                <span>Full Name *</span>
                <input
                  value={form.name}
                  onChange={set('name')}
                  placeholder="e.g. Siddharth Mehta"
                  autoComplete="name"
                />
              </label>
              <label>
                <span>Email Address *</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="name@company.com"
                  autoComplete="email"
                />
              </label>
            </div>
            <div className="enq-grid enq-3">
              <label>
                <span>Phone *</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="+91 98XXX XXXXX"
                  autoComplete="tel"
                />
              </label>
              <label>
                <span>Product</span>
                <select value={product} onChange={(e) => onService(e.target.value)}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Horizon</span>
                <select value={form.horizon} onChange={set('horizon')}>
                  {HORIZONS.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              <span>Notes / Questions</span>
              <textarea
                rows={4}
                value={form.notes}
                onChange={set('notes')}
                placeholder="Share your research questions or fee schedule request…"
              />
            </label>
            <label className="enq-check">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>
                I acknowledge that {FIRM.brand} provides independent SEBI-registered research with zero fund custody and
                no guaranteed returns.
              </span>
            </label>
            {error && (
              <p className="enq-err" role="alert">
                <Icon name="alert" size={15} /> {error}
              </p>
            )}
            {sent ? (
              <p className="enq-ok" role="status">
                <Icon name="checkCircle" size={18} /> Thank you, {sent.name}. Your enquiry has reached our research desk
                and we will get back to you shortly.
                {sent.emailed && ` A copy has been sent to ${sent.email}.`}
              </p>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending…' : 'Send Enquiry'} <Icon name="send" size={15} />
              </button>
            )}
            <p className="enq-fine">Your details go only to our research desk and are used to reply to this enquiry.</p>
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
