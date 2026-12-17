import { useEffect, useState } from 'react'

/* Google sign-in (Google Identity Services), done entirely in the browser.
   Set VITE_GOOGLE_CLIENT_ID in a .env file (see .env.example).
   Note: this is a front-end gate only. Anyone who knows the file URL
   (/pms-analyser.html) can still open it; real protection needs a server. */

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

/* Web-app URL of the Google Apps Script attached to the "Arham Quant Website Leads" sheet
   (see google-apps-script/README.md). Bookings, enquiries and sign-ins are appended there as rows. */
export const INQUIRY_URL = import.meta.env.VITE_INQUIRY_URL || ''

const KEY = 'ir-google-user'
const EVENT = 'ir-auth-change'

let gisPromise = null
export function loadGoogle() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google)
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.async = true
      s.onload = () => resolve(window.google)
      s.onerror = () => {
        gisPromise = null
        reject(new Error('Could not load Google sign-in. Check your connection and try again.'))
      }
      document.head.appendChild(s)
    })
  }
  return gisPromise
}

function decodeJwt(token) {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(
    atob(part)
      .split('')
      .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join(''),
  )
  return JSON.parse(json)
}

export function getUser() {
  try {
    const u = JSON.parse(localStorage.getItem(KEY) || 'null')
    // Keep the session for 7 days after sign-in.
    if (u && u.until > Date.now()) return u
  } catch {
    /* ignore bad storage */
  }
  return null
}

export function signInWithCredential(credential) {
  const p = decodeJwt(credential)
  const user = {
    name: p.name || p.email,
    email: p.email,
    picture: p.picture || '',
    until: Date.now() + 7 * 24 * 3600 * 1000,
  }
  localStorage.setItem(KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(EVENT))
  return user
}

export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim())
/** Indian mobile number: 10 digits starting 6–9, optional +91 / 0 prefix. Returns the 10 digits or ''. */
export const cleanPhone = (v) => {
  const d = v.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(d) ? d : ''
}

/* Fallback when no Google Client ID is set: the visitor types their details.
   The address is not verified with Google in this mode. */
export function signInWithEmail(email, name, phone = '') {
  const e = email.trim().toLowerCase()
  const user = {
    name: name.trim() || e.split('@')[0],
    email: e,
    phone,
    picture: '',
    until: Date.now() + 7 * 24 * 3600 * 1000,
  }
  localStorage.setItem(KEY, JSON.stringify(user))
  window.dispatchEvent(new Event(EVENT))
  return user
}

/* Appends the sign-in to the "Arham Quant Website Leads" Google Sheet (Sign-ins tab). Fire-and-forget:
   a failure here never blocks the visitor. Apps Script web apps don't send CORS
   headers, so the request is sent as a "simple" no-cors POST with a text body. */
export function logInquiry(user, { source = '', method = '' } = {}) {
  if (!INQUIRY_URL || !user) return
  const body = JSON.stringify({
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    method,
    source,
    page: window.location.href,
  })
  try {
    fetch(INQUIRY_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, keepalive: true }).catch(() => {})
  } catch {
    /* ignore */
  }
}

export function signOut() {
  localStorage.removeItem(KEY)
  window.google?.accounts?.id?.disableAutoSelect()
  window.dispatchEvent(new Event(EVENT))
}

export function useUser() {
  const [user, setUser] = useState(getUser)
  useEffect(() => {
    const sync = () => setUser(getUser())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return user
}
