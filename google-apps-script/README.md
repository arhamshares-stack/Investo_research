# Website → `arhamquant_inquiry` Google Sheet

Sheet: https://docs.google.com/spreadsheets/d/1sSFO5LGqWerNomW0frCQudTNfrldWfwuWuHknETZot4/edit

The website sends three kinds of rows to this sheet. Each lands on its own tab, which the script creates
(with bold, frozen headers) the first time it is needed:

| Tab | Filled by | Columns |
|---|---|---|
| **Call Bookings** | "Book a free call" widget (homepage, top right) | Booked at · Call date · Call time (IST) · Slot · Name · Mobile · Email · Note · Status · Page |
| **Enquiries** | "Private research enquiry" form (homepage, bottom) | Received at · Name · Email · Mobile · Product · Horizon · Notes · Status · Page |
| **Inquiries** | Website sign-ins (stock search popup, portfolio analyser) | Timestamp · Name · Email · Mobile · Sign-in method · Source · Page |

New rows get the Status **New**. Change it as you work through them (e.g. Called, Done). Typing
**Cancelled** in a booking's Status frees that slot again on the website.

## How call booking works

- Slots follow the schedule at the top of [`inquiry.gs`](inquiry.gs) and `CALL` in `src/data.js`:
  Mon–Fri, 9:30 AM – 6:00 PM IST, every 30 minutes. Keep the two in step if you change them.
- A slot closes 30 minutes before it starts, in IST, whatever the visitor's own time zone.
  At 12:35 PM, for example, 1:00 PM can no longer be picked but 1:30 PM can.
- Once a slot is booked it shows as unavailable to everyone else (`SLOT_CAPACITY = 1`; raise it if
  several people can take calls at once).
- The script checks every booking again on its side (working day, hours, not in the past, not already
  taken), so the rules can't be bypassed from the browser.
- Optional: put an email address in `NOTIFY_EMAIL` to get an alert for every booking and enquiry.
  Google will ask for one more permission (send email) when you deploy.

## One-time setup (about 5 minutes)

1. Open the sheet above → **Extensions → Apps Script**.
2. Delete the old code, paste in everything from [`inquiry.gs`](inquiry.gs), and click **Save**.
3. **First time:** click **Deploy → New deployment** → gear icon → **Web app**.
   - Description: `Website inquiries`
   - Execute as: **Me**
   - Who has access: **Anyone**

   **Already deployed before:** click **Deploy → Manage deployments → ✏️ Edit → Version: New version →
   Deploy** instead. The URL stays the same, so you can skip step 5.
4. Approve the permissions with the Google account that owns the sheet, and copy the **Web app URL**
   (it ends in `/exec`).
5. Add it to the website:
   - **Vercel:** Project → Settings → Environment Variables → add `VITE_INQUIRY_URL` = the URL → then
     **Redeploy** (Vite reads env vars at build time, so a redeploy is required).
   - **Local dev:** put `VITE_INQUIRY_URL=...` in `.env` and restart `npm run dev`.

## Check it works

1. Open `<your /exec URL>` in a browser. It should say `{"ok":true,"service":"arhamquant_inquiry"}`.
2. Open `<your /exec URL>?action=booked`. It should say `{"ok":true,"booked":[]}`.
3. Book a call on the website. A row should appear in **Call Bookings** within a few seconds, and that
   slot should now be greyed out when you reload the website.
4. Send the enquiry form at the bottom of the homepage. A row should appear in **Enquiries**.

If `VITE_INQUIRY_URL` is not set, nothing is lost: the booking and the enquiry form fall back to opening the
visitor's email app with the details filled in, addressed to the research desk.
