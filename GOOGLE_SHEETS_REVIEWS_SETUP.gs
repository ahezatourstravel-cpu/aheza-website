/**
 * AHEZA TOURS — Reviews Backend (Google Apps Script)
 * ----------------------------------------------------
 * This script turns a Google Sheet into a free, permanent, shared
 * database for guest reviews submitted on the website. Every visitor
 * who submits a review will be saved here AND instantly visible to
 * every other visitor of the site — no manual work needed from you.
 *
 * SETUP INSTRUCTIONS — see GOOGLE_SHEETS_REVIEWS_SETUP.md for the
 * full step-by-step guide. Short version:
 *
 * 1. Go to https://sheets.google.com and create a new blank spreadsheet.
 *    Name it "Aheza Reviews".
 * 2. In Row 1, add these exact column headers (A1:F1):
 *    timestamp | name | country | experience | stars | text
 * 3. In the spreadsheet, click Extensions > Apps Script.
 * 4. Delete any starter code and paste in THIS ENTIRE FILE.
 * 5. Click Deploy > New deployment.
 *    - Click the gear icon next to "Select type" and choose "Web app".
 *    - Description: "Aheza Reviews API"
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Click Deploy. Authorize the permissions when prompted.
 * 7. Copy the "Web app URL" you're given (ends in /exec).
 * 8. Paste that URL into assets/js/main.js where it says
 *    REVIEWS_API_URL = 'PASTE_YOUR_URL_HERE'
 *
 * That's it — reviews submitted on the live site will now appear
 * for every visitor, permanently, with zero further work from you.
 */

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);

  const reviews = rows.map(row => {
    const obj = {};
    headers.forEach((h, i) => obj[h] = row[i]);
    return obj;
  }).reverse(); // newest first

  return ContentService
    .createTextOutput(JSON.stringify({ success: true, reviews: reviews }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date().toISOString(),
      data.name || 'Traveller',
      data.country || '',
      data.experience || '',
      data.stars || 5,
      data.text || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
