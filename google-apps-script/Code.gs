/**
 * Contact-form receiver for the Gayatri Green Energy website.
 *
 * Paste this into the Apps Script editor of the Google Sheet that should
 * collect enquiries (Extensions → Apps Script), then deploy it as a Web app.
 * Full steps: SETUP_GOOGLE_SHEET.md in the website repo.
 *
 * On every form submission it:
 *   1. adds a row to the "Enquiries" tab of this spreadsheet, and
 *   2. emails the enquiry to NOTIFY_EMAIL (Reply goes straight to the visitor).
 */

// Where enquiry emails go. Leave empty to send to the Google account that
// deployed this script.
const NOTIFY_EMAIL = '';

const SHEET_NAME = 'Enquiries';
const HEADERS = ['Date & Time', 'Name', 'Email', 'Phone', 'Company', 'Message', 'Status'];
const MAX_FIELD_LENGTH = 5000;

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Honeypot: real visitors never see or fill the "website" field; bots do.
    // Pretend success so the bot doesn't retry.
    if (data.website) return json({ ok: true });

    const entry = {
      name: clean(data.name),
      email: clean(data.email),
      phone: clean(data.phone),
      company: clean(data.company),
      message: clean(data.message),
    };

    if (!entry.name || !entry.email || !entry.message) {
      return json({ ok: false, error: 'Name, email and message are required.' });
    }

    saveRow(entry);
    sendEmail(entry);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Server error. Please try again.' });
  }
}

// Visiting the web-app URL in a browser shows this — handy to check the
// deployment is live.
function doGet() {
  return json({ ok: true, message: 'Contact form endpoint is running.' });
}

function saveRow(entry) {
  // Two submissions at the same moment must not write into the same row.
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      safeCell(entry.name),
      safeCell(entry.email),
      safeCell(entry.phone),
      safeCell(entry.company),
      safeCell(entry.message),
      'New',
    ]);
  } finally {
    lock.releaseLock();
  }
}

function sendEmail(entry) {
  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  const sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const body = [
    'New enquiry from the website contact form:',
    '',
    'Name:    ' + entry.name,
    'Email:   ' + entry.email,
    'Phone:   ' + (entry.phone || '—'),
    'Company: ' + (entry.company || '—'),
    '',
    'Message:',
    entry.message,
    '',
    'All enquiries: ' + sheetUrl,
  ].join('\n');

  const options = { name: 'Website Enquiry' };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) options.replyTo = entry.email;

  MailApp.sendEmail(to, 'New website enquiry from ' + entry.name, body, options);
}

function clean(value) {
  return String(value == null ? '' : value).trim().slice(0, MAX_FIELD_LENGTH);
}

// A value starting with = + - @ would be run as a spreadsheet formula;
// a leading apostrophe makes Sheets store it as plain text.
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
