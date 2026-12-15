/* ============================================================
   SITE CONFIG — edit company details here (single place)
   ============================================================ */
window.SITE_CONFIG = {
  companyName: "East Africa Mines Ltd",
  shortName: "EAST AFRICA MINES",
  tagline: "Raw Gold • Direct Export",
  phoneDisplay: "+27 73 760 1467",
  phoneHref: "tel:+27737601467",
  whatsappNumber: "27780615983",          // country code + number, no +
  whatsappDisplay: "+27 78 061 5983",
  email: "gyanijordan@gmail.com",
  addressLines: ["Victoria Square,", "157 Victoria Road,", "Pietermaritzburg, 3201"],
  // Google Maps embed URL (replace with your office embed src):
  mapEmbed: "https://www.google.com/maps?q=Victoria+Square,+157+Victoria+Road,+Pietermaritzburg,+3201&output=embed",
  copyrightName: "East Africa Mines Ltd",
  // reCAPTCHA: paste your site key to enable; forms also have honeypot spam trap.
  recaptchaSiteKey: "",
};

/* ============================================================
   MINERAL CATALOG — Raw Gold only.
   Add/remove/edit here (or via admin.html). Gold-only business:
   no other minerals are sold.
   ============================================================ */
window.DEFAULT_MINERALS = [
  {
    id: "gold-au", name: "Raw Gold", symbol: "Au", category: "precious",
    label: "Alluvial Gold Dust & Natural Nuggets",
    purity: "Unrefined raw gold — fineness per independent lot assay (typ. 92% – 98% Au)",
    moq: "1 kg (parcels)",
    form: "Alluvial gold dust / Natural raw gold nuggets", origin: "East Africa — verified mine sources",
    packaging: "Sealed tamper-evident pouches in security boxes, fully insured", hsCode: "7108.12",
    stock: "In Stock", incoterms: "FOB origin port / CIF destination airport",
    description: "Raw, unrefined alluvial gold dust and natural nuggets sold direct to international buyers. Every parcel is independently assayed before shipment and supplied with Certificate of Origin and full export documentation.",
    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.pexels.com/photos/31137162/pexels-photo-31137162.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/36188651/pexels-photo-36188651.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    id: "gold-dore", name: "Raw Gold Dore", symbol: "Au", category: "precious",
    label: "Unrefined Gold Dore Bars",
    purity: "Unrefined dore — gold content per independent lot assay (typ. 85% – 96% Au)",
    moq: "10 kg",
    form: "Unrefined raw gold dore bars", origin: "East Africa — verified mine sources",
    packaging: "Sealed, tamper-evident security boxes, armored air freight", hsCode: "7108.12",
    stock: "By Enquiry — Monthly Lots", incoterms: "FOB origin port / CIF destination airport",
    description: "Unrefined raw gold dore bars from verified production, assayed by an independent laboratory before export. Sold under SPA to verified buyers with complete chain-of-custody documentation.",
    image: "https://images.unsplash.com/photo-1624365169364-0640dd10e180?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80",
      "https://images.pexels.com/photos/32712453/pexels-photo-32712453.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/38692076/pexels-photo-38692076.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ]
  }
];

window.CATEGORY_LABELS = {
  precious: "Precious Metals",
  critical: "Critical & 3T Minerals",
  base: "Base Metals",
  gemstone: "Gemstones & Industrial"
};

window.NEWS_ITEMS = [
  { title: "Raw Gold Dust — New Assayed Parcel Available", date: "Stock update", tag: "Raw Gold", seed: "golddust", image: "https://images.pexels.com/photos/12598625/pexels-photo-12598625.jpeg?auto=compress&cs=tinysrgb&w=1200", text: "A fresh parcel of alluvial gold dust has passed independent assay and is available for immediate FOB/CIF offers to verified buyers." },
  { title: "Natural Raw Gold Nuggets — Parcel Offers Open", date: "Stock update", tag: "Raw Gold", seed: "goldnuggets", image: "https://images.pexels.com/photos/31137162/pexels-photo-31137162.jpeg?auto=compress&cs=tinysrgb&w=1200", text: "Natural raw gold nuggets in sealed, tamper-evident parcels. Lot assay and Certificate of Origin supplied with every parcel." },
  { title: "Unrefined Dore Bars — Monthly Lots", date: "Programme", tag: "Raw Gold Dore", seed: "golddore", image: "https://images.pexels.com/photos/32712453/pexels-photo-32712453.jpeg?auto=compress&cs=tinysrgb&w=1200", text: "Monthly unrefined dore bar lots from verified production. Submit an LOI with quantity and destination airport for a firm offer." },
  { title: "How Our Independent Assaying Works", date: "Quality", tag: "Assay", seed: "goldassay", image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80", text: "Every raw gold parcel is independently sampled and assayed before loading — here is exactly what buyers receive with their documents." },
  { title: "Secure Packaging & Insured Air Freight", date: "Logistics", tag: "Export", seed: "goldship", image: "https://images.pexels.com/photos/38692076/pexels-photo-38692076.jpeg?auto=compress&cs=tinysrgb&w=1200", text: "Tamper-evident pouches, security boxes and insured armored air freight — our standard packing for raw gold exports." },
  { title: "Responsible Sourcing & Export Documentation", date: "Compliance", tag: "Compliance", seed: "golddocs", image: "https://images.pexels.com/photos/38080614/pexels-photo-38080614.jpeg?auto=compress&cs=tinysrgb&w=1200", text: "Mine-of-origin validation, chain-of-custody records, Certificate of Origin and full export licence documentation on every lot." }
];

function getMinerals() {
  try {
    var saved = localStorage.getItem("jm_minerals_v2");
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return window.DEFAULT_MINERALS.slice();
}
function saveMinerals(list) {
  try { localStorage.setItem("jm_minerals_v2", JSON.stringify(list)); } catch (e) {}
}
function getInquiries() {
  try { return JSON.parse(localStorage.getItem("jm_inquiries") || "[]"); } catch (e) { return []; }
}
function saveInquiry(entry) {
  var all = getInquiries(); entry.ref = "EAM-" + Date.now().toString(36).toUpperCase();
  entry.at = new Date().toISOString(); all.unshift(entry);
  try { localStorage.setItem("jm_inquiries", JSON.stringify(all)); } catch (e) {}
  return entry;
}
