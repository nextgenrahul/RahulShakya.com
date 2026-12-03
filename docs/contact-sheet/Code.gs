/**
 * Google Apps Script for the portfolio contact form.
 * Paste this into Extensions > Apps Script of the Google Sheet that should
 * receive messages, then deploy it as a web app (see README.md here).
 *
 * The website's /api/contact route POSTs JSON:
 *   { secret, name, email, company, message }
 * and expects { ok: true } back.
 *
 * Matches the existing sheet layout (tab "portfolioWebsite"):
 *   A: date   B: Name   C: Gmail   D: Description
 * The optional company is added to the Description.
 */

// The spreadsheet ID from its URL: docs.google.com/spreadsheets/d/<THIS PART>/edit
// Opening by ID works whether this script is attached to the sheet or is a separate project.
const SHEET_ID = "19uc4_l08sdd2HO8whY50RLnqvfqk1HR4pLaCyRN0jgw";
const SHEET_NAME = "portfolioWebsite"; // the tab name at the bottom of the sheet
const NOTIFY_EMAIL = "rahulshakya7685@gmail.com"; // gets a copy of every message; set "" to turn off

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Only accept requests that carry the shared secret (Project Settings > Script Properties > SECRET).
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorized" });

    const result = saveMessage(data);
    return reply(result);
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "server error" });
  }
}

/** Saves one message as a row and emails a copy. Used by doPost and testSetup. */
function saveMessage(data) {
  // Trim, cap length, and stop values being read as spreadsheet formulas.
  const clean = (v, max) => String(v || "").trim().slice(0, max).replace(/^[=+\-@]/, "'$&");
  const name = clean(data.name, 200);
  const email = clean(data.email, 200);
  const company = clean(data.company, 200);
  const message = clean(data.message, 5000);
  if (!name || !email || !message) return { ok: false, error: "missing fields" };

  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) return { ok: false, error: "sheet tab '" + SHEET_NAME + "' not found" };

  const description = company ? message + "\n\nCompany: " + company : message;

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet.appendRow([new Date(), name, email, description]);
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
      return { ok: true, warning: "saved, but email failed: " + mailErr };
    }
  }

  return { ok: true };
}

/**
 * Run this once from the Apps Script editor (select "testSetup" next to the
 * Run button, then click Run). It adds a test row and sends you a test email,
 * so you can check the sheet and email work before touching the website.
 * It also tells you whether the SECRET property is set.
 */
function testSetup() {
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  console.log(secret ? "SECRET is set (" + secret.length + " characters)." : "SECRET is NOT set. Add it in Project Settings > Script Properties.");
  const result = saveMessage({
    name: "Setup test",
    email: NOTIFY_EMAIL || "test@example.com",
    company: "",
    message: "Test message from testSetup(). You can delete this row.",
  });
  console.log(JSON.stringify(result));
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
