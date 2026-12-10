// Nexora AI order log for Google Sheets.
// Setup: open a new Google Sheet > Extensions > Apps Script, paste this file,
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone),
// then put the web app URL into ORDERS_URL in index.html.
const SHEET_NAME = 'Orders';

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Time', 'Plan', 'Duration', 'Total', 'Name', 'Email', 'Payment', 'Sent from', 'TrxID', 'Status']);
    sh.setFrozenRows(1);
  }
  let d = {};
  try { d = JSON.parse(e.postData.contents); } catch (err) {}
  // Text only, short, and never treated as a formula.
  const clean = v => String(v == null ? '' : v).slice(0, 200).replace(/^[=+\-@]/, "'$&");
  sh.appendRow([new Date(), clean(d.plan), clean(d.duration), clean(d.total), clean(d.name), clean(d.email),
    clean(d.payment), clean(d.sender), clean(d.trx), 'New']);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
