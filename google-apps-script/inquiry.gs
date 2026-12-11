/**
 * Arham Quant: website → "arhamquant_inquiry" Google Sheet.
 *
 * One web app records three kinds of rows, each on its own tab (tabs and headers are created automatically):
 *   - "Call Bookings": the "Book a free call" widget (type: 'call')
 *   - "Enquiries":     the "Private research enquiry" form (type: 'enquiry')
 *   - "Inquiries":     website sign-ins (stock search popup, portfolio analyser), as before
 *
 * Paste this into the sheet's Apps Script editor (Extensions → Apps Script),
 * then Deploy → New deployment → Web app, "Execute as: Me", "Who has access: Anyone".
 * Copy the web-app URL into the site's VITE_INQUIRY_URL (see README.md in this folder).
 * After editing, use Deploy → Manage deployments → Edit → Version: New version (keeps the same URL).
 */

// ── Settings ──────────────────────────────────────────────────────────────
// Call schedule in IST. Keep in step with CALL in src/data.js on the website.
const CALL_DAYS = [1, 2, 3, 4, 5] // 0 = Sunday … 6 = Saturday
const CALL_START = '09:30'
const CALL_END = '18:00' // last slot starts CALL_STEP minutes before this
const CALL_STEP = 30 // minutes per slot
const CALL_LEAD = 30 // a slot must start at least this many minutes from now
const CALL_CLOSED = [] // holidays, e.g. ['2026-12-25']
const SLOT_CAPACITY = 1 // how many calls can be booked in the same slot

// Email address that gets a short alert for every new booking / enquiry. Leave '' for none.
const NOTIFY_EMAIL = ''

const TZ = 'Asia/Kolkata'
const TABS = {
  call: {
    name: 'Call Bookings',
    headers: ['Booked at', 'Call date', 'Call time (IST)', 'Slot', 'Name', 'Mobile', 'Email', 'Note', 'Status', 'Page'],
  },
  enquiry: {
    name: 'Enquiries',
    headers: ['Received at', 'Name', 'Email', 'Mobile', 'Product', 'Horizon', 'Notes', 'Status', 'Page'],
  },
  signin: {
    name: 'Inquiries',
    headers: ['Timestamp', 'Name', 'Email', 'Mobile', 'Sign-in method', 'Source', 'Page'],
  },
}

// ── Web app entry points ──────────────────────────────────────────────────
function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(15000)
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    if (d.website) return json({ ok: true }) // honeypot filled: a bot, silently ignore
    if (d.type === 'call') return json(saveCall(d))
    if (d.type === 'enquiry') return json(saveEnquiry(d))
    return json(saveSignin(d))
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

// GET ?action=booked → slots that are already full, so the website greys them out.
// Plain GET (e.g. opening the URL in a browser) just confirms the app is live.
function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'booked') return json({ ok: true, booked: fullSlots() })
  return json({ ok: true, service: 'arhamquant_inquiry' })
}

// ── Handlers ──────────────────────────────────────────────────────────────
function saveCall(d) {
  const name = clean(d.name, 120)
  const rawPhone = String(d.phone || '').trim()
  const phone = clean(rawPhone, 20) // stored as text ("+91 …" would otherwise be read as a formula)
  const email = clean(d.email, 200).toLowerCase()
  const date = String(d.date || '')
  const time = String(d.time || '')
  if (!name || !/^\+91 [6-9]\d{9}$/.test(rawPhone)) return { ok: false, error: 'invalid details' }
  if (!validEmail(email)) return { ok: false, error: 'invalid email' }

  const check = checkSlot(date, time)
  if (check) return { ok: false, error: check }
  const key = date + ' ' + time
  const counts = slotCounts()
  if ((counts[key] || 0) >= SLOT_CAPACITY) return { ok: false, error: 'taken' }

  const label = clean(d.when, 80)
  sheetFor('call').appendRow([new Date(), date, time, key, name, phone, email, clean(d.note, 1000), 'New', clean(d.page, 300)])
  notify('New call booking: ' + label, [name, rawPhone, email, label, d.note ? 'Note: ' + d.note : ''])
  return { ok: true }
}

function saveEnquiry(d) {
  const name = clean(d.name, 120)
  const email = clean(d.email, 200).toLowerCase()
  if (!name || !validEmail(email)) return { ok: false, error: 'invalid details' }
  const row = [new Date(), name, email, clean(d.phone, 20), clean(d.product, 80), clean(d.horizon, 40), clean(d.notes, 2000), 'New', clean(d.page, 300)]
  sheetFor('enquiry').appendRow(row)
  notify('New website enquiry: ' + row[4], [name, email, row[3], 'Product: ' + row[4], 'Horizon: ' + row[5], row[6]])
  return { ok: true }
}

function saveSignin(d) {
  const email = clean(d.email, 200).toLowerCase()
  if (!validEmail(email)) return { ok: false, error: 'invalid email' }
  sheetFor('signin').appendRow([new Date(), clean(d.name, 120), email, clean(d.phone, 20), clean(d.method, 20), clean(d.source, 60), clean(d.page, 300)])
  return { ok: true }
}

// ── Slot rules (same as the website, re-checked here so they can't be bypassed) ──
function toMin(hhmm) {
  const p = String(hhmm).split(':')
  return Number(p[0]) * 60 + Number(p[1])
}

// Returns '' when the slot is bookable, otherwise 'invalid' | 'closed' | 'past'.
function checkSlot(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return 'invalid'
  const m = toMin(time)
  const start = toMin(CALL_START)
  const end = toMin(CALL_END)
  if (m < start || m + CALL_STEP > end || (m - start) % CALL_STEP) return 'closed'
  const p = date.split('-').map(Number)
  const weekday = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()
  if (CALL_DAYS.indexOf(weekday) < 0 || CALL_CLOSED.indexOf(date) >= 0) return 'closed'
  const now = new Date()
  const today = Utilities.formatDate(now, TZ, 'yyyy-MM-dd')
  const nowMin = toMin(Utilities.formatDate(now, TZ, 'HH:mm'))
  if (date < today || (date === today && m - nowMin < CALL_LEAD)) return 'past'
  return ''
}

// How many bookings each upcoming slot has, keyed 'YYYY-MM-DD HH:MM'. Rows marked "Cancelled" don't count.
function slotCounts() {
  const sheet = sheetFor('call')
  const n = sheet.getLastRow() - 1
  const counts = {}
  if (n < 1) return counts
  const today = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd')
  const rows = sheet.getRange(2, 2, n, 8).getValues() // Call date … Status
  rows.forEach(function (r) {
    const date = r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd') : String(r[0])
    const time = r[1] instanceof Date ? Utilities.formatDate(r[1], TZ, 'HH:mm') : String(r[1])
    if (date < today || /cancel/i.test(String(r[7]))) return
    const key = date + ' ' + time
    counts[key] = (counts[key] || 0) + 1
  })
  return counts
}

function fullSlots() {
  const counts = slotCounts()
  return Object.keys(counts).filter(function (k) {
    return counts[k] >= SLOT_CAPACITY
  })
}

// ── Helpers ───────────────────────────────────────────────────────────────
function sheetFor(type) {
  const tab = TABS[type]
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(tab.name)
  if (!sheet) sheet = ss.insertSheet(tab.name)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(tab.headers)
    sheet.getRange(1, 1, 1, tab.headers.length).setFontWeight('bold').setBackground('#eef4fa')
    sheet.setFrozenRows(1)
    // Keep dates, times and slot keys as plain text so Sheets doesn't reformat them.
    if (type === 'call') sheet.getRange('B:D').setNumberFormat('@')
  }
  return sheet
}

function clean(v, max) {
  return String(v == null ? '' : v).trim().replace(/^[=+\-@]/, "'$&").slice(0, max) // block formula injection
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)
}

function notify(subject, lines) {
  if (!NOTIFY_EMAIL) return
  try {
    MailApp.sendEmail(NOTIFY_EMAIL, subject, lines.filter(String).join('\n') + '\n\nOpen the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl())
  } catch (err) {
    console.warn('notify failed: ' + err)
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
