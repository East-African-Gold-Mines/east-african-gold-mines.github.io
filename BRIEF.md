# Programmer Prompt: Multi-Mineral Sales & Export Website (VN One Gold Style Clone)

Project Overview & Reference:
Build a corporate, high-trust website modeled closely after the layout, visual hierarchy, and user experience of https://vnonegold.com/.
• Strict Business Scope: Unlike the reference site (which focuses on refining services), this website is exclusively for selling physical minerals directly to international and local buyers. Do not include refining services, "sell your minerals to us" pages, or investment/ROI plans. Every page must guide buyers toward browsing our multi-mineral inventory, opening a verified buyer account, and submitting purchase inquiries.

## 1. Design, Branding & Navigation (Matching vnonegold.com)
• Visual Aesthetic: Luxury corporate mineral theme—crisp white and deep charcoal/black sections accented with metallic gold (#C5A059 / #D4AF37).
• Header & Navigation Bar:
  • Left: Company logo.
  • Right/Center horizontal menu (7-item structure):
    1. Home
    2. Company Introduction
    3. Our Minerals (dropdown listing each mineral category)
    4. Export & Logistics
    5. Buyer Account Opening
    6. News & Photo Zone
    7. Contact Us

## 2. Homepage Structure
1. Full-Width Hero Slider (2 slides: certified minerals supplier / trusted multi-mineral export partner, with CTAs).
2. Company Introduction Split Section (2-column).
3. Our Minerals Showcase Grid: tabs (All Minerals | Precious Metals | Critical & 3T Minerals | Base Metals | Gemstones), cards for Gold (Au), Copper (Cu), Coltan/Tantalite, Tin/Cassiterite, Tungsten/Wolframite, Gemstones & Industrial Minerals — each with photo, symbol, purity, MOQ, "View Specs & Request Quote".
4. 4-Step Direct Purchase Workflow: Select Mineral & Quantity → Submit Inquiry/LOI → Assay Verification & SPA → Insured Air/Sea Delivery (FOB/CIF).
5. News & Photo Zone Preview (3-column).
6. Corporate Footer: Col 1 logo/address/call/email, Col 2 Quick Links, Col 3 Minerals for Sale, Bottom copyright bar.

## 3. Inner Pages
• Company Introduction: mission, ethical sourcing (ICGLR/conflict-free 3T & gold), Certificate of Origin, export licensing.
• Our Minerals: catalog + dedicated mineral detail pages (gallery, specs table incl. HS Code/packaging/MOQ, downloadable sample assay PDF, Request Purchase Quote form pre-selected).
• Export & Logistics: independent pre-shipment assaying (SGS/Alex Stewart), packaging, Incoterms (FOB/CIF/EXW), freight partners.
• Buyer Account Opening: KYC form — Company Name, Country, Contact Person, Email, Phone/WhatsApp, mineral checkboxes, estimated volume, Incoterms, KYC document upload.
• News & Photo Zone: full gallery.
• Contact Us: Google Map embed, phone/email/WhatsApp, general inquiry form.

## 4. Technical & Admin Requirements
• WordPress-style easy backend: add/remove minerals, update purity/stock, upload photos, attach PDF assay reports, view buyer inquiries without coding.
• Floating WhatsApp button on all pages.
• Mobile responsive, image optimization, SSL readiness, reCAPTCHA on all forms.

---
Implementation note: Delivered as a fast static site (deployable anywhere / migratable to WordPress 1:1) with a no-code Admin page (`admin.html`, default password `admin123` — change before launch) backed by `assets/js/data.js` + localStorage, plus inquiry capture in-browser. See `README.md` for launch checklist (replace placeholder company details, reCAPTCHA keys, map, assay PDFs).
