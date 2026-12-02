/**
 * Résumé mailer for utkarshs.com
 *
 * The "Get my résumé" form on the site posts the visitor's email here. This script
 * sends them the résumé PDF from your Gmail and logs the request in a Google Sheet
 * ("Résumé requests (utkarshs.com)", created on the first run).
 *
 * Setup (once):
 *   1. script.google.com → New project → paste this file over Code.gs → Save.
 *   2. Pick "setup" in the function menu → Run → allow the permissions it asks for.
 *      This checks the PDF can be read and creates the log sheet.
 *   3. Deploy → New deployment → type "Web app".
 *      Execute as: Me.  Who has access: Anyone.  → Deploy → copy the web app URL.
 *   4. In index.html, set RESUME_ENDPOINT to that URL, commit and push.
 *
 * To update the résumé: in Google Drive, right-click Utkarsh_Shukla_Resume.pdf →
 * File information → Manage versions → Upload new version. The file ID stays the
 * same, so nothing here needs to change.
 */

const RESUME_FILE_ID = '1mPyelUka-ebsvKBsZ61YP-A0S8FcGiMA'; // Utkarsh_Shukla_Resume.pdf in your Drive
const ATTACHMENT_NAME = 'Utkarsh_Shukla_Resume.pdf';
const DAILY_CAP = 40;                 // most résumés sent per day (Gmail allows ~100 for personal accounts)
const COOLDOWN_SECONDS = 6 * 60 * 60; // the same address gets at most one email per 6 hours
const TIMEZONE = 'America/Chicago';

const SUBJECT = 'Utkarsh Shukla: résumé';
const BODY =
  'Hi,\n\n' +
  'Thanks for asking. My résumé is attached.\n\n' +
  "If you'd like to talk, just reply to this email.\n\n" +
  'Utkarsh Shukla\n' +
  'Senior AI Engineer, Austin, TX\n' +
  'https://utkarshs.com';

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return reply_({ ok: true }); // hidden field only bots fill in

  const email = String(p.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply_({ ok: false, error: 'invalid_email' });
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return reply_({ ok: false, error: 'busy' });
  try {
    const cache = CacheService.getScriptCache();
    if (cache.get('sent:' + email)) return reply_({ ok: true }); // already sent recently

    const props = PropertiesService.getScriptProperties();
    const key = 'count:' + Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd');
    const count = Number(props.getProperty(key) || 0);
    if (count >= DAILY_CAP || MailApp.getRemainingDailyQuota() < 5) {
      return reply_({ ok: false, error: 'limit' });
    }

    const pdf = DriveApp.getFileById(RESUME_FILE_ID).getBlob().setName(ATTACHMENT_NAME);
    GmailApp.sendEmail(email, SUBJECT, BODY, { name: 'Utkarsh Shukla', attachments: [pdf] });

    props.setProperty(key, String(count + 1));
    cache.put('sent:' + email, '1', COOLDOWN_SECONDS);
    log_(email, p.page);
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'send_failed' });
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}

function doGet() {
  return reply_({ ok: true, service: 'resume-mailer' });
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function log_(email, page) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('sheetId');
  let sheet;
  if (id) {
    sheet = SpreadsheetApp.openById(id).getSheets()[0];
  } else {
    const ss = SpreadsheetApp.create('Résumé requests (utkarshs.com)');
    props.setProperty('sheetId', ss.getId());
    sheet = ss.getSheets()[0];
    sheet.appendRow(['Time', 'Email', 'Page']);
  }
  sheet.appendRow([new Date(), email, page || '']);
}

/** Run once from the editor: grants permissions, checks the PDF, creates the log sheet. */
function setup() {
  const file = DriveApp.getFileById(RESUME_FILE_ID);
  console.log('Résumé found: ' + file.getName() + ' (' + file.getSize() + ' bytes)');
  log_('(setup check)', 'setup');
  console.log('Log sheet: https://docs.google.com/spreadsheets/d/' + PropertiesService.getScriptProperties().getProperty('sheetId'));
  console.log('Emails left today: ' + MailApp.getRemainingDailyQuota());
}
