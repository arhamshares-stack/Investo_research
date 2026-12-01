/**
 * Arham Quant: website sign-ins → "arhamquant_inquiry" Google Sheet.
 *
 * Paste this into the sheet's Apps Script editor (Extensions → Apps Script),
 * then Deploy → New deployment → Web app, "Execute as: Me", "Who has access: Anyone".
 * Copy the web-app URL into the site's VITE_INQUIRY_URL (see README.md in this folder).
 */

const SHEET_NAME = 'Inquiries'
const HEADERS = ['Timestamp', 'Name', 'Email', 'Mobile', 'Sign-in method', 'Source', 'Page']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    const clean = (v, max) => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, max) // block formula injection
    const email = clean(d.email, 200).toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return json({ ok: false, error: 'invalid email' })

    const sheet = getSheet()
    sheet.appendRow([
      new Date(),
      clean(d.name, 120),
      email,
      clean(d.phone, 20),
      clean(d.method, 20),
      clean(d.source, 60),
      clean(d.page, 300),
    ])
    return json({ ok: true })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

// Visiting the web-app URL in a browser just confirms it is live.
function doGet() {
  return json({ ok: true, service: 'arhamquant_inquiry' })
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
    sheet.setFrozenRows(1)
  }
  return sheet
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
