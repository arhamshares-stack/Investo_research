import { useEffect } from 'react'
import SignIn from './SignIn.jsx'
import Icon from './Icon.jsx'

/* "Please log in" popup shared by the stock search and the portfolio analyser button. */
export default function LoginModal({ open, onClose, onSignedIn, icon = 'chart', title, subtitle, stats, source, cta }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="lm" role="dialog" aria-modal="true" aria-labelledby="lm-title" onClick={onClose}>
      <div className="lm-box" onClick={(e) => e.stopPropagation()}>
        <button className="lm-x" onClick={onClose} aria-label="Close">
          <Icon name="x" size={18} />
        </button>
        <div className="lm-top">
          <span className="lm-badge">
            <Icon name={icon} size={22} />
          </span>
          <h3 id="lm-title">{title}</h3>
          {subtitle && <p>{subtitle}</p>}
          {stats && (
            <ul className="lm-stats">
              {stats.map(([b, t]) => (
                <li key={t}>
                  <b>{b}</b>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="lm-body">
          <p className="lm-step">Please log in to continue</p>
          <SignIn source={source} cta={cta} onSignedIn={onSignedIn} />
          <small className="lm-fine">
            <Icon name="shield" size={13} /> We only use your details to give you access and to follow up on your
            enquiry. No spam.
          </small>
        </div>
      </div>
    </div>
  )
}
