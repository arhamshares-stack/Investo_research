import { useState } from 'react'
import { GOOGLE_CLIENT_ID, cleanPhone, isEmail, logInquiry, signInWithEmail } from '../auth.js'
import GoogleButton from './GoogleButton.jsx'
import Icon from './Icon.jsx'

/* Sign-in panel used by the login popups and the analyser page.
   With a Google Client ID configured it shows Google's button; otherwise the
   visitor enters their name, email and mobile number. Either way the sign-in is
   recorded in the "Arham Quant Website Leads" Google Sheet (Sign-ins tab), tagged with `source`. */
export default function SignIn({ onSignedIn, source = 'Website', cta = 'Continue' }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  if (GOOGLE_CLIENT_ID) {
    return (
      <GoogleButton
        onSignedIn={(user) => {
          logInquiry(user, { source, method: 'Google' })
          onSignedIn?.(user)
        }}
      />
    )
  }

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please enter your name.')
    if (!isEmail(email)) return setError('Please enter a valid email address, e.g. yourname@gmail.com')
    const mobile = cleanPhone(phone)
    if (!mobile) return setError('Please enter a valid 10-digit mobile number.')
    setError('')
    const user = signInWithEmail(email, name, mobile)
    logInquiry(user, { source, method: 'Form' })
    onSignedIn?.(user)
  }

  return (
    <form className="si" onSubmit={submit} noValidate>
      <label className="si-field">
        <span>Your name</span>
        <div className="si-input">
          <Icon name="user" size={18} />
          <input
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </label>
      <label className="si-field">
        <span>Email address</span>
        <div className="si-input">
          <Icon name="mail" size={18} />
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="yourname@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </label>
      <label className="si-field">
        <span>Mobile number</span>
        <div className="si-input">
          <span className="si-prefix">+91</span>
          <input
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit mobile"
            maxLength={14}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </label>
      {error && (
        <p className="si-err" role="alert">
          <Icon name="alert" size={15} /> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary si-btn">
        {cta} <Icon name="arrow" size={18} />
      </button>
    </form>
  )
}
