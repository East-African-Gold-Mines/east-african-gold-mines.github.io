(function () {
  var CFG = window.SITE_CONFIG || {};
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function imgFallback(el) { el.onerror = null; el.src = "https://picsum.photos/seed/" + (el.getAttribute("data-seed") || "mineral") + "/1200/800"; }

  /* Footer year + configured contacts */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  $$("[data-company]").forEach(function (el) { el.textContent = CFG.companyName || el.textContent; });
  $$("[data-address]").forEach(function (el) { if (CFG.addressLines) el.innerHTML = CFG.addressLines.map(esc).join("<br>"); });
  $$("[data-address-inline]").forEach(function (el) { if (CFG.addressLines) el.textContent = CFG.addressLines.map(function (s) { return String(s).replace(/,$/, ""); }).join(", "); });
  $$("[data-phone]").forEach(function (el) { el.textContent = CFG.phoneDisplay; el.setAttribute("href", CFG.phoneHref); });
  $$("[data-email]").forEach(function (el) { el.textContent = CFG.email; el.setAttribute("href", "mailto:" + CFG.email); });
  function isMobileDevice() { return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900); }
  function waUrlFor(text) {
    var num = CFG.whatsappNumber || "";
    // Phones: WhatsApp app scheme directly — opens the app immediately,
    // no browser landing page/alert in between. Desktop: wa.me web link.
    if (isMobileDevice()) return "whatsapp://send/?phone=" + num + "&text=" + encodeURIComponent(text) + "&type=phone_number&app_absent=0";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
  }
  function openWhatsApp(text) {
    if (!isMobileDevice()) { window.open(waUrlFor(text), "_blank", "noopener"); return; }
    window.location.href = waUrlFor(text);
  }
  var waLinks = $$(".wa-link");
  waLinks.forEach(function (a) {
    var t0 = a.getAttribute("data-text") || "Hello, I would like to enquire about your minerals.";
    a.href = waUrlFor(t0); a.target = "_blank"; a.rel = "noopener";
    if (isMobileDevice()) a.addEventListener("click", function (ev) {
      ev.preventDefault();
      openWhatsApp(a.getAttribute("data-text") || t0);
    });
  });
  var waToggle = $("#wa-toggle"), waWidget = $("#wa-widget");
  if (waToggle && waWidget) waToggle.addEventListener("click", function () {
    var open = waWidget.classList.toggle("open");
    waToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* Theme switcher (4 themes, remembered per visitor) */
  function applyTheme(name) {
    var valid = ["ivory-teal", "midnight", "sage", "wine"];
    if (valid.indexOf(name) < 0) name = "ivory-teal";
    document.body.dataset.theme = name;
    try { localStorage.setItem("eam_theme", name); } catch (e) {}
    $$(".theme-opt").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-set-theme") === name); });
  }
  try { applyTheme(localStorage.getItem("eam_theme") || "ivory-teal"); } catch (e) { applyTheme("ivory-teal"); }
  var themeToggle = $("#theme-toggle"), themeMenu = $("#theme-menu");
  if (themeToggle && themeMenu) {
    themeToggle.addEventListener("click", function () {
      var willOpen = themeMenu.hidden;
      themeMenu.hidden = !willOpen;
      themeToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    $$(".theme-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        applyTheme(b.getAttribute("data-set-theme"));
        themeMenu.hidden = true;
        themeToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Mobile nav */
  var toggle = $(".nav-toggle"), nav = $(".main-nav");
  if (toggle && nav) toggle.addEventListener("click", function () { nav.classList.toggle("open"); });

  /* Active nav */
  var page = location.pathname.split("/").pop() || "index.html";
  $$("[data-nav]").forEach(function (a) { if (a.getAttribute("data-nav") === page) a.classList.add("active"); });

  /* Hero slider */
  var slides = $$(".hero .slide"), dotsWrap = $(".hero-dots"), idx = 0, timer = null;
  if (slides.length) {
    slides.forEach(function (_, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Slide " + (i + 1));
      b.addEventListener("click", function () { go(i); restart(); }); dotsWrap.appendChild(b);
    });
    var dots = $$(".hero-dots button");
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
    }
    function restart() { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
    var prev = $(".hero-arrow.prev"), next = $(".hero-arrow.next");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(idx + 1); restart(); });
    go(0); restart();
  }

  /* Mineral cards */
  function cardHTML(m) {
    return '<article class="mineral-card">' +
      '<div class="mineral-photo"><img loading="lazy" src="' + esc(m.image) + '" data-seed="min-' + esc(m.id) + '" alt="' + esc(m.name) + ' — ' + esc(m.label) + '" onerror="window.__imgFb&&window.__imgFb(this)">' +
      '<span class="stock-tag">' + esc(m.stock || "In Stock") + '</span><span class="sym">' + esc(m.symbol) + '</span></div>' +
      '<div class="mineral-body"><h3>' + esc(m.name) + '</h3><div class="label-sub">' + esc(m.label) + '</div>' +
      '<div class="spec-row"><span>Purity / Grade</span><span>' + esc(m.purity) + '</span></div>' +
      '<div class="spec-row"><span>Minimum Order (MOQ)</span><span>' + esc(m.moq) + '</span></div>' +
      '<div class="spec-row"><span>Category</span><span>' + esc((window.CATEGORY_LABELS || {})[m.category] || m.category) + '</span></div>' +
      '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<a class="btn btn-gold" href="mineral-detail.html?id=' + encodeURIComponent(m.id) + '">View Specs &amp; Request Quote</a></div></div></article>';
  }
  window.__imgFb = imgFallback;

  function renderMinerals(container, filter) {
    if (!container) return;
    var list = getMinerals().filter(function (m) { return !filter || filter === "all" || m.category === filter; });
    container.innerHTML = list.length ? list.map(cardHTML).join("") : '<p style="grid-column:1/-1;text-align:center;color:#888;padding:30px">No minerals in this category yet — please enquire for availability.</p>';
  }
  var homeGrid = $("#home-mineral-grid"), catGrid = $("#catalog-grid");
  renderMinerals(homeGrid, "all"); renderMinerals(catGrid, "all");

  $$(".tab-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      renderMinerals(homeGrid, btn.getAttribute("data-filter"));
      renderMinerals(catGrid, btn.getAttribute("data-filter"));
    });
  });

  /* News */
  function renderNews(container, limit) {
    if (!container) return;
    var items = (window.NEWS_ITEMS || []).slice(0, limit || 99);
    container.innerHTML = items.map(function (n) {
      return '<article class="news-card"><img loading="lazy" src="' + esc(n.image || ('https://picsum.photos/seed/' + n.seed + '/900/600')) + '" data-seed="' + esc(n.seed) + '" onerror="window.__imgFb&&window.__imgFb(this)" alt="' + esc(n.title) + '">' +
        '<div class="news-body"><span class="news-tag">' + esc(n.tag) + '</span><div class="news-date">' + esc(n.date) + '</div><h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p></div></article>';
    }).join("");
  }
  renderNews($("#home-news-grid"), 6);
  renderNews($("#news-grid"), 99);

  /* Gallery (News & Photo Zone page) */
  var gallery = $("#photo-gallery");
  if (gallery) {
    var photos = [
      { s: "https://images.pexels.com/photos/31137162/pexels-photo-31137162.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "African miner processing raw gold ore" },
      { s: "https://images.pexels.com/photos/32712453/pexels-photo-32712453.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Gold miners at work — Johannesburg, South Africa" },
      { s: "https://images.pexels.com/photos/38692076/pexels-photo-38692076.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Open-pit gold mine landscape — Africa" },
      { s: "https://images.pexels.com/photos/38080614/pexels-photo-38080614.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Gold mining site and haul roads — Africa" },
      { s: "https://images.pexels.com/photos/12598625/pexels-photo-12598625.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Washing raw gold — alluvial panning" },
      { s: "https://images.pexels.com/photos/36188651/pexels-photo-36188651.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Traditional gold panning in the river" },
      { s: "https://images.pexels.com/photos/38011584/pexels-photo-38011584.jpeg?auto=compress&cs=tinysrgb&w=1200", c: "Checking the gold in the pan" },
      { s: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80", c: "Gold ready for buyers — sealed & insured" }
    ];
    gallery.innerHTML = photos.map(function (p, i) {
      return '<figure><img loading="lazy" src="' + esc(p.s) + '" alt="' + esc(p.c) + '" onerror="window.__imgFb&&window.__imgFb(this)" data-seed="jmphoto' + i + '"><figcaption>' + esc(p.c) + '</figcaption></figure>';
    }).join("");
  }

  /* Mineral detail page */
  var detailRoot = $("#mineral-detail");
  if (detailRoot) {
    var id = new URLSearchParams(location.search).get("id") || "gold-au";
    var m = getMinerals().filter(function (x) { return x.id === id; })[0] || getMinerals()[0];
    if (m) {
      document.title = m.name + " (" + m.symbol + ") — " + (CFG.companyName || "");
      var gal = (m.gallery && m.gallery.length ? m.gallery : [m.image]);
      while (gal.length < 3) gal.push(m.image);
      detailRoot.innerHTML =
        '<div class="crumb">Our Minerals / ' + esc(m.name) + '</div>' +
        '<h1 style="text-transform:uppercase;font-size:38px">' + esc(m.name) + ' <span style="color:var(--gold)">(' + esc(m.symbol) + ')</span></h1>' +
        '<p style="color:var(--gold);font-weight:700;font-size:17px;margin:8px 0 24px">' + esc(m.label) + '</p>' +
        '<div class="detail-gallery"><img class="main-img" src="' + esc(gal[0]) + '" data-seed="min-' + esc(m.id) + '-a" alt="' + esc(m.name) + '" onerror="window.__imgFb&&window.__imgFb(this)">' +
        '<div class="side"><img src="' + esc(gal[1]) + '" data-seed="min-' + esc(m.id) + '-b" alt="' + esc(m.name) + ' stock" onerror="window.__imgFb&&window.__imgFb(this)"><img src="' + esc(gal[2]) + '" data-seed="min-' + esc(m.id) + '-c" alt="' + esc(m.name) + ' packaging" onerror="window.__imgFb&&window.__imgFb(this)"></div></div>' +
        '<p style="margin:26px 0;color:#444;max-width:860px">' + esc(m.description) + '</p>' +
        '<div class="two-col"><div><h3 style="margin-bottom:6px">Technical Specifications</h3>' +
        '<table class="spec-table">' +
        row("Chemical Symbol", m.symbol) + row("Purity / Grade", m.purity) + row("Form", m.form) +
        row("Origin", m.origin) + row("Packaging", m.packaging) + row("HS Code", m.hsCode) +
        row("Minimum Order Quantity", m.moq) + row("Stock Status", m.stock) +
        '</table>' +
        '<button type="button" class="btn btn-dark" id="dl-assay">Download Sample Assay Certificate (PDF)</button> ' +
        '<a class="btn btn-outline" href="minerals.html">Back to All Minerals</a>' +
        '</div><div>' + quoteFormHTML(m) + '</div></div>';
      bindForm($("#quote-form"));
      var dl = $("#dl-assay");
      if (dl) dl.addEventListener("click", function () { downloadAssay(m); });
    }
  }
  function row(k, v) { return "<tr><th>" + esc(k) + "</th><td>" + esc(v) + "</td></tr>"; }

  function mineralOptions(selected) {
    return getMinerals().map(function (m) {
      return '<option value="' + esc(m.id) + '"' + (m.id === selected ? " selected" : "") + '>' + esc(m.name) + " (" + esc(m.symbol) + ")</option>";
    }).join("");
  }
  function quoteFormHTML(m) {
    return '<form class="form-card lead-form" id="quote-form" novalidate><h3>Request Purchase Quote</h3>' +
      '<p style="color:#888;font-size:13.5px">Pre-selected: <strong>' + esc(m.name) + '</strong>. We reply with a firm offer incl. assay results.</p>' +
      '<label class="f">Mineral</label><select name="mineral" required>' + mineralOptions(m.id) + '</select>' +
      '<div class="form-row"><div><label class="f">Quantity</label><input type="text" name="quantity" placeholder="e.g. 25 MT" required></div>' +
      '<div><label class="f">Your City / Country</label><input type="text" name="destination" placeholder="e.g. Johannesburg, South Africa" required></div></div>' +
      '<div class="form-row"><div><label class="f">Full Name</label><input type="text" name="name" required></div>' +
      '<div><label class="f">Company</label><input type="text" name="company"></div></div>' +
      '<div class="form-row"><div><label class="f">Email</label><input type="email" name="email" required></div>' +
      '<div><label class="f">Phone / WhatsApp *</label><input type="tel" name="phone" required placeholder="+27 …"></div></div>' +
      '<label class="f">Message</label><textarea name="message" placeholder="Target price basis, LOI details, timeline…"></textarea>' +
      honeypot() + submitRow("Submit Purchase Inquiry") + '</form>';
  }
  function honeypot() { return '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'; }
  function submitRow(label) {
    var rc = CFG.recaptchaSiteKey ? '<div class="g-recaptcha" data-sitekey="' + esc(CFG.recaptchaSiteKey) + '"></div>' : '<p class="recaptcha-note">🔒 Spam protection: add your reCAPTCHA site key in assets/js/data.js (SITE_CONFIG.recaptchaSiteKey) before launch.</p>';
    return rc + '<button type="submit" class="btn btn-gold" style="margin-top:14px;width:100%">' + label + '</button><div class="form-msg" role="status"></div>';
  }

  /* Sample assay certificate download (printable HTML saved as .html; print → PDF in browser) */
  function downloadAssay(m) {
    var html = "<!doctype html><html><head><meta charset='utf-8'><title>Sample Assay — " + esc(m.name) + "</title><style>body{font-family:Arial;padding:40px;color:#222}h1{color:#8a6d2f}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:10px;text-align:left}.sample{background:#fdf3d8;border:2px dashed #C5A059;padding:12px;font-weight:bold}</style></head><body>" +
      "<p class='sample'>SAMPLE — FOR ILLUSTRATION ONLY. Real lot certificates are issued by the appointed independent laboratory (e.g. SGS / Alex Stewart) per lot.</p>" +
      "<h1>Certificate of Assay (Sample)</h1><p><strong>" + esc(CFG.companyName || "") + "</strong></p><table>" +
      "<tr><th>Mineral</th><td>" + esc(m.name) + " (" + esc(m.symbol) + ")</td></tr>" +
      "<tr><th>Commodity</th><td>" + esc(m.label) + "</td></tr>" +
      "<tr><th>Purity / Grade</th><td>" + esc(m.purity) + "</td></tr>" +
      "<tr><th>Form</th><td>" + esc(m.form) + "</td></tr>" +
      "<tr><th>Origin</th><td>" + esc(m.origin) + "</td></tr>" +
      "<tr><th>HS Code</th><td>" + esc(m.hsCode) + "</td></tr></table>" +
      "<p>Method: Independent sampling &amp; assay before sale. Full lot-specific report accompanies every contract.</p>" +
      "<script>window.print()<\/script></body></html>";
    var blob = new Blob([html], { type: "text/html" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "sample-assay-" + m.id + ".html"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* Generic lead-form handling (quote, buyer account, contact) */
  function bindForm(form) {
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = $(".form-msg", form);
      if ($('[name="website"]', form) && $('[name="website"]', form).value) return; // honeypot
      var data = {}, files = [], fileObjs = [];
      $$("input,select,textarea", form).forEach(function (el) {
        if (!el.name) return;
        if (el.type === "checkbox") { if (el.checked) (data[el.name] = data[el.name] || []).push(el.value); }
        else if (el.type === "file") { fileObjs = Array.prototype.slice.call(el.files || []); files = fileObjs.map(function (f) { return f.name; }); }
        else data[el.name] = el.value.trim();
      });
      function fail(text, fieldName) {
        msg.className = "form-msg err"; msg.textContent = text;
        if (fieldName) { var ff = $('[name="' + fieldName + '"]', form); if (ff) ff.focus(); }
      }
      var required = ["name", "email", "phone"];
      if (form.id === "quote-form") required = required.concat(["quantity", "destination"]);
      if (form.id === "buyer-form") required = required.concat(["country"]);
      if (form.id === "contact-form") required = ["name", "email"]; // phone optional on general contact (validated below if given)
      for (var i = 0; i < required.length; i++) {
        if (!data[required[i]]) { fail("Please complete all required fields marked * — we need real details to reply to you.", required[i]); return; }
      }
      if ((data.name || "").replace(/\s/g, "").length < 3 || !/[A-Za-z]/.test(data.name || "")) { fail("Please enter your real full name (at least 3 characters).", "name"); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "")) { fail("Please enter a valid email address, e.g. you@company.com — we will reply to this email.", "email"); return; }
      var phoneDigits = String(data.phone || "").replace(/[\s+\-()]/g, "");
      if (data.phone && (!/^\d+$/.test(phoneDigits) || phoneDigits.length < 9 || phoneDigits.length > 15)) { fail("Please enter a real phone / WhatsApp number including country code, e.g. +27 12 345 6789.", "phone"); return; }
      if (form.id === "buyer-form") {
        if (String(data.name || "").trim().split(/\s+/).filter(Boolean).length < 2) { fail("Please enter your FULL name — first and last name, e.g. Jordan Smith.", "name"); return; }
        if ((data.country || "").length < 2) { fail("Please enter your country of company registration.", "country"); return; }
        if (!data.minerals || !data.minerals.length) { fail("Please tick at least one mineral you are interested in: Raw Gold Dust, Nuggets or Dore Bars.", "minerals"); return; }
        if (!fileObjs.length) { fail("Please attach at least one legal document — e.g. company registration certificate, valid ID, passport, driving licence or residence document (PDF/photo, max 10MB each).", "kyc"); return; }
        for (var fi = 0; fi < fileObjs.length; fi++) {
          var fo = fileObjs[fi];
          if (!/\.(pdf|jpg|jpeg|png|doc|docx)$/i.test(fo.name)) { fail("Document '" + fo.name + "' is not allowed — please attach PDF, JPG, PNG or DOC files.", "kyc"); return; }
          if (fo.size > 10 * 1024 * 1024) { fail("Document '" + fo.name + "' is larger than 10MB — please compress or send a smaller photo/PDF.", "kyc"); return; }
        }
      }
      if (form.id === "quote-form") {
        var qm = String(data.quantity || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
        if (!qm || parseFloat(qm[1]) <= 0) { fail("Please enter a valid quantity, e.g. 25 kg or 2 MT.", "quantity"); return; }
        if ((data.destination || "").length < 3) { fail("Please enter your city / country.", "destination"); return; }
      }
      data.type = form.id; data.files = files;
      var saved = saveInquiry(data);
      // Email a copy automatically to the seller via FormSubmit AJAX (gyanijordan@gmail.com).
      // First-ever submission triggers ONE activation email to that inbox — after the owner clicks
      // "Activate Form", copies arrive silently. WhatsApp (below) always delivers instantly regardless.
      try {
        var payload = { _subject: "New website inquiry " + saved.ref + " (" + form.id + ")", ref: saved.ref };
        Object.keys(data).forEach(function (k) { if (k !== "website") payload[k] = Array.isArray(data[k]) ? data[k].join(", ") : data[k]; });
        if (files.length) payload.documents = files.join(", ") + " — buyer will resend the document files on WhatsApp";
        fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CFG.email || ""), {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).catch(function () {});
      } catch (e) {}
      // Direct delivery: open WhatsApp with the full inquiry pre-filled so it arrives in the owner's
      // WhatsApp (+27 78 061 5983), with a mailto fallback to the company email. True server-side email
      // needs an activated form endpoint (see README "Form delivery").
      var lines = ["Hello East Africa Gold Mines Ltd, I have a new website inquiry (" + saved.ref + "):"];
      Object.keys(data).forEach(function (k) {
        if (k === "type" || k === "files" || k === "website") return;
        var v = data[k]; if (v === "" || v == null) return;
        lines.push(k + ": " + (Array.isArray(v) ? v.join(", ") : v));
      });
      if (files.length) lines.push("Legal document(s) attached: " + files.join(", ") + " (I am sending the document files here in WhatsApp now)");
      var text = lines.join("\n");
      var waUrl = waUrlFor(text);
      var mailUrl = "mailto:" + (CFG.email || "") + "?subject=" + encodeURIComponent("Website inquiry " + saved.ref) + "&body=" + encodeURIComponent(text);
      msg.className = "form-msg ok";
      msg.innerHTML = "✓ Thank you! Your inquiry <strong>" + esc(saved.ref) + "</strong> is ready — opening WhatsApp to send it directly to us, and we also email a copy to gyanijordan@gmail.com. " +
        "<a style='text-decoration:underline;font-weight:800' href='" + esc(waUrl) + "' target='_blank' rel='noopener'>Tap here if WhatsApp did not open →</a> " +
        "Or <a style='text-decoration:underline' href='" + esc(mailUrl) + "'>send by email</a> instead.";
      form.reset();
      openWhatsApp(text);
    });
  }
  $$(".lead-form").forEach(bindForm);

  /* Populate any mineral <select data-mineral-select> and news year etc. */
  $$("select[data-mineral-select]").forEach(function (sel) { sel.innerHTML = mineralOptions(null); });

  /* Map */
  var map = $("#office-map");
  if (map && CFG.mapEmbed) map.innerHTML = '<iframe class="map" loading="lazy" title="Office location map" src="' + esc(CFG.mapEmbed) + '"></iframe>';
})();
