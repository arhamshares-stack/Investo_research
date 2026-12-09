import { useState } from 'react'
import { FIRM, SERVICES } from '../data.js'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'
import { mailEnquiry } from './Contact.jsx'

// Scroll to a homepage section without touching the URL hash (the hash drives the page router).
const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const NOT_SURE = 'Not sure yet, please guide me'

// Short enquiry form beside the hero text; the full form stays in the "Private research enquiry" section.
function QuickEnquiry() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', product: NOT_SURE, notes: '' })
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter your name and a valid email address.')
      return
    }
    setError('')
    mailEnquiry(form.product === NOT_SURE ? 'choosing the right product' : form.product, form)
  }

  return (
    <Reveal as="form" delay={180} className="enq hero-enq" onSubmit={submit} noValidate>
      <p className="mono kicker-green">Quick Enquiry</p>
      <h3>Talk to our research desk</h3>
      <p className="enq-sub">Leave your details and we will get back to you from our official email.</p>
      <label>
        <span>Full Name *</span>
        <input value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
      </label>
      <div className="enq-grid">
        <label>
          <span>Email *</span>
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="name@email.com"
            autoComplete="email"
          />
        </label>
        <label>
          <span>Phone</span>
          <input type="tel" value={form.phone} onChange={set('phone')} placeholder="+91" autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>Interested in</span>
        <select value={form.product} onChange={set('product')}>
          <option>{NOT_SURE}</option>
          {SERVICES.map((s) => (
            <option key={s.name}>{s.name}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea rows={2} value={form.notes} onChange={set('notes')} placeholder="Your question (optional)" />
      </label>
      {error && (
        <p className="enq-err" role="alert">
          <Icon name="alert" size={15} /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary">
        Send Enquiry <Icon name="send" size={15} />
      </button>
      <p className="enq-fine">SEBI RA: {FIRM.sebiReg} · Opens your email app. Nothing is stored on this website.</p>
    </Reveal>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero band band-white">
      <div className="container hero-split">
        <div className="hero-main">
          <Reveal className="hero-meta">
            <span className="mono">SEBI Registered Research Analyst · BSE Enlisted</span>
          </Reveal>
          <Reveal as="h1" delay={60} className="hero-h">
            Research. Clarity. <span>Conviction.</span>
          </Reveal>
          <Reveal delay={120} className="rule" aria-hidden="true" />
          <div className="hero-copy">
            <Reveal delay={160}>
              <p className="lead">Markets move on numbers, narratives, and expectations. We look beyond the noise.</p>
              <p className="body">
                At Arham Quant, quantitative precision meets fundamental research to uncover opportunities, assess
                risks, and identify what the market may be overlooking.
              </p>
              <p className="body">
                Our systematic, independent, evidence-led process turns complexity into clarity—and clarity into
                conviction.
              </p>
            </Reveal>
            <Reveal delay={220} className="hero-actions">
              <a href="#/compare" className="btn btn-primary">
                Explore Strategies <Icon name="arrow" size={16} />
              </a>
              <a href="#how-we-research" className="btn btn-outline" onClick={jump('how-we-research')}>
                How We Research
              </a>
            </Reveal>
            <Reveal delay={260}>
              <p className="mono hero-note">
                Independent research. Evidence-led insights. Disciplined investment decisions.
              </p>
            </Reveal>
          </div>
        </div>
        <QuickEnquiry />
      </div>
    </section>
  )
}
