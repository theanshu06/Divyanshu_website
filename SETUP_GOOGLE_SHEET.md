# Contact form → Google Sheet + email

When a visitor sends the Contact form, a free Google Apps Script:

1. adds the enquiry as a new row in your Google Sheet, and
2. emails it to you. Clicking **Reply** in that email answers the visitor directly.

There's no server to run and nothing to pay for. Setup takes about 5 minutes.

## 1. Create the sheet

1. Open <https://sheets.new> while signed in to the Google account that should receive the enquiries.
2. Give it a name, e.g. **Website Enquiries**. You don't need to add headers: the script creates an **Enquiries** tab with headers the first time someone submits.

## 2. Add the script

1. In the sheet, go to **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste in the whole of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) from this repo.
3. *(Optional)* To send the emails to a different address, put it in `NOTIFY_EMAIL` at the top, e.g. `const NOTIFY_EMAIL = 'sales@example.com';`. If you leave it empty, the emails go to the account you're signed in with.
4. Click **Save** (💾).

## 3. Deploy it as a web app

1. Click **Deploy → New deployment**.
2. Click the ⚙️ next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*. This is required so website visitors can submit. They can only add a row through this script; they can't open or read your sheet.
4. Click **Deploy** and then **Authorize access**. Pick your account. If Google shows *"Google hasn't verified this app"*, click **Advanced → Go to (project name) (unsafe)**. That warning is normal for your own script.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

## 4. Connect the website

Open [`src/config/contact.js`](src/config/contact.js) and paste the URL:

```js
export const CONTACT_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfy…/exec'
```

Save, then send a test message from the Contact page. A new row should appear in the sheet and an email should arrive within a few seconds.

## Changing the script later

After you edit `Code.gs`, go to **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. This keeps the same URL, so you don't need to change the website.

## Good to know

- Free Gmail accounts can send about **100 emails a day** from Apps Script. The rows still get saved to the sheet if that limit is reached.
- The sheet has a **Status** column, set to `New` on each row. Change it to *Replied*, *Quoted*, *Closed* and so on to track your leads.
- To check the deployment is live, open the Web app URL in a browser. It should show `{"ok":true,"message":"Contact form endpoint is running."}`.
