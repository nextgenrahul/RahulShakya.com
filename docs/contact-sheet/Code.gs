/**
 * Google Apps Script for the portfolio contact form.
 * Paste this into Extensions > Apps Script of the Google Sheet that should
 * receive messages, then deploy it as a web app (see README.md here).
 *
 * The website's /api/contact route POSTs JSON:
 *   { secret, name, email, company, message }
 * and expects { ok: true } back.
 */

const SHEET_NAME = "Messages";
const NOTIFY_EMAIL = "rahulshakya7685@gmail.com"; // gets a copy of every message; set "" to turn off

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Only accept requests that carry the shared secret (Project Settings > Script Properties > SECRET).
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorized" });

    // Trim, cap length, and stop values being read as spreadsheet formulas.
    const clean = (v, max) => String(v || "").trim().slice(0, max).replace(/^[=+\-@]/, "'$&");
    const name = clean(data.name, 200);
    const email = clean(data.email, 200);
    const company = clean(data.company, 200);
    const message = clean(data.message, 5000);
    if (!name || !email || !message) return reply({ ok: false, error: "missing fields" });

    const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    if (!sheet) return reply({ ok: false, error: "sheet tab '" + SHEET_NAME + "' not found" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow([new Date(), name, email, company, message]);
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          replyTo: email,
          subject: "Portfolio message from " + name,
          body: message + "\n\n— " + name + (company ? ", " + company : "") + " (" + email + ")",
        });
      } catch (mailErr) {
        // The row is already saved; a failed notification should not fail the message.
        console.error("Notification email failed: " + mailErr);
      }
    }

    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "server error" });
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
