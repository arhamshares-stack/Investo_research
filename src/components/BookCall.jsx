import { useEffect, useMemo, useRef, useState } from 'react'
import { CALL, FIRM } from '../data.js'
import { Reveal } from '../hooks.jsx'
import { buildDays, calendarLink, fetchBooked, leadsEnabled, sendLead } from '../leads.js'
import Icon from './Icon.jsx'

const STEPS = ['Pick a time', 'Your details', 'Confirmed']
const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`
const hoursText = () => {
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const d = CALL.days
  const span = d.length > 1 ? `${names[d[0]]}–${names[d[d.length - 1]]}` : names[d[0]]
  const t = (s) => {
    const [h, m] = s.split(':').map(Number)
    return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`
  }
  return `${span} · ${t(CALL.start)} – ${t(CALL.end)} IST`
}

/* "Book a free call": pick a day and an IST time slot, leave details, get a confirmation.
   Slots that are too close to the current IST time, or already booked, can't be picked.
   Bookings land in the "Call Bookings" tab of the "Arham Quant Website Leads" Google Sheet; the desk and the client both get an email. */
export default function BookCall({ delay = 0 }) {
  const [step, setStep] = useState(0)
  const [booked, setBooked] = useState(() => new Set())
  const [now, setNow] = useState(() => Date.now())
  const [dayKey, setDayKey] = useState('')
  const [slot, setSlot] = useState(null) // minutes after midnight
  const [form, setForm] = useState({ name: '', email: '', phone: '', note: '', website: '' })
  const [showNote, setShowNote] = useState(false)
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(null) // the confirmed booking
  const strip = useRef(null)

  // Re-check the clock every 30 s so slots close as IST time moves on, and reload the full slots every minute
  // (and whenever the visitor comes back to the tab), so a slot someone else just booked shows as full.
  useEffect(() => {
    const refresh = () => fetchBooked().then(setBooked)
    const onFocus = () => document.visibilityState === 'visible' && refresh()
    const tick = setInterval(() => setNow(Date.now()), 30000)
    const poll = setInterval(refresh, 60000)
    refresh()
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      clearInterval(tick)
      clearInterval(poll)
      document.removeEventListener('visibilitychange', onFocus)
    }
  }, [])

  const days = useMemo(() => buildDays(booked, now), [booked, now])
  const day = days.find((d) => d.key === dayKey) || days[0]
  const picked = day?.slots.find((s) => s.min === slot)
  const chosen = picked?.open ? picked : null // still bookable right now

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const scrollDays = (dir) => strip.current?.scrollBy({ left: dir * 220, behavior: 'smooth' })
  const pickDay = (k) => {
    setDayKey(k)
    setSlot(null)
    setNotice('')
  }

  const submit = async (e) => {
    e.preventDefault()
    const digits = form.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
    if (!form.name.trim()) return setError('Please enter your full name.')
    if (!/^[6-9]\d{9}$/.test(digits)) return setError('Please enter a valid 10-digit mobile number.')
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(form.email.trim())) return setError('Please enter a valid email address.')
    if (!agree) return setError('Please agree to be contacted about this call.')

    // The slot may have closed while the visitor was typing.
    const fresh = buildDays(booked)
      .find((d) => d.key === day.key)
      ?.slots.find((s) => s.min === slot)
    if (!fresh?.open) {
      setStep(0)
      setSlot(null)
      setNotice(
        fresh?.taken
          ? 'That slot is now full and no longer available. Please pick another time.'
          : 'That time is no longer available. Please pick another slot.',
      )
      return
    }

    setError('')
    setSending(true)
    const payload = {
      date: day.key,
      time: hhmm(slot),
      when: `${day.long} at ${fresh.label} IST`,
      name: form.name.trim(),
      phone: `+91 ${digits}`,
      email: form.email.trim(),
      note: form.note.trim(),
      website: form.website, // honeypot: real visitors never fill this
    }

    if (!leadsEnabled) {
      // Sheet not connected yet (e.g. local dev): fall back to an email to the desk.
      const body = Object.entries(payload)
        .filter(([k, v]) => v && k !== 'website')
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n')
      window.location.href = `mailto:${FIRM.email}?subject=${encodeURIComponent(`Call booking: ${payload.when}`)}&body=${encodeURIComponent(body)}`
      setSending(false)
      setDone({ ...payload, label: fresh.label, day: day.long, min: slot })
      setStep(2)
      return
    }

    const res = await sendLead('call', payload)
    setSending(false)
    if (res.ok) {
      if (res.full) setBooked((b) => new Set(b).add(fresh.key)) // that booking filled the slot
      setDone({ ...payload, label: fresh.label, day: day.long, min: slot, emailed: Boolean(res.emailed) })
      setStep(2)
    } else if (res.error === 'taken' || res.error === 'past' || res.error === 'closed') {
      if (res.error === 'taken') setBooked((b) => new Set(b).add(fresh.key))
      setStep(0)
      setSlot(null)
      setNotice(
        res.error === 'taken'
          ? 'Sorry, that slot just filled up and is no longer available. Please pick another time.'
          : 'That time is no longer available. Please pick another slot.',
      )
    } else {
      setError(`We couldn't book this right now. Please try again, or call us on ${FIRM.phone}.`)
    }
  }

  const reset = () => {
    setStep(0)
    setSlot(null)
    setForm({ name: '', email: '', phone: '', note: '', website: '' })
    setShowNote(false)
    setAgree(false)
    setNotice('')
    setDone(null)
  }

  return (
    <Reveal delay={delay} className="bk" id="book-call">
      <header className="bk-head">
        <span className="bk-ic">
          <Icon name="phone" size={22} />
        </span>
        <div>
          <h3>Book a free call with our research desk</h3>
          <p>{CALL.callMinutes}-minute call · SEBI-registered research analyst · No obligation</p>
        </div>
      </header>

      <ol className="bk-steps" aria-label="Booking steps">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? 'is-done' : i === step ? 'is-on' : ''}>
            <span className="bk-num">{i < step ? <Icon name="check" size={11} /> : i + 1}</span>
            {s}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="bk-body">
          {notice && (
            <p className="bk-notice" role="status">
              <Icon name="alert" size={15} /> {notice}
            </p>
          )}
          <p className="bk-lab">Pick a day</p>
          <div className="bk-days">
            <button type="button" className="bk-arrow" onClick={() => scrollDays(-1)} aria-label="Earlier days">
              <Icon name="left" size={16} />
            </button>
            <div className="bk-strip" ref={strip}>
              {days.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  className={`bk-day ${d.key === day?.key ? 'is-on' : ''}`}
                  aria-pressed={d.key === day?.key}
                  onClick={() => pickDay(d.key)}
                >
                  <small>{d.top}</small>
                  <b>{d.date}</b>
                  <small>{d.month}</small>
                </button>
              ))}
            </div>
            <button type="button" className="bk-arrow" onClick={() => scrollDays(1)} aria-label="Later days">
              <Icon name="right" size={16} />
            </button>
          </div>

          <p className="bk-lab">
            Pick a time <span>(IST)</span>
          </p>
          <div className="bk-times" role="listbox" aria-label="Available times">
            {day?.slots.map((s) => (
              <button
                key={s.min}
                type="button"
                role="option"
                aria-selected={chosen?.min === s.min}
                disabled={!s.open}
                title={s.taken ? 'Full: no longer available' : !s.open ? 'No longer available' : undefined}
                aria-label={s.taken ? `${s.label}, full, no longer available` : undefined}
                className={`bk-time ${chosen?.min === s.min ? 'is-on' : ''} ${s.taken ? 'is-full' : ''}`}
                onClick={() => setSlot(s.min)}
              >
                {s.taken ? (
                  <>
                    <s>{s.label}</s>
                    <small>Full</small>
                  </>
                ) : (
                  s.label
                )}
              </button>
            ))}
          </div>

          <footer className="bk-foot">
            <span className="bk-hours">
              <Icon name="clock" size={15} /> {hoursText()}
            </span>
            <button type="button" className="btn btn-primary" disabled={!chosen} onClick={() => setStep(1)}>
              Continue <Icon name="arrow" size={16} />
            </button>
          </footer>
        </div>
      )}

      {step === 1 && picked && (
        <form className="bk-body" onSubmit={submit} noValidate>
          <div className="bk-picked">
            <Icon name="calendar" size={18} />
            <span>
              <b>{day.long}</b> at <b>{picked.label}</b> IST
            </span>
            <button type="button" onClick={() => setStep(0)}>
              Change
            </button>
          </div>
          <label className="bk-field">
            <span>Your name *</span>
            <input value={form.name} onChange={set('name')} placeholder="Full name" autoComplete="name" autoFocus />
          </label>
          <label className="bk-field">
            <span>Mobile number *</span>
            <span className="bk-tel">
              <i>+91</i>
              <input
                type="tel"
                inputMode="numeric"
                value={form.phone}
                onChange={set('phone')}
                placeholder="98765 43210"
                autoComplete="tel-national"
                maxLength={14}
              />
            </span>
          </label>
          <label className="bk-field">
            <span>Email *</span>
            <input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="name@email.com"
              autoComplete="email"
            />
          </label>
          <label className="bk-hp" aria-hidden="true">
            Website
            <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
          </label>
          {showNote ? (
            <label className="bk-field">
              <span>
                Anything we should know? <em>(optional)</em>
              </span>
              <textarea
                rows={2}
                value={form.note}
                onChange={set('note')}
                placeholder="e.g. which product you're curious about"
              />
            </label>
          ) : (
            <button type="button" className="bk-more" onClick={() => setShowNote(true)}>
              <Icon name="plus" size={15} /> Anything we should know? <em>(optional)</em>
            </button>
          )}
          <label className="bk-agree">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>
              I agree to be contacted by {FIRM.brand} about this call. {FIRM.brand} provides research only and never
              holds client funds.
            </span>
          </label>
          {error && (
            <p className="enq-err" role="alert">
              <Icon name="alert" size={15} /> {error}
            </p>
          )}
          <footer className="bk-foot">
            <button type="button" className="btn btn-outline" onClick={() => setStep(0)}>
              <Icon name="left" size={16} /> Back
            </button>
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Booking…' : 'Book this time'}
            </button>
          </footer>
        </form>
      )}

      {step === 2 && done && (
        <div className="bk-body bk-done" role="status">
          <span className="bk-tick">
            <Icon name="check" size={28} />
          </span>
          <h4>You're booked, {done.name.split(' ')[0]}!</h4>
          <p className="bk-when">
            <Icon name="calendar" size={18} /> <b>{done.day}</b> at <b>{done.label}</b> IST
          </p>
          <p className="bk-sub">
            Our research desk will call you on <b>{done.phone}</b> at this time.
            {done.emailed && (
              <>
                {' '}
                A confirmation is on its way to <b>{done.email}</b>.
              </>
            )}{' '}
            If anything changes, write to <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>.
          </p>
          <div className="bk-done-actions">
            <a
              className="btn btn-outline"
              href={calendarLink(done.date, done.min, `${FIRM.brand} research call`)}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="calendar" size={16} /> Add to Google Calendar
            </a>
            <button type="button" className="bk-link" onClick={reset}>
              Book another call
            </button>
          </div>
        </div>
      )}
    </Reveal>
  )
}
