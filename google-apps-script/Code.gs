/**
 * Contact-form receiver for the Gayatri Green Energy website.
 *
 * Paste this into the Apps Script editor of the Google Sheet that should
 * collect enquiries (Extensions → Apps Script), then deploy it as a Web app.
 * Full steps: SETUP_GOOGLE_SHEET.md in the website repo.
 *
 * On every form submission it:
 *   1. checks the entry is real (validation, spam trap, rate limits),
 *   2. adds a row to the "Enquiries" tab of this spreadsheet, and
 *   3. emails the enquiry to NOTIFY_EMAIL (Reply goes straight to the visitor).
 *
 * Visitors can only ADD an enquiry through this script. Nothing here ever
 * reads the sheet back or returns its contents.
 */

// Where enquiry emails go. Leave empty to send to the Google account that
// deployed this script.
const NOTIFY_EMAIL = '';

const SHEET_NAME = 'Enquiries';
const HEADERS = ['Date & Time', 'Name', 'Email', 'Phone', 'Company', 'Message', 'Status'];

// Field limits. The website form enforces the same limits.
const LIMITS = { name: 100, email: 150, phone: 30, company: 150, message: 3000 };

// Anti-spam limits. Apps Script cannot see a visitor's IP address, so these
// are site-wide: a bot flooding the form is stopped after a few entries
// instead of filling the sheet and using up the daily email quota.
const MAX_PER_MINUTE = 5;
const MAX_PER_DAY = 80;           // Free Gmail can send ~100 emails a day.
const DUPLICATE_WINDOW_SEC = 600; // Same email + message within 10 minutes is ignored.
const MAX_BODY_CHARS = 20000;     // Anything bigger is not a real enquiry.

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (!raw || raw.length > MAX_BODY_CHARS) return invalid();

    let data;
    try {
      data = JSON.parse(raw);
    } catch (parseErr) {
      return invalid();
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return invalid();

    // Honeypot: real visitors never see or fill the "website" field; bots do.
    // Pretend success so the bot doesn't retry.
    if (data.website) return json({ ok: true });

    const entry = {
      name: oneLine(clean(data.name, LIMITS.name)),
      email: oneLine(clean(data.email, LIMITS.email)).toLowerCase(),
      phone: oneLine(clean(data.phone, LIMITS.phone)),
      company: oneLine(clean(data.company, LIMITS.company)),
      message: clean(data.message, LIMITS.message),
    };

    if (!entry.name || !entry.email || !entry.message) {
      return json({ ok: false, error: 'Name, email and message are required.' });
    }
    if (!isEmail(entry.email)) {
      return json({ ok: false, error: 'Please enter a valid email address.' });
    }
    if (entry.phone && !/^[0-9+()\-.\s]{6,30}$/.test(entry.phone)) {
      return json({ ok: false, error: 'Please enter a valid phone number.' });
    }

    const limit = checkLimits(entry);
    if (limit === 'duplicate') return json({ ok: true }); // already received
    if (limit) {
      return json({ ok: false, error: 'Too many messages right now. Please try again later or call us.' });
    }

    saveRow(entry);
    if (canSendEmail()) sendEmail(entry);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Server error. Please try again.' });
  }
}

// Visiting the web-app URL in a browser shows this — handy to check the
// deployment is live. It never returns any enquiry data.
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

  const options = { name: 'Website Enquiry', replyTo: entry.email };
  MailApp.sendEmail(to, 'New website enquiry from ' + entry.name, body, options);
}

// Returns '' when the entry may be saved, 'duplicate' for a repeat of a
// recent entry, or 'limit' when the site-wide rate limit has been reached.
function checkLimits(entry) {
  const cache = CacheService.getScriptCache();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const dupKey = 'dup_' + hash(entry.email + '|' + entry.message);
    if (cache.get(dupKey)) return 'duplicate';

    const minuteKey = 'min_' + Math.floor(Date.now() / 60000);
    const dayKey = 'day_' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMdd');
    const perMinute = Number(cache.get(minuteKey) || 0);
    const perDay = Number(cache.get(dayKey) || 0);
    if (perMinute >= MAX_PER_MINUTE || perDay >= MAX_PER_DAY) return 'limit';

    cache.put(minuteKey, String(perMinute + 1), 120);
    cache.put(dayKey, String(perDay + 1), 21600); // 6 hours, the cache maximum
    cache.put(dupKey, '1', DUPLICATE_WINDOW_SEC);
    return '';
  } finally {
    lock.releaseLock();
  }
}

// Keeps a margin so a burst of spam can never use up the whole daily quota.
function canSendEmail() {
  try {
    return MailApp.getRemainingDailyQuota() > 5;
  } catch (err) {
    return true;
  }
}

function hash(text) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text);
  return Utilities.base64EncodeWebSafe(bytes).slice(0, 40);
}

function isEmail(value) {
  return /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[A-Za-z]{2,}$/.test(value);
}

function clean(value, max) {
  if (value == null || typeof value === 'object') return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '') // control characters
    .trim()
    .slice(0, max);
}

// Names, emails and the like never contain line breaks; removing them keeps
// them from breaking the email subject or layout.
function oneLine(value) {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

// A value starting with = + - @ (or a tab / carriage return) would be run
// as a spreadsheet formula; a leading apostrophe makes Sheets store it as
// plain text.
function safeCell(value) {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function invalid() {
  return json({ ok: false, error: 'Invalid request.' });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
