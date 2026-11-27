/**
 * SCREEN Academy – website enquiry form → Google Sheet
 *
 * Paste this whole file into Extensions → Apps Script of the enquiries Google Sheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: see SETUP-FORMS.md in the website project.
 */

// ---- Settings you can change ----
// ID of the enquiries Google Sheet: the long code in its address, between /d/ and /edit.
const SHEET_ID = '1jr2hehvovcv2p72lIwSGOeffEserIYxPXfvtdYChMJs';
const SHEET_NAME = 'Enquiries';           // tab the rows are written to (created if missing)
const NOTIFY_EMAIL = 'invinciblecosmic16@gmail.com';                  // e.g. 'enquiries@yourdomain.org' – leave '' to turn off email alerts
const ALLOWED_TYPES = [
  'General enquiry', 'Fellowship query', 'Partner institute', 'Film Club / Masterclass',
  'Membership nomination or query', 'Patron enquiry', 'Organisational partnership', 'Media and press',
];
// ---------------------------------

const HEADERS = ['Received at', 'Enquiry type', 'Name', 'Email', 'Phone', 'Organisation',
  'Message', 'Extra details', 'Sent from page', 'Status'];
const CORE = ['name', 'email', 'phone', 'organisation', 'message', 'enquiryType', 'page', 'website', 'elapsed', 'privacy'];

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Spam guards: hidden "website" field must be empty, and the form must take > 3 seconds to fill.
    if (p.website) return json({ ok: true });            // pretend success to bots
    if (Number(p.elapsed || 0) < 3000) return json({ ok: false, error: 'too_fast' });

    const name = clean(p.name, 120);
    const email = clean(p.email, 160);
    const message = clean(p.message, 4000);
    const type = ALLOWED_TYPES.indexOf(p.enquiryType) >= 0 ? p.enquiryType : 'General enquiry';
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: 'invalid' });
    }

    const extras = Object.keys(p)
      .filter(function (k) { return CORE.indexOf(k) < 0; })
      .map(function (k) { return label(k) + ': ' + clean(p[k], 300); })
      .join('\n');

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      sheet.appendRow([new Date(), type, name, email, clean(p.phone, 40), clean(p.organisation, 160),
        message, extras, clean(p.page, 200), 'New'].map(safeCell));
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: email,
        subject: 'New website enquiry: ' + type + ' – ' + name,
        body: 'Type: ' + type + '\nName: ' + name + '\nEmail: ' + email + '\nPhone: ' + (p.phone || '-') +
          '\nOrganisation: ' + (p.organisation || '-') + '\n\n' + message + (extras ? '\n\n' + extras : '') +
          '\n\nAll enquiries: ' + SpreadsheetApp.openById(SHEET_ID).getUrl(),
      });
    }
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'server' });
  }
}

// Visiting the web-app URL in a browser shows this – handy to confirm the deployment works.
function doGet() {
  return json({ ok: true, service: 'SCREEN Academy enquiries' });
}

function getSheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function clean(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }
// Stop spreadsheet formula injection (cells starting with = + - @).
function safeCell(v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; }
function label(k) { return k.replace(/([A-Z])/g, ' $1').replace(/^./, function (c) { return c.toUpperCase(); }); }
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor to check the script can write to the Sheet.
function setupCheck() {
  const sheet = getSheet();
  console.log('OK: can write to ' + sheet.getParent().getName() + ' / ' + sheet.getName());
}
