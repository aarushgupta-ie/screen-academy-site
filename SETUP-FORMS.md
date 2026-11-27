# Connecting the enquiry form to Google Sheets

Every enquiry sent from the website's Contact page becomes a new row in a Google Sheet.
You can also get an email for each one. It takes about 10 minutes and is free.

## 1. Create the Sheet
1. Go to sheets.google.com, signed in with the account that should own the enquiries
   (ideally a shared team account, not a personal one).
2. Create a blank spreadsheet and name it **SCREEN Academy – Website enquiries**.

## 2. Add the script
1. In the Sheet, open **Extensions → Apps Script**.
2. Delete the sample code, then paste in the whole of `apps-script/Code.gs` from this project, and set `SHEET_ID` to your Sheet's ID (the long code in its address between `/d/` and `/edit`).
3. Optional: set `NOTIFY_EMAIL` near the top to the inbox that should get an email for each enquiry,
   for example `const NOTIFY_EMAIL = 'enquiries@yourdomain.org';`
4. Click **Save** (the disk icon) and name the project **Website enquiries**.

## 3. Publish it as a web app
1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
   ("Anyone" only means the website can send rows in. Nobody can read the Sheet through this link.)
4. Click **Deploy** and allow the permissions Google asks for. If Google warns that the app isn't verified,
   click **Advanced → Go to Website enquiries**. That warning is normal for your own scripts.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy.../exec`.
6. Check it works: open the URL in a browser. You should see `{"ok":true,"service":"SCREEN Academy enquiries"}`.

## 4. Give the URL to the website
- **On Vercel:** go to Project → **Settings → Environment Variables** and add
  `PUBLIC_FORM_ENDPOINT` = the Web app URL, for Production and Preview. Then redeploy
  (Deployments → ⋯ → Redeploy).
- **On your own computer (optional):** copy `.env.example` to `.env`, paste the URL in, then run
  `npm run dev`.

## 5. Test it
Send a test enquiry from `/contact` on the live site. You should:
- land on the thank-you page,
- see a new row in the **Enquiries** tab (it's created automatically on the first enquiry),
- get an email, if you set `NOTIFY_EMAIL`.

## What's in each row
Received at · Enquiry type · Name · Email · Phone · Organisation · Message · Extra details
(the extra questions for that enquiry type) · Sent from page · Status (starts as "New", so your team can
change it to "Replied" and so on).

## Spam protection
- A hidden field that people never see but bots fill in. Those entries are quietly dropped.
- Forms sent within 3 seconds of the page opening are rejected, because people can't type that fast.
- Text that starts with `=`, `+`, `-` or `@` is stored as plain text, so it can't run as a spreadsheet formula.

## If you change the script later
Use **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
This keeps the **same URL**, so the website doesn't need updating. Choosing *New deployment* instead
creates a new URL, which you'd then have to update on Vercel.

## Moving to Supabase later
Only the `fetch(...)` call in `src/lib/client.js` would change. The form, thank-you page and spam
protection stay the same.
