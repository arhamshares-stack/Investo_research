# Website → "Arham Quant Website Leads" Google Sheet + emails

Sheet: https://docs.google.com/spreadsheets/d/1QETHDeFAm5M4zUAitDM8RLw5TciAAYtWX9uPJTtcs00/edit

[`inquiry.gs`](inquiry.gs) is a Google Apps Script **web app**: a small HTTPS API that the website calls.
The website sends each booking or enquiry to it, and it writes the row to the sheet and sends the emails.
It needs no server, no API keys and no paid service.

| Tab | Filled by | Columns |
|---|---|---|
| **Call Bookings** | "Book a free call" widget (homepage, top right) | Booked at · Call date · Call time (IST) · Slot · Name · Mobile · Email · Note · Status · Page |
| **Enquiries** | "Private research enquiry" form (homepage, bottom) | Received at · Name · Email · Mobile · Product · Horizon · Notes · Status · Page |
| **Sign-ins** | Website sign-ins (stock search popup, portfolio analyser) | Timestamp · Name · Email · Mobile · Sign-in method · Source · Page |

New rows get the Status **New**; the Status cell has a dropdown (bookings: New, Confirmed, Done, No-show,
Cancelled; enquiries: New, Contacted, Converted, Closed). Setting a booking to **Cancelled** frees that slot
again on the website.

## Emails

For every call booking and every enquiry the script sends two emails:

- **To the research desk** (`NOTIFY_EMAIL`, set to rachitsurati18@gmail.com): all the details. Its
  Reply-To is the client, so pressing Reply writes straight to them.
- **To the client**: a confirmation. For a call it shows the date and time and has an "Add to Google
  Calendar" button. For an enquiry it repeats what they sent. Its Reply-To is `REPLY_TO`.

The emails are sent from the Google account that deploys the script, with the sender name "Arham Quant".
A free Gmail account can send to about 100 recipients a day, which is about 50 bookings or enquiries.
Google Workspace allows 1,500. If an email fails, the row is still saved.

## How call booking works

- Slots follow the schedule at the top of [`inquiry.gs`](inquiry.gs) and `CALL` in `src/data.js`:
  **Mon – Sat**, 9:30 AM – 6:00 PM IST, every 30 minutes. Keep the two in step if you change them.
- A slot closes 30 minutes before it starts, in IST, whatever the visitor's own time zone.
  At 12:35 PM, for example, 1:00 PM can no longer be picked but 1:30 PM can.
- Once a slot has `SLOT_CAPACITY` bookings (1 by default), it shows as **Full** to everyone. The website
  rechecks full slots every minute and whenever a visitor returns to the tab.
- If two people book the same slot at the same moment, the script handles them one at a time, using a
  lock. The first gets the slot. The second is told it is no longer available and is asked to pick another time.
- The script checks every booking itself: the day, the hours, that the slot is not in the past and not
  already full. So the rules cannot be bypassed from the browser.

## One-time setup (about 5 minutes)

1. Open the sheet above, then **Extensions → Apps Script**.
2. Delete whatever code is there, paste in everything from [`inquiry.gs`](inquiry.gs), and click **Save**.
3. In the function dropdown at the top, pick **testEmail** and click **Run**. Approve the permissions
   (Advanced → Go to project → Allow). A test email should arrive at rachitsurati18@gmail.com.
4. Click **Deploy → New deployment**, click the gear icon and choose **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Add it to the website:
   - **Vercel:** Project → Settings → Environment Variables → add `VITE_INQUIRY_URL` = the URL, then
     **Redeploy**. Vite reads env vars at build time, so a redeploy is required.
   - **Local dev:** put `VITE_INQUIRY_URL=...` in `.env` and restart `npm run dev`.

**After changing the script later:** Deploy → Manage deployments → ✏️ Edit → Version: **New version** →
Deploy. The URL stays the same.

## Check it works

1. Open `<your /exec URL>` in a browser. It should show `{"ok":true,"service":"arhamquant-leads"}`.
2. Open `<your /exec URL>?action=booked`. It should show `{"ok":true,"booked":[]}`.
3. Book a call on the website. A row should appear in **Call Bookings** within a few seconds, both emails
   should arrive, and the slot should show **Full** in another browser.
4. Send the enquiry form at the bottom of the homepage. A row should appear in **Enquiries**, and both
   emails should arrive.

If `VITE_INQUIRY_URL` is not set, nothing is lost. The booking widget and the enquiry form open the
visitor's email app with the details filled in, addressed to the research desk.
