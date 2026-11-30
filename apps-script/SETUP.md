# Client reviews: setup

The website's "What Clients Say" section reads and saves reviews through a small Google Apps Script attached to a Google Sheet. It's free and needs no server. Setup takes about 10 minutes.

Until you finish step 5, the reviews section stays hidden on the site. That's intentional.

---

## 1. Create the Sheet

1. Go to [sheets.new](https://sheets.new) while signed in to the Google account that should own the reviews (ideally Ivan's).
2. Name the file something like **Ivan Resciniti: Website Reviews**.
3. Rename the first tab (bottom left) to exactly **`Reviews`**.
4. In row 1, type these headers, one per column, A to H:

   | A | B | C | D | E | F | G | H |
   |---|---|---|---|---|---|---|---|
   | Timestamp | Name | Rating | Review | DealType | Lang | Permission | Hidden |

   If you skip this step, the script creates the tab and headers itself on the first request.

## 2. Add the script

1. In the Sheet: **Extensions › Apps Script**.
2. Delete everything in `Code.gs`.
3. Paste the full contents of [`reviews.gs`](reviews.gs) from this folder.
4. Click **Save** (disk icon). Name the project something like *Website Reviews*.

## 3. Deploy it as a web app

1. Click **Deploy › New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description:** `Website reviews v1`
   - **Execute as:** **Me**
   - **Who has access:** **Anyone**. This is required so the website can call it, but visitors never see the Sheet itself.
4. Click **Deploy**.
5. Google asks you to authorise. Choose your account, then on the "Google hasn't verified this app" screen click **Advanced › Go to Website Reviews (unsafe)** and **Allow**. The warning appears because this is your own private script, not a published app.
6. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.

## 4. Quick test

Paste the URL into your browser. You should see:

```json
{"ok":true,"count":0,"average":0,"reviews":[]}
```

## 5. Connect the website

1. Open `index-sunset.html` and find this line near the top of the main `<script>`:

   ```js
   const REVIEWS_API_URL = 'PASTE_URL_HERE';
   ```

2. Replace `PASTE_URL_HERE` with your `/exec` URL, keeping the quotes.
3. Reload the page. The reviews section now appears.
   - With 0–2 reviews it shows a short invitation and a **Leave a review** button.
   - From 3 reviews on it shows the average rating, the count and the newest reviews.

## 6. Ask clients for reviews

Text or email clients this link. It opens the review form directly:

```
https://YOUR-SITE-DOMAIN/index-sunset.html#leave-review
```

Once the redesign goes live, it becomes `https://YOUR-SITE-DOMAIN/#leave-review`.

## 7. Moderating reviews

- New reviews appear on the website **immediately**.
- To remove one from the site, type anything (for example `x`) in its **Hidden** cell. It disappears on the next page load. Clear the cell to show it again.
- **Only hide reviews that are spam, fake, abusive, or that reveal private information.** Don't hide genuine reviews because of a low rating. Selectively suppressing honest negative reviews is prohibited under the FTC's rule on consumer reviews, and it also makes the remaining reviews less credible.
- The website only shows the first name and last initial (for example "Maria G."). The full name stays in the Sheet.
- Avoid editing the Timestamp, Rating, DealType, Lang or Permission columns.

## 8. Changing the script later

If you edit `reviews.gs`, keep the **same URL** by updating the existing deployment instead of creating a new one:

**Deploy › Manage deployments ›** pencil icon **› Version: New version › Deploy**

Choosing *New deployment* instead gives you a new URL, which you'd have to paste into the website again.

## Built-in protections

The script includes these safeguards:

- **Field checks:**
  - Name: 2–60 characters
  - Rating: whole number from 1 to 5
  - Review: 20–1000 characters
  - Deal type: bought, sold, rented or invested
  - The permission box must be ticked
- **Hidden "honeypot" field:** if a bot fills it in, the submission is silently discarded.
- **Minimum time:** the form must be open for at least 4 seconds before sending.
- **Rate limit:** at most 10 reviews are saved per hour across the whole site.
- **Formula protection:** text starting with `=`, `+`, `-` or `@` is stored as plain text, so it can't run as a formula in the Sheet.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Section never appears | `REVIEWS_API_URL` still says `PASTE_URL_HERE`, or the URL doesn't end in `/exec`. |
| Browser test shows a Google sign-in page | Redeploy with **Who has access: Anyone**. |
| Changes to the script have no effect | You saved but didn't deploy a **new version** (see step 8). |
| "Too many reviews right now" message | The hourly limit of 10 was reached. It resets on the hour. |
