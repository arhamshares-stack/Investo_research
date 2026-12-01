# Website sign-ins → `arhamquant_inquiry` Google Sheet

Every time a visitor logs in on the website (stock search popup, portfolio analyser), a row is added to the
**arhamquant_inquiry** sheet, on the **Inquiries** tab:

| Timestamp | Name | Email | Mobile | Sign-in method | Source | Page |
|---|---|---|---|---|---|---|

Sheet: https://docs.google.com/spreadsheets/d/1sSFO5LGqWerNomW0frCQudTNfrldWfwuWuHknETZot4/edit

## One-time setup (about 5 minutes)

1. Open the sheet above → **Extensions → Apps Script**.
2. Delete the sample code, paste in everything from [`inquiry.gs`](inquiry.gs), and click **Save**.
3. Click **Deploy → New deployment** → gear icon → **Web app**.
   - Description: `Website inquiries`
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions with the Google account that owns the sheet, and copy the
   **Web app URL** (it ends in `/exec`).
5. Add it to the website:
   - **Vercel:** Project → Settings → Environment Variables → add `VITE_INQUIRY_URL` = the URL → then
     **Redeploy** (Vite reads env vars at build time, so a redeploy is required).
   - **Local dev:** put `VITE_INQUIRY_URL=...` in `.env` and restart `npm run dev`.

Check it works: open the `/exec` URL in a browser; it should say `{"ok":true,"service":"arhamquant_inquiry"}`.
Then log in on the website and a new row should appear within a few seconds.

If you later edit `inquiry.gs`, use **Deploy → Manage deployments → Edit → Version: New version** so the
URL stays the same.
