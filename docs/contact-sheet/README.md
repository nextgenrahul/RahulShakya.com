# Contact form → Google Sheet

Messages from the website's contact form are saved as rows in a Google
Sheet, and a copy is emailed to you.

```
Visitor's browser ──► /api/contact (Next.js, on your server) ──► Apps Script web app ──► Google Sheet (+ email to you)
                         holds the secret                          checks the secret
```

The secret never reaches the visitor's browser.

## Requirements

- A Google account that owns the sheet.
- The sheet with a tab named exactly `portfolioWebsite` (or change `SHEET_NAME`
  at the top of `Code.gs` to match your tab), columns: Date | Name | Gmail | Description.
- Two environment variables on the server running the website:
  `CONTACT_SHEET_URL` and `CONTACT_SHEET_SECRET` (see `frontend/.env.example`).
- Nothing to install: no extra npm packages.

Free Google limits (consumer account): about 100 notification emails per day
and 20,000 script runs per day. Plenty for a portfolio.

## Setup (one time)

1. **Sheet.** Use the `portfolioWebsite` tab (columns A–D: Date, Name,
   Gmail, Description). Company, if given, is added to the Description.
2. **Script.** In the sheet: Extensions → Apps Script. Replace the editor
   contents with [`Code.gs`](./Code.gs) and save.
3. **Secret.** Apps Script → ⚙️ Project Settings → Script Properties →
   Add script property: `SECRET` = a long random password you make up.
   One way to make one: `openssl rand -base64 32`.
4. **Deploy.** Deploy → New deployment → ⚙️ Select type → Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, then authorise. "Google hasn't verified this app" is normal for
     your own script: Advanced → Go to (project) → Allow.
   - Copy the **Web app URL** (ends in `/exec`).
5. **Website (local).** Create `frontend/.env.local`:
   ```
   CONTACT_SHEET_URL=https://script.google.com/macros/s/XXXX/exec
   CONTACT_SHEET_SECRET=the-same-password-as-step-3
   ```
   Restart `npm run dev` (env files are read at start).
6. **Website (live).** Add the same two variables where the site is hosted
   (Vercel/Netlify: Project → Settings → Environment Variables; Docker:
   `environment:` or an env file for the `web` service), then redeploy.

## Test

First, in the Apps Script editor, choose `testSetup` in the function list next
to **Run** and click Run. It adds a test row and emails you, and the log says
whether `SECRET` is set. If that works, the sheet side is fine.

Then send a message from the site. You should see "Message sent ✓", a new row in
the sheet, and an email in your inbox.

## If you change Code.gs later

Deploy → **Manage deployments** → ✏️ edit the existing deployment → Version:
**New version** → Deploy. This keeps the same URL. ("New deployment" makes a
new URL, and you'd have to update `CONTACT_SHEET_URL`.)

## Troubleshooting

| What you see | Likely cause |
|---|---|
| Form opens the email app instead of sending | The two env variables are missing on that server, or it wasn't restarted |
| "Couldn't be delivered right now" | Wrong URL, `SECRET` mismatch, tab name doesn't match `SHEET_NAME`, or the deployment isn't set to "Anyone". Check the server log line starting `[contact]` |
| Rows typed into the sheet by hand don't send email | Expected: email is sent only for messages that come from the website (or `testSetup`) |
| Row saved but no email | `NOTIFY_EMAIL` empty, daily email quota reached, or mail permission not granted |
| "Too many messages" | More than 5 messages in 10 minutes from one address (spam protection) |
