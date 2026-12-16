# East Africa Gold Mines Ltd — Raw Gold Sales & Export Website

Corporate multi-mineral sales website modeled on the layout of https://vnonegold.com/
(7-item nav, full-width hero slider, split intro, mineral showcase, 3-column footer)
— adapted exclusively for **selling physical minerals** (no refining, no "sell to us", no investment plans).

Original client brief saved in [`BRIEF.md`](BRIEF.md).

## Pages
| File | Purpose |
|---|---|
| `index.html` | Hero slider (2 slides), intro split, mineral tabs/grid, 4-step workflow, news preview, CTA, footer |
| `company-introduction.html` | Mission, ICGLR / conflict-free compliance, Certificate of Origin, licensing |
| `minerals.html` | Full catalog with category tabs |
| `mineral-detail.html?id=gold-au` | Per-mineral gallery, specs table (purity, form, origin, packaging, HS code, MOQ), sample assay download, pre-filled quote form |
| `buyer-account-opening.html` | KYC onboarding: company, country, contact, minerals checkboxes, volume, Incoterms, document upload |
| `news-photo-zone.html` | News grid + photo gallery |
| `contact.html` | Google Map embed, phone/email/WhatsApp, general inquiry form |
| `admin.html` | No-code admin (demo password `admin123`): add/edit/delete minerals, update purity/MOQ/stock/photos, import/export JSON, view inquiries |

Floating WhatsApp button is on every page. Fully mobile responsive.

## Run locally
Just open `index.html` in a browser, or serve the folder:
```
python -m http.server 8000
```
then visit http://localhost:8000

## Before launch — replace placeholders
1. **Company details** — edit `SITE_CONFIG` at the top of `assets/js/data.js` (name, phone, WhatsApp, email, address, map embed). This one place updates the whole site.
2. **Mineral data** — edit `DEFAULT_MINERALS` in `assets/js/data.js`, or use `admin.html` and Export JSON. Add/remove minerals, grades, MOQ, stock, photos without coding.
3. **Photos** — replace Unsplash/Picsum placeholder URLs with your real lot photos in `data.js` (and hero backgrounds in `assets/css/style.css`).
4. **Assay PDFs** — the detail-page button downloads a sample certificate (print-to-PDF). Replace with real per-lot SGS/Alex Stewart PDFs linked from `data.js`.
5. **reCAPTCHA** — paste your site key into `SITE_CONFIG.recaptchaSiteKey`. Forms already have validation + honeypot spam trap.
6. **Form delivery** — static forms save inquiries in the browser (`admin.html` → Inquiries) and show a WhatsApp continuation link. On the live server, point forms to email/CRM (or WordPress plugin below) so leads arrive centrally.
7. **Admin security** — `admin.html` password is a demo (`admin123`). Do not rely on it publicly; use real server/WordPress authentication in production.
8. **SSL/hosting** — deploy over HTTPS (any static host, Apache/Nginx, or WordPress migration below).

## WordPress migration (as briefed)
This static build mirrors the requested WordPress structure 1:1 (same pages/nav/design) so it can be rebuilt in WordPress quickly:
- Create a custom post type **Minerals** with fields mirroring `data.js` (symbol, purity, MOQ, form, origin, packaging, HS code, stock, gallery, assay PDF).
- Reuse the page templates/design from `assets/css/style.css`.
- Use a form plugin (e.g. WPForms/Contact Form 7 + Files upload + reCAPTCHA) for Quote, Buyer KYC and Contact forms; WhatsApp float via plugin or the included button markup.
- Until then, this version is deployable as-is with zero hosting requirements beyond static files.

## Business scope guardrail
All copy guides buyers to: browse inventory → open verified buyer account → submit inquiry/LOI → assay + contract → payment & confirmation.
No refining services, no public buying, no ROI/investment content.

## Form delivery — messages to WhatsApp / email
Forms work on a static host with **no server** as follows (implemented in `assets/js/main.js`):
1. On submit, the inquiry is composed into a WhatsApp message and the visitor's WhatsApp opens
   addressed to the company number in `SITE_CONFIG.whatsappNumber` (+27 78 061 5983) — the visitor taps
   Send and the message arrives **directly in the company's WhatsApp**. A tap-link is shown if the popup is blocked.
2. A "send by email" mailto fallback to `SITE_CONFIG.email` (gyanijordan@gmail.com) is shown with the same text pre-filled.
3. True silent server-side email **is wired via FormSubmit AJAX** (in `assets/js/main.js`): every valid form
   POSTs a copy to gyanijordan@gmail.com in the background while WhatsApp also opens.
   **Owner one-time task:** the first submission triggers a FormSubmit activation email to gyanijordan@gmail.com —
   click **Activate Form** in that email; after that, copies arrive automatically. Until activation, WhatsApp (option 1) is the reliable channel.
   Alternatives if preferred:
   - **FormSubmit.co** (free): change each form to `action="https://formsubmit.co/gyanijordan@gmail.com" method="POST"`
     and remove the JS `preventDefault` handler — the owner must click the activation email FormSubmit sends first time; or
   - **Web3Forms / Netlify Forms / a small PHP mail script / WordPress form plugin** with your domain email + SMTP.
   Until one of those is activated, WhatsApp delivery (option 1) is the reliable direct channel. KYC file uploads
   cannot travel through a wa.me link — the WhatsApp message lists the file names and asks the buyer to resend them in chat.

## News & photos — honesty/sources
- **News items are NOT fetched live news.** They are company stock-update announcements drafted for this business
  (in `NEWS_ITEMS`, `assets/js/data.js`) with generic dates ("Stock update") — edit/replace them with real
  parcel/shipment updates as they happen. No external news feed is connected.
- **Gallery photos are real photographs** of African miners, gold mines and gold panning from free stock libraries
  (Pexels / Unsplash, free to use), each visually verified before use — they are illustrative of African gold mining,
  **not** photos of this company's own mine. Send the company's own site/lot photos to replace them 1:1.

## GitHub
Live site (organisation repo, GitHub Pages from `main` / root):
**https://east-african-gold-mines.github.io/**
Repo: https://github.com/East-African-Gold-Mines/east-african-gold-mines.github.io
Older mirror repo: https://github.com/rejisi-elaguha/East-african-mines-ltd.git
(forms-to-WhatsApp work on the live site; server email needs the activated endpoint above).
Push updates to both remotes (`origin` and `orgsite2`) to keep both copies in sync; Pages redeploys automatically.
