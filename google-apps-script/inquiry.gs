/**
 * Arham Quant: website → "Arham Quant Website Leads" Google Sheet, plus confirmation emails.
 *
 * One web app (an HTTPS API the website calls) records three kinds of rows, each on its own tab:
 *   - "Call Bookings": the "Book a free call" widget        (type: 'call')
 *   - "Enquiries":     the "Private research enquiry" form   (type: 'enquiry')
 *   - "Sign-ins":      website sign-ins (stock search popup, portfolio analyser)
 *
 * For every call booking and enquiry it also sends two emails:
 *   - to NOTIFY_EMAIL (the research desk): the full details, with Reply-To set to the client
 *   - to the client: a confirmation of their booking / enquiry
 * Emails go out from the Google account that deploys this script (MailApp; ~100 recipients a day on a
 * free Gmail account, 1,500 on Google Workspace).
 *
 * Setup (see README.md in this folder):
 *   Open the sheet → Extensions → Apps Script → paste this file → Save → Deploy → New deployment →
 *   type "Web app", Execute as "Me", Who has access "Anyone" → Deploy → allow the permissions →
 *   copy the web-app URL into the website's VITE_INQUIRY_URL.
 * After editing: Deploy → Manage deployments → Edit (pencil) → Version: "New version" → Deploy (same URL).
 */

// ── Settings ──────────────────────────────────────────────────────────────
// The spreadsheet rows are written to. Used when the script is not opened from the sheet itself.
const SHEET_ID = '1QETHDeFAm5M4zUAitDM8RLw5TciAAYtWX9uPJTtcs00'

// Call schedule in IST. Keep in step with CALL in src/data.js on the website.
const CALL_DAYS = [1, 2, 3, 4, 5, 6] // Mon – Sat (0 = Sunday … 6 = Saturday)
const CALL_START = '09:30'
const CALL_END = '18:00' // last slot starts CALL_STEP minutes before this
const CALL_STEP = 30 // minutes per slot
const CALL_MINUTES = 15 // length of the call, for the calendar link in the email
const CALL_LEAD = 30 // a slot must start at least this many minutes from now
const CALL_CLOSED = [] // holidays, e.g. ['2026-12-25']
const SLOT_CAPACITY = 1 // calls that can be booked in the same slot; once reached, the slot shows "Full"

// Emails
// Company inbox(es) that get every new booking and enquiry. Add as many as you like; use [] for none.
const NOTIFY_EMAILS = ['rachitsurati18@gmail.com', 'second-company-email@example.com'] // TODO: replace both with the company emails
const NOTIFY_EMAIL = NOTIFY_EMAILS.join(',') // one email is sent to all of them together
const REPLY_TO = NOTIFY_EMAILS[0] || '' // where a client's reply to their confirmation goes (one address)
const SEND_CLIENT_EMAIL = true // confirmation email to the client
const BRAND = 'Arham Quant'
const DESK_PHONE = '+91 261-6794070'
const SEBI_LINE = 'Arham Quant Research Pvt. Ltd. · SEBI Registered Research Analyst · Reg. No. INH000032832'

const TZ = 'Asia/Kolkata'
const TABS = {
  call: {
    name: 'Call Bookings',
    headers: ['Booked at', 'Call date', 'Call time (IST)', 'Slot', 'Name', 'Mobile', 'Email', 'Note', 'Status', 'Page'],
  },
  enquiry: {
    name: 'Enquiries',
    headers: ['Received at', 'Name', 'Email', 'Mobile', 'Product', 'Query type', 'Notes', 'Status', 'Page'],
  },
  signin: {
    name: 'Sign-ins',
    headers: ['Timestamp', 'Name', 'Email', 'Mobile', 'Sign-in method', 'Source', 'Page'],
  },
}

// ── Web app entry points ──────────────────────────────────────────────────
function doPost(e) {
  const mails = [] // sent after the lock is released, so a slow email never holds up another booking
  let result
  const lock = LockService.getScriptLock()
  try {
    lock.waitLock(20000)
  } catch (err) {
    return json({ ok: false, error: 'busy' })
  }
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    if (d.website) result = { ok: true } // honeypot filled: a bot, silently ignore
    else if (d.type === 'call') result = saveCall(d, mails)
    else if (d.type === 'enquiry') result = saveEnquiry(d, mails)
    else result = saveSignin(d)
  } catch (err) {
    result = { ok: false, error: String(err) }
  } finally {
    lock.releaseLock()
  }
  if (result.ok && mails.length) result.emailed = sendMails(mails)
  return json(result)
}

// GET ?action=booked → slots that are already full, so the website shows them as "Full".
// Plain GET (e.g. opening the URL in a browser) just confirms the app is live.
function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'booked') return json({ ok: true, booked: fullSlots() })
  return json({ ok: true, service: 'arhamquant-leads' })
}

// ── Handlers ──────────────────────────────────────────────────────────────
function saveCall(d, mails) {
  const name = clean(d.name, 120)
  const rawPhone = String(d.phone || '').trim()
  const email = String(d.email || '').trim().toLowerCase().slice(0, 200)
  const date = String(d.date || '')
  const time = String(d.time || '')
  const note = String(d.note || '').trim().slice(0, 1000)
  if (!name || !/^\+91 [6-9]\d{9}$/.test(rawPhone)) return { ok: false, error: 'invalid details' }
  if (!validEmail(email)) return { ok: false, error: 'invalid email' }

  const check = checkSlot(date, time)
  if (check) return { ok: false, error: check }
  const key = date + ' ' + time
  const counts = slotCounts()
  const already = counts[key] || 0
  if (already >= SLOT_CAPACITY) return { ok: false, error: 'taken' }

  const when = whenLabel(date, time)
  sheetFor('call').appendRow([new Date(), date, time, key, name, clean(rawPhone, 20), clean(email, 200), clean(note, 1000), 'New', clean(d.page, 300)])
  SpreadsheetApp.flush()

  const first = String(d.name).trim().split(/\s+/)[0]
  if (NOTIFY_EMAIL) {
    mails.push({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: 'New call booking: ' + String(d.name).trim() + ' · ' + when,
      html: deskMail('New call booking', [
        ['When', when],
        ['Name', d.name],
        ['Mobile', rawPhone],
        ['Email', email],
        ['Note', note || '—'],
      ]),
    })
  }
  if (SEND_CLIENT_EMAIL) {
    mails.push({
      to: email,
      replyTo: REPLY_TO,
      subject: 'Your call with ' + BRAND + ' is booked: ' + when,
      html: clientMail(
        'Your call is booked',
        'Hi ' + first + ',',
        'Thank you for booking a free call with the ' + BRAND + ' research desk. Our analyst will call you at the time below.',
        [
          ['When', when],
          ['Length', CALL_MINUTES + ' minutes'],
          ['We will call', rawPhone],
        ],
        '<p style="margin:18px 0 0"><a href="' + calendarLink(date, time) + '" style="display:inline-block;padding:10px 18px;border-radius:8px;background:#0f7b5a;color:#ffffff;text-decoration:none;font-weight:600">Add to Google Calendar</a></p>' +
          '<p style="margin:18px 0 0">Need to change the time? Just reply to this email or call us on ' + DESK_PHONE + '.</p>'
      ),
    })
  }
  return { ok: true, full: already + 1 >= SLOT_CAPACITY }
}

function saveEnquiry(d, mails) {
  const name = clean(d.name, 120)
  const email = String(d.email || '').trim().toLowerCase().slice(0, 200)
  const rawPhone = String(d.phone || '').trim()
  if (!name || !validEmail(email)) return { ok: false, error: 'invalid details' }
  if (!/^\+91 [6-9]\d{9}$/.test(rawPhone)) return { ok: false, error: 'invalid phone' }
  const product = String(d.product || '').trim().slice(0, 80)
  const horizon = String(d.topic || d.horizon || '').trim().slice(0, 80)
  const notes = String(d.notes || '').trim().slice(0, 2000)
  sheetFor('enquiry').appendRow([new Date(), name, clean(email, 200), clean(rawPhone, 20), clean(product, 80), clean(horizon, 80), clean(notes, 2000), 'New', clean(d.page, 300)])

  const first = String(d.name).trim().split(/\s+/)[0]
  if (NOTIFY_EMAIL) {
    mails.push({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: 'New website enquiry: ' + String(d.name).trim() + (product ? ' · ' + product : ''),
      html: deskMail('New website enquiry', [
        ['Name', d.name],
        ['Email', email],
        ['Mobile', rawPhone],
        ['Product', product || '—'],
        ['Query type', horizon || '—'],
        ['Message', notes || '—'],
      ]),
    })
  }
  if (SEND_CLIENT_EMAIL) {
    mails.push({
      to: email,
      replyTo: REPLY_TO,
      subject: 'We have received your enquiry · ' + BRAND,
      html: clientMail(
        'Enquiry received',
        'Hi ' + first + ',',
        'Thank you for writing to the ' + BRAND + ' research desk. We have received your enquiry and an analyst will get back to you within one working day.',
        [
          ['Product', product || '—'],
          ['Query type', horizon || '—'],
          ['Your message', notes || '—'],
          ['Mobile', rawPhone],
        ],
        '<p style="margin:18px 0 0">For anything urgent, call us on ' + DESK_PHONE + ' (Mon – Sat, 9:30 AM – 6:00 PM IST) or reply to this email.</p>'
      ),
    })
  }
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
    if (!date || date < today || /cancel/i.test(String(r[7]))) return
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

// "Tue, 23 Dec 2026 at 11:00 AM IST"
function whenLabel(date, time) {
  const p = date.split('-').map(Number)
  const day = new Date(Date.UTC(p[0], p[1] - 1, p[2]))
  const m = toMin(time)
  const h = Math.floor(m / 60)
  const mm = ('0' + (m % 60)).slice(-2)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return days[day.getUTCDay()] + ', ' + p[2] + ' ' + months[p[1] - 1] + ' ' + p[0] + ' at ' + (((h + 11) % 12) + 1) + ':' + mm + ' ' + (h < 12 ? 'AM' : 'PM') + ' IST'
}

function calendarLink(date, time) {
  const p = date.split('-').map(Number)
  const start = Date.UTC(p[0], p[1] - 1, p[2], 0, toMin(time)) - 330 * 60000 // IST → UTC
  const fmt = function (t) {
    return new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  }
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(BRAND + ' research call') +
    '&dates=' + fmt(start) + '/' + fmt(start + CALL_MINUTES * 60000) +
    '&details=' + encodeURIComponent('Free call with the ' + BRAND + ' research desk. Desk: ' + DESK_PHONE)
}

// ── Emails ────────────────────────────────────────────────────────────────
// Returns true if every email went out. A failed email never undoes the saved row.
function sendMails(mails) {
  let ok = true
  mails.forEach(function (m) {
    try {
      const opts = { to: m.to, subject: m.subject, htmlBody: m.html, name: BRAND }
      if (m.replyTo) opts.replyTo = m.replyTo
      MailApp.sendEmail(opts)
    } catch (err) {
      ok = false
      console.warn('email to ' + m.to + ' failed: ' + err)
    }
  })
  return ok
}

function rowsHtml(rows) {
  return rows
    .map(function (r) {
      return '<tr><td style="padding:8px 12px;color:#5b6b7f;white-space:nowrap;vertical-align:top;border-bottom:1px solid #e6edf3">' + esc(r[0]) +
        '</td><td style="padding:8px 12px;color:#0f1b2d;font-weight:600;border-bottom:1px solid #e6edf3">' + esc(r[1]).replace(/\n/g, '<br>') + '</td></tr>'
    })
    .join('')
}

function shell(inner) {
  return '<div style="background:#f3f6f9;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.55;color:#0f1b2d">' +
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e1e8ef;border-radius:12px;overflow:hidden">' +
    '<div style="background:#0f1b2d;color:#ffffff;padding:16px 24px;font-size:17px;font-weight:700;letter-spacing:0.2px">' + BRAND + '</div>' +
    '<div style="padding:24px">' + inner + '</div>' +
    '<div style="padding:14px 24px;background:#f7f9fb;border-top:1px solid #e6edf3;font-size:11.5px;color:#6b7a8c">' + esc(SEBI_LINE) +
    '<br>Investments in securities market are subject to market risks. Read all related documents carefully before investing.</div>' +
    '</div></div>'
}

function deskMail(title, rows) {
  return shell(
    '<h2 style="margin:0 0 14px;font-size:18px">' + esc(title) + '</h2>' +
      '<table style="border-collapse:collapse;width:100%">' + rowsHtml(rows) + '</table>' +
      '<p style="margin:18px 0 0">Reply to this email to write to the client directly. ' +
      '<a href="' + spreadsheet().getUrl() + '" style="color:#0f7b5a">Open the sheet</a></p>'
  )
}

function clientMail(title, hello, intro, rows, extra) {
  return shell(
    '<h2 style="margin:0 0 14px;font-size:18px">' + esc(title) + '</h2>' +
      '<p style="margin:0 0 6px">' + esc(hello) + '</p>' +
      '<p style="margin:0 0 16px">' + esc(intro) + '</p>' +
      '<table style="border-collapse:collapse;width:100%">' + rowsHtml(rows) + '</table>' +
      extra +
      '<p style="margin:22px 0 0">Regards,<br><b>Research Desk, ' + BRAND + '</b><br>' + DESK_PHONE + '</p>'
  )
}

function esc(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// ── Helpers ───────────────────────────────────────────────────────────────
function spreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SHEET_ID)
}

function sheetFor(type) {
  const tab = TABS[type]
  const ss = spreadsheet()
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

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

// Run once from the editor (select "testEmail" → Run) to grant the email permission and check delivery.
function testEmail() {
  MailApp.sendEmail({ to: NOTIFY_EMAIL, subject: BRAND + ' website: email test', htmlBody: shell('<p>Emails from the website are working.</p>'), name: BRAND })
}
