
# Nanesh Online Services — Ready Website (Static) + Google Sheet Contact Integration

## What's included
- `index.html` — main website (static)
- `css/style.css` — styles
- `js/script.js` — client-side JS (sends contact form to Apps Script)
- `apps_script/Code.gs` — Google Apps Script code to receive form POSTs and append to Google Sheet
- `README.md` — this file

## Steps to enable Google Sheet integration (quick)
1. Create a Google Sheet. Note its ID from the URL: `https://docs.google.com/spreadsheets/d/THIS_IS_THE_ID/edit#gid=0`
2. Optional: Rename the first sheet to `Sheet1` (or keep any name and update `SHEET_NAME` in the script).
3. Open **Extensions → Apps Script** in the Google Sheet.
4. In the Apps Script editor, delete default code and paste contents of `apps_script/Code.gs`.
5. Replace `REPLACE_WITH_YOUR_SPREADSHEET_ID` with your sheet ID in the Apps Script code.
6. Save. Then **Deploy → New deployment**.
   - Select **"Web app"** deployment type.
   - Execute as: **Me (your account)**.
   - Who has access: **Anyone** (or "Anyone, even anonymous") — required for public static hosting to POST without OAuth.
7. Click **Deploy** and authorize the script (first time). Copy the **Web app URL**.
8. Open `index.html` and in the `<script>` block change `CONFIG.WEB_APP_URL` to your Web app URL.
9. Deploy your site to GitHub Pages / Netlify / Vercel or simply open `index.html` locally to test (for Google Sheet integration, the page must be served from a web server — GitHub Pages/Netlify recommended).
10. Test the contact form. Submitted rows will appear in your Google Sheet (columns: Timestamp, Name, Email, Message, timestamp field).

## Notes / Troubleshooting
- If you get a CORS or permission error, ensure the Apps Script deployment access is set to **Anyone** and you're using the correct Web app URL.
- For privacy, don't share your spreadsheet ID publicly unless you want submissions visible.
- You can restrict access later by adding reCAPTCHA or using Apps Script to require a simple secret token sent with the POST body.

## Need help?
If you want, I can:
- Deploy the static site to GitHub Pages for you (I will give step-by-step commands).
- Help you set up the Google Apps Script and swap placeholders.
- Add a success email notification using GmailApp in Apps Script.
