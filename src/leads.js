import { INQUIRY_URL } from './auth.js'
import { CALL } from './data.js'

/* Talks to the Google Apps Script web app on the "Arham Quant Website Leads" sheet (google-apps-script/inquiry.gs).
   POST sends a text/plain body (a "simple" request, so no CORS preflight); Apps Script answers through a
   redirect that does allow cross-origin reads, so the reply ({ ok, error }) can be shown to the visitor. */

export const leadsEnabled = Boolean(INQUIRY_URL)

export async function sendLead(type, data) {
  if (!INQUIRY_URL) return { ok: false, error: 'not-configured' }
  try {
    const res = await fetch(INQUIRY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type, ...data, page: window.location.href }),
    })
    return await res.json()
  } catch {
    return { ok: false, error: 'network' }
  }
}

// Slots already booked by other visitors, as a Set of 'YYYY-MM-DD HH:MM' keys. Fails quietly to an empty Set.
export async function fetchBooked() {
  if (!INQUIRY_URL) return new Set()
  try {
    const res = await fetch(`${INQUIRY_URL}?action=booked`)
    const d = await res.json()
    return new Set(d.ok && Array.isArray(d.booked) ? d.booked : [])
  } catch {
    return new Set()
  }
}

/* ── IST calendar helpers (independent of the visitor's own time zone) ── */
const IST_OFFSET = 330 * 60000
const pad = (n) => String(n).padStart(2, '0')
const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

// "Now" as a Date whose UTC fields read as IST wall-clock time.
export const istNow = (t = Date.now()) => new Date(t + IST_OFFSET)

export const dateKey = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`

export function slotLabel(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`
}
export const slotKey = (date, min) => `${date} ${pad(Math.floor(min / 60))}:${pad(min % 60)}`

const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/* The next CALL.daysShown working days, each with its slots marked open / past / booked.
   Today is skipped once it has no slot left. */
export function buildDays(booked = new Set(), at = Date.now()) {
  const now = istNow(at)
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes()
  const start = toMin(CALL.start)
  const end = toMin(CALL.end)
  const days = []
  for (let i = 0; days.length < CALL.daysShown && i < 30; i++) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i))
    const key = dateKey(d)
    if (!CALL.days.includes(d.getUTCDay()) || CALL.closed.includes(key)) continue
    const slots = []
    for (let m = start; m + CALL.stepMinutes <= end; m += CALL.stepMinutes) {
      const past = i === 0 && m - nowMin < CALL.leadMinutes
      const taken = booked.has(slotKey(key, m))
      slots.push({ min: m, label: slotLabel(m), key: slotKey(key, m), open: !past && !taken, taken: taken && !past })
    }
    if (i === 0 && !slots.some((s) => s.open)) continue
    days.push({
      key,
      top: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAY[d.getUTCDay()],
      date: d.getUTCDate(),
      month: MON[d.getUTCMonth()],
      long: `${i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAY[d.getUTCDay()]}, ${d.getUTCDate()} ${MON[d.getUTCMonth()]}`,
      slots,
    })
  }
  return days
}

// Google Calendar "add event" link for a booked call (times in IST).
export function calendarLink(date, min, title) {
  const [y, mo, d] = date.split('-').map(Number)
  const startUtc = Date.UTC(y, mo - 1, d, 0, min) - IST_OFFSET
  const fmt = (t) =>
    new Date(t)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')
  const dates = `${fmt(startUtc)}/${fmt(startUtc + CALL.callMinutes * 60000)}`
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${dates}`
}
