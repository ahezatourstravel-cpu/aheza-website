# How to Connect Reviews to a Permanent Google Sheet
## Free, No Server Needed — Reviews Appear for ALL Visitors Automatically

Right now, when a visitor submits a review on your website, it should
be saved permanently and shown to every other visitor — not just the
person who wrote it. To make that work on a plain HTML/CSS/JS website,
we use a free Google Sheet as the database, connected through a small
Google Apps Script.

This takes about 10 minutes and costs nothing.

---

## STEP 1 — Create the Spreadsheet

1. Go to https://sheets.google.com
2. Click **Blank** to create a new spreadsheet
3. Rename it (top-left) to: `Aheza Reviews`
4. In the very first row, type these exact column headers:

   | A | B | C | D | E | F |
   |---|---|---|---|---|---|
   | timestamp | name | country | experience | stars | text |

   (Click cell A1, type `timestamp`, press Tab, type `name`, press Tab,
   and so on across the row.)

---

## STEP 2 — Add the Script

1. In your spreadsheet, click **Extensions** in the top menu
2. Click **Apps Script** — a new tab opens with a code editor
3. Delete any code already there (it usually says `function myFunction() {}`)
4. Open the file `GOOGLE_SHEETS_REVIEWS_SETUP.gs` (included in this folder)
5. Copy **all** of its contents and paste them into the Apps Script editor
6. Click the **disk/save icon** (or press Ctrl+S / Cmd+S)
7. You can name the project "Aheza Reviews API" if prompted

---

## STEP 3 — Deploy as a Web App

1. In the Apps Script editor, click the blue **Deploy** button (top-right)
2. Click **New deployment**
3. Click the **gear icon** next to "Select type" and choose **Web app**
4. Fill in:
   - **Description:** Aheza Reviews API
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone
5. Click **Deploy**
6. Google will ask you to authorize permissions — click **Authorize access**,
   choose your Google account, click **Advanced** if you see a warning screen,
   then **Go to Aheza Reviews API (unsafe)**, then **Allow**.
   (This warning is normal — it's your own script, just unverified by Google.)
7. You'll now see a **Web app URL** that looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```
   **Copy this entire URL.**

---

## STEP 4 — Connect It to Your Website

1. Open the file `assets/js/main.js`
2. Find this line near the top of the Reviews section:
   ```js
   const REVIEWS_API_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace the placeholder text with the URL you copied, e.g.:
   ```js
   const REVIEWS_API_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
   ```
4. Save the file and re-upload it to your hosting (or re-deploy the whole site)

---

## STEP 5 — Test It

1. Open your live website
2. Scroll to **Share Your Experience**, fill in a test review, and submit
3. Check your **Aheza Reviews** Google Sheet — a new row should appear instantly
4. Refresh the website (or open it in another browser/phone) — your review
   should now appear on the page for everyone, permanently

---

## How It Works

- Every review submitted on the site is sent to your Google Sheet and saved as a new row.
- Every time someone visits the Reviews section, the website asks the Google Sheet
  for the latest list of reviews and displays them — so all visitors always see
  the same, up-to-date list.
- You can open the Google Sheet anytime to view, edit, or delete any review manually.
  Deleting a row removes it from the website too.

---

## Notes & Limits

- Google Apps Script's free tier allows generous daily usage — more than enough
  for a small-to-medium tourism website. If you ever scale to thousands of
  reviews per day, you may want to migrate to a dedicated database, but this
  will comfortably handle normal traffic.
- Because **Who has access** is set to "Anyone," anyone with the URL could
  technically submit data to your sheet. This is normal for small business
  use cases. If you want extra protection later (basic spam filtering, a
  honeypot field, etc.), let your developer know and this can be added.

---

## Need Help?
Re-read this guide carefully, or contact your developer with this file attached.
