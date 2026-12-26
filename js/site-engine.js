/* ==========================================================================
   Dentist Website Template - Unified Data & Booking Engine
   Loads all clinic data from ./data/clinic-data.json and powers:
   - Automatic cross-page content updates from clinic-data.json
   - WhatsApp autofill booking for ALL inline & modal forms
   - Call, WhatsApp & Google Maps quick-action docks (mobile & desktop)
   - Responsive navbar, mobile drawer, booking modal, sliders, FAQs, filters
   ========================================================================== */

(function () {
  "use strict";

  const DEFAULT_CONFIG = {"_instructions": "Edit ONLY this file when customizing this template for a new dental clinic. All 8 pages update automatically.", "clinic": {"name": "Elite Smiles", "fullBrandTitle": "Elite Smiles Orthodontics", "monogram": "E", "tagline": "Aesthetics & Implants", "shortTagline": "Aesthetics", "description": "Paschim Vihar's premier destination for MDS-certified orthodontics, invisible aligners, and precision implantology.", "badgeText": "DCI Registered Specialist", "appointmentNotice": "Strictly by Appointment", "copyrightYear": "2026"}, "doctor": {"fullName": "Dr. Vikram Sharma", "shortName": "Dr. Sharma", "credentials": "MDS Orthodontics & Dentofacial Orthopedics", "experience": "14+ Years Clinical Excellence", "photo": "assets/doctor.webp"}, "location": {"street": "Main Club Road, Paschim Vihar", "locality": "Paschim Vihar", "city": "Delhi", "fullCity": "New Delhi", "pincode": "110063", "fullAddress": "Main Club Road, Paschim Vihar, New Delhi, Delhi - 110063", "parkingNote": "Dedicated patient parking available.", "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Main+Club+Road+Paschim+Vihar+New+Delhi+110063", "googleMapsEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14004.939886292352!2d77.0858169168926!3d28.675132338167527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d046f5eb8a1ad%3A0x6b6d5102ab3c139c!2sPaschim%20Vihar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"}, "contact": {"phoneDisplay": "+91 96436 05267", "phoneHref": "+919643605267", "whatsappNumber": "919643605267", "whatsappDefaultMessage": "Hello, I would like to book a dental consultation.", "email": "info@elitesmiles.in", "consultEmail": "consult@elitesmiles.in"}, "hours": [{"days": "Mon - Sat", "time": "10:00 AM - 8:00 PM", "highlight": false}, {"days": "Sunday", "time": "By Appointment", "highlight": true}], "socials": {"instagram": "https://www.instagram.com/", "facebook": "https://www.facebook.com/", "youtube": "https://www.youtube.com/", "googleMaps": "https://www.google.com/maps/search/?api=1&query=Main+Club+Road+Paschim+Vihar+New+Delhi+110063"}, "navigation": [{"label": "Home", "href": "index.html", "key": "index"}, {"label": "Services", "href": "services.html", "key": "services"}, {"label": "Invisalign", "href": "invisalign.html", "key": "invisalign"}, {"label": "Dental Implants", "href": "dental-implants.html", "key": "dental-implants"}, {"label": "Results", "href": "results.html", "key": "results"}, {"label": "Reviews", "href": "reviews.html", "key": "reviews"}, {"label": "About", "href": "about.html", "key": "about"}, {"label": "Contact", "href": "contact.html", "key": "contact"}], "treatments": [{"id": "invisalign", "name": "Invisible Aligners (Invisalign)", "category": "Orthodontics", "duration": "6 - 18 Months", "priceNote": "0% EMI Available", "pageUrl": "invisalign.html"}, {"id": "dental-implants", "name": "Permanent Dental Implants", "category": "Implantology", "duration": "Single Visit Placement", "priceNote": "Lifetime Implant Warranty", "pageUrl": "dental-implants.html"}, {"id": "braces", "name": "Aesthetic / Ceramic Braces", "category": "Orthodontics", "duration": "12 - 18 Months", "priceNote": "Flexible Plans", "pageUrl": "services.html"}, {"id": "full-mouth", "name": "Full Mouth Reconstruction", "category": "Implantology & Prosthodontics", "duration": "Custom Clinical Plan", "priceNote": "3D Digital Planning", "pageUrl": "dental-implants.html"}, {"id": "smile-makeover", "name": "Cosmetic Smile Makeover / Veneers", "category": "Cosmetic Dentistry", "duration": "2 - 3 Visits", "priceNote": "Digital Smile Preview", "pageUrl": "services.html"}, {"id": "root-canal", "name": "Painless Root Canal & Crown", "category": "Endodontics", "duration": "Single Sitting", "priceNote": "Microscopic Precision", "pageUrl": "services.html"}, {"id": "general-consultation", "name": "General Specialist Consultation & 3D Scan", "category": "Diagnostics", "duration": "30 Mins", "priceNote": "Includes Digital Assessment", "pageUrl": "contact.html"}], "booking": {"modalTitle": "Book Your Consultation", "modalSubtitle": "Select your treatment and preferred slot. Submitting opens a pre-filled WhatsApp message directly with our clinic.", "submitButtonText": "Send Booking via WhatsApp", "timeSlots": ["Morning (10:00 AM - 1:00 PM)", "Afternoon (1:00 PM - 5:00 PM)", "Evening (5:00 PM - 8:00 PM)", "Flexible / First Available Slot"], "whatsappGreeting": "Hello {{clinicName}}, I would like to book an appointment.", "whatsappClosing": "Please confirm my appointment slot. Thank you!"}, "seo": {"siteUrl": "https://elitesmiles.in", "ogImage": "assets/og-image.jpg", "favicon": "assets/logo.ico"}};

  // Baseline template strings used for safe automatic text-node rebranding
  const BASELINE_TOKENS = {
    fullBrandTitle: "Elite Smiles Orthodontics",
    clinicName: "Elite Smiles",
    tagline: "Aesthetics & Implants",
    doctorFull: "Dr. Vikram Sharma",
    doctorShort: "Dr. Sharma",
    street: "Main Club Road, Paschim Vihar",
    locality: "Paschim Vihar",
    fullCityPin: "New Delhi, 110063",
    fullCityDelhiPin: "New Delhi, Delhi - 110063",
    fullCity: "New Delhi",
    city: "Delhi",
    pincode: "110063",
    phoneDisplay: "+91 96436 05267",
    email: "info@elitesmiles.in",
    consultEmail: "consult@elitesmiles.in"
  };

  let SITE_CONFIG = DEFAULT_CONFIG;

  function cleanDigits(val) {
    return String(val || "").replace(/[^0-9]/g, "");
  }

  function buildWhatsAppUrl(number, message) {
    const num = cleanDigits(number);
    return `https://wa.me/${num}?text=${encodeURIComponent(message || "")}`;
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getCurrentPageKey() {
    const file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    return file.replace(/\.html$/, "") || "index";
  }

  function getCurrentPageLabel() {
    const key = getCurrentPageKey();
    const nav = (SITE_CONFIG.navigation || []).find((n) => n.key === key);
    return nav ? nav.label : document.title.split("|")[0].trim() || "Website";
  }

  async function loadConfig() {
    try {
      const res = await fetch("./data/clinic-data.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      SITE_CONFIG = deepMerge(DEFAULT_CONFIG, data);
    } catch (err) {
      console.info(
        "[Template Engine] Using embedded default config. To see live edits to data/clinic-data.json, open the site via a local server (e.g. VS Code Live Server) or web hosting.",
        err
      );
      SITE_CONFIG = DEFAULT_CONFIG;
    }
    window.CLINIC_CONFIG = SITE_CONFIG;
    return SITE_CONFIG;
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    const out = Array.isArray(target) ? [...target] : { ...target };
    for (const key of Object.keys(source)) {
      if (
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key]) &&
        target[key] &&
        typeof target[key] === "object" &&
        !Array.isArray(target[key])
      ) {
        out[key] = deepMerge(target[key], source[key]);
      } else {
        out[key] = source[key];
      }
    }
    return out;
  }

  function replaceBaselineStrings(str, cfg) {
    if (!str || typeof str !== "string") return str;
    let out = str;
    const pairs = [
      [BASELINE_TOKENS.fullBrandTitle, cfg.clinic.fullBrandTitle || cfg.clinic.name],
      [BASELINE_TOKENS.clinicName, cfg.clinic.name],
      [BASELINE_TOKENS.tagline, cfg.clinic.tagline],
      [BASELINE_TOKENS.doctorFull, cfg.doctor.fullName],
      [BASELINE_TOKENS.doctorShort, cfg.doctor.shortName],
      [BASELINE_TOKENS.street, cfg.location.street],
      [BASELINE_TOKENS.fullCityDelhiPin, `${cfg.location.fullCity}, ${cfg.location.city} - ${cfg.location.pincode}`],
      [BASELINE_TOKENS.fullCityPin, `${cfg.location.fullCity}, ${cfg.location.pincode}`],
      [BASELINE_TOKENS.locality, cfg.location.locality],
      [BASELINE_TOKENS.fullCity, cfg.location.fullCity],
      [BASELINE_TOKENS.city, cfg.location.city],
      [BASELINE_TOKENS.pincode, cfg.location.pincode],
      [BASELINE_TOKENS.phoneDisplay, cfg.contact.phoneDisplay],
      [BASELINE_TOKENS.consultEmail, cfg.contact.consultEmail || cfg.contact.email],
      [BASELINE_TOKENS.email, cfg.contact.email]
    ];
    for (const [from, to] of pairs) {
      if (from && to && from !== to && out.includes(from)) {
        out = out.split(from).join(to);
      }
    }
    return out;
  }

  function hydrateTextNodes(cfg) {
    // Update document title & meta tags
    document.title = replaceBaselineStrings(document.title, cfg);
    document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]').forEach((m) => {
      const content = m.getAttribute("content");
      if (content) m.setAttribute("content", replaceBaselineStrings(content, cfg));
    });
    const ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && cfg.seo && cfg.seo.ogImage) ogImg.setAttribute("content", cfg.seo.ogImage);
    const fav = document.querySelector('link[rel="icon"]');
    if (fav && cfg.seo && cfg.seo.favicon) fav.setAttribute("href", cfg.seo.favicon);

    // Safe text-node rebranding across body
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA" || tag === "OPTION") {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) nodes.push(current);
    nodes.forEach((n) => {
      const updated = replaceBaselineStrings(n.nodeValue, cfg);
      if (updated !== n.nodeValue) n.nodeValue = updated;
    });
  }

  function hydrateBoundElements(cfg) {
    const mapUrl = cfg.location.googleMapsUrl || cfg.socials.googleMaps || "#";
    const defaultWaUrl = buildWhatsAppUrl(
      cfg.contact.whatsappNumber,
      cfg.contact.whatsappDefaultMessage || `Hello ${cfg.clinic.name}, I would like to book a consultation.`
    );
    const telHref = `tel:${cfg.contact.phoneHref || cleanDigits(cfg.contact.phoneDisplay)}`;

    // Generic data-config text bindings
    const textMap = {
      "clinic.name": cfg.clinic.name,
      "clinic.fullBrandTitle": cfg.clinic.fullBrandTitle || cfg.clinic.name,
      "clinic.monogram": cfg.clinic.monogram || (cfg.clinic.name || "C").charAt(0).toUpperCase(),
      "clinic.tagline": cfg.clinic.tagline,
      "clinic.shortTagline": cfg.clinic.shortTagline || cfg.clinic.tagline,
      "clinic.description": cfg.clinic.description,
      "clinic.badgeText": cfg.clinic.badgeText,
      "clinic.appointmentNotice": cfg.clinic.appointmentNotice,
      "clinic.copyright": `© ${cfg.clinic.copyrightYear || new Date().getFullYear()} ${cfg.clinic.name}. All Rights Reserved.`,
      "doctor.fullName": cfg.doctor.fullName,
      "doctor.shortName": cfg.doctor.shortName,
      "location.short": `${cfg.location.locality}, ${cfg.location.city}`,
      "location.street": cfg.location.street,
      "location.cityLine": `${cfg.location.fullCity}, ${cfg.location.pincode}`,
      "location.fullAddress": cfg.location.fullAddress,
      "contact.phoneDisplay": cfg.contact.phoneDisplay,
      "contact.email": cfg.contact.email,
      "contact.consultEmail": cfg.contact.consultEmail || cfg.contact.email,
      "booking.modalTitle": cfg.booking.modalTitle,
      "booking.modalSubtitle": cfg.booking.modalSubtitle
    };

    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (textMap[key] !== undefined) el.textContent = textMap[key];
    });

    // Bind links
    document.querySelectorAll('a[href^="tel:"], [data-config-href="phone"]').forEach((a) => {
      a.setAttribute("href", telHref);
    });
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      const isConsult = (a.getAttribute("href") || "").includes("consult@") || a.getAttribute("data-config-href") === "consultEmail";
      const targetEmail = isConsult ? (cfg.contact.consultEmail || cfg.contact.email) : cfg.contact.email;
      a.setAttribute("href", `mailto:${targetEmail}`);
    });
    document.querySelectorAll('[data-config-href="whatsapp"]').forEach((a) => {
      const customText = a.getAttribute("data-wa-message");
      a.setAttribute("href", customText ? buildWhatsAppUrl(cfg.contact.whatsappNumber, replaceBaselineStrings(customText, cfg)) : defaultWaUrl);
    });
    // Also update any pre-existing wa.me links in body
    document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
      if (a.hasAttribute("data-config-href")) return;
      try {
        const url = new URL(a.getAttribute("href"));
        const existingText = url.searchParams.get("text") || cfg.contact.whatsappDefaultMessage;
        a.setAttribute("href", buildWhatsAppUrl(cfg.contact.whatsappNumber, replaceBaselineStrings(existingText, cfg)));
      } catch (_) {
        a.setAttribute("href", defaultWaUrl);
      }
    });
    document.querySelectorAll('[data-config-href="maps"], a[href*="google.com/maps/place"], a[href*="google.com/maps/search"]').forEach((a) => {
      a.setAttribute("href", mapUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
    document.querySelectorAll('[data-config-href="instagram"]').forEach((a) => {
      if (cfg.socials.instagram) a.setAttribute("href", cfg.socials.instagram);
    });

    // Bind Google Maps embed iframes
    document.querySelectorAll('iframe[data-config-map-embed], iframe[src*="google.com/maps/embed"]').forEach((ifr) => {
      if (cfg.location.googleMapsEmbedUrl) {
        ifr.setAttribute("src", cfg.location.googleMapsEmbedUrl);
      }
    });

    // Bind operating hours lists
    document.querySelectorAll("[data-config-hours]").forEach((ul) => {
      if (!Array.isArray(cfg.hours) || !cfg.hours.length) return;
      const isLight = ul.getAttribute("data-config-hours") === "light";
      ul.innerHTML = cfg.hours
        .map((h) => {
          if (isLight) {
            return `<li class="flex justify-between max-w-sm"><span>${escapeHtml(h.days)}</span><span class="${h.highlight ? "text-gold-600 font-semibold italic" : "text-dark-600 font-light"}">${escapeHtml(h.time)}</span></li>`;
          }
          return `<li class="flex justify-between border-b border-dark-800/50 pb-2"><span>${escapeHtml(h.days)}</span><span class="${h.highlight ? "text-gold-400" : "text-white"}">${escapeHtml(h.time)}</span></li>`;
        })
        .join("");
    });

    // Bind doctor photo if customized
    if (cfg.doctor && cfg.doctor.photo) {
      document.querySelectorAll('img[src*="doctor.webp"]').forEach((img) => {
        img.setAttribute("src", cfg.doctor.photo);
      });
    }

    // Populate all treatment selects from JSON
    const pageKey = getCurrentPageKey();
    const treatments = Array.isArray(cfg.treatments) ? cfg.treatments : [];
    document.querySelectorAll('select[name="interest"], select[data-treatment-select]').forEach((sel) => {
      const prevDefault = sel.getAttribute("data-default-treatment") || "";
      sel.innerHTML = "";
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Select Treatment / Service";
      placeholder.disabled = true;
      sel.appendChild(placeholder);

      let matched = false;
      treatments.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.name;
        opt.textContent = t.priceNote ? `${t.name} — ${t.priceNote}` : t.name;
        if (
          (prevDefault && (t.id === prevDefault || t.name.toLowerCase().includes(prevDefault.toLowerCase()))) ||
          (!prevDefault && pageKey === "invisalign" && t.id === "invisalign") ||
          (!prevDefault && pageKey === "dental-implants" && t.id === "dental-implants")
        ) {
          opt.selected = true;
          matched = true;
        }
        sel.appendChild(opt);
      });
      if (!matched) placeholder.selected = true;
    });

    // Populate all time-slot selects from JSON
    const slots = (cfg.booking && Array.isArray(cfg.booking.timeSlots)) ? cfg.booking.timeSlots : [];
    document.querySelectorAll('select[name="timeSlot"], select[data-timeslot-select]').forEach((sel) => {
      sel.innerHTML = "";
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Preferred Time Slot (Optional)";
      sel.appendChild(placeholder);
      slots.forEach((slot) => {
        const opt = document.createElement("option");
        opt.value = slot;
        opt.textContent = slot;
        sel.appendChild(opt);
      });
    });

    // Set min date to today on all date inputs
    const today = getTodayISO();
    document.querySelectorAll('input[type="date"]').forEach((inp) => {
      inp.setAttribute("min", today);
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ========================================================================
  // UNIFIED WHATSAPP BOOKING ENGINE (ALL FORMS: INLINE + MODAL)
  // ========================================================================
  function formatWhatsAppBookingMessage(data, cfg) {
    const greeting = (cfg.booking.whatsappGreeting || "Hello {clinicName}, I would like to book an appointment.")
      .replace("{clinicName}", cfg.clinic.name)
      .replace("{doctorName}", cfg.doctor.fullName);
    const closing = cfg.booking.whatsappClosing || "Please confirm my appointment slot. Thank you!";

    const lines = [
      greeting,
      "",
      `*Patient Name:* ${data.fullName}`,
      `*Phone Number:* ${data.phone}`,
      `*Selected Treatment:* ${data.treatment}`
    ];
    if (data.date) lines.push(`*Preferred Date:* ${data.date}`);
    if (data.timeSlot) lines.push(`*Preferred Time:* ${data.timeSlot}`);
    if (data.message) lines.push(`*Concern / Notes:* ${data.message}`);
    lines.push(`*Clinic Location:* ${cfg.location.locality}, ${cfg.location.city}`);
    lines.push(`*Inquiry Page:* ${getCurrentPageLabel()}`);
    lines.push("");
    lines.push(closing);
    return lines.join("\n");
  }

  function showFieldError(form, message) {
    let errBox = form.querySelector(".booking-form-error");
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "booking-form-error p-3 border border-red-500/40 bg-red-950/40 text-red-300 text-xs rounded-sm";
      form.prepend(errBox);
    }
    errBox.innerHTML = `<i class="fa-solid fa-circle-exclamation mr-2"></i>${escapeHtml(message)}`;
    errBox.classList.remove("hidden");
  }

  function clearFieldError(form) {
    const errBox = form.querySelector(".booking-form-error");
    if (errBox) errBox.classList.add("hidden");
  }

  function renderConfirmationPanel(form, data, waUrl, rawMessage) {
    const isLight = Boolean(form.closest(".bg-white, .bg-dark-50"));
    let panel = form.parentElement.querySelector(".whatsapp-booking-confirmation");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "whatsapp-booking-confirmation";
      form.insertAdjacentElement("afterend", panel);
    }

    const cardClasses = isLight
      ? "bg-dark-50 border border-gold-500/40 text-dark-900 p-6 md:p-8 rounded-sm space-y-5"
      : "bg-dark-900/90 border border-gold-400/40 text-white p-6 md:p-8 rounded-sm space-y-5";
    const subText = isLight ? "text-dark-600" : "text-dark-300";
    const rowBorder = isLight ? "border-dark-200" : "border-dark-800";

    panel.className = `whatsapp-booking-confirmation ${cardClasses}`;
    panel.innerHTML = `
      <div class="flex items-start gap-4">
        <div class="w-11 h-11 rounded-full bg-green-500/15 border border-green-500/40 text-green-400 flex items-center justify-center shrink-0 text-xl">
          <i class="fa-brands fa-whatsapp"></i>
        </div>
        <div>
          <h4 class="font-serif text-xl md:text-2xl font-semibold">WhatsApp Booking Ready</h4>
          <p class="${subText} text-xs md:text-sm mt-1">
            Your selected treatment details have been prepared for WhatsApp. If WhatsApp didn't open automatically, tap the button below.
          </p>
        </div>
      </div>

      <div class="text-xs md:text-sm space-y-2 border-t border-b ${rowBorder} py-4">
        <div class="flex justify-between gap-4"><span class="${subText}">Patient</span><strong class="text-right">${escapeHtml(data.fullName)}</strong></div>
        <div class="flex justify-between gap-4"><span class="${subText}">Phone</span><strong class="text-right">${escapeHtml(data.phone)}</strong></div>
        <div class="flex justify-between gap-4"><span class="${subText}">Treatment</span><strong class="text-gold-400 text-right">${escapeHtml(data.treatment)}</strong></div>
        ${data.date ? `<div class="flex justify-between gap-4"><span class="${subText}">Preferred Date</span><strong class="text-right">${escapeHtml(data.date)}</strong></div>` : ""}
        ${data.timeSlot ? `<div class="flex justify-between gap-4"><span class="${subText}">Preferred Time</span><strong class="text-right">${escapeHtml(data.timeSlot)}</strong></div>` : ""}
        ${data.message ? `<div class="flex justify-between gap-4"><span class="${subText}">Notes</span><strong class="text-right">${escapeHtml(data.message)}</strong></div>` : ""}
      </div>

      <div class="flex flex-col sm:flex-row gap-3">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer"
           class="flex-1 bg-green-600 hover:bg-green-500 text-white py-3.5 px-5 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors">
          <i class="fa-brands fa-whatsapp text-base"></i> Open WhatsApp Chat
        </a>
        <button type="button" class="copy-booking-btn border border-gold-400/50 hover:border-gold-400 text-gold-400 py-3.5 px-4 rounded-sm text-xs font-bold uppercase tracking-widest transition-colors">
          <i class="fa-regular fa-copy mr-1"></i> Copy Details
        </button>
      </div>
      <div class="text-center">
        <button type="button" class="reset-booking-btn text-xs ${subText} hover:text-gold-400 underline underline-offset-4 transition-colors">
          Edit details or book another appointment
        </button>
      </div>
    `;

    form.style.display = "none";
    panel.classList.remove("hidden");

    const copyBtn = panel.querySelector(".copy-booking-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rawMessage).then(() => {
            copyBtn.innerHTML = '<i class="fa-solid fa-check mr-1"></i> Copied';
            setTimeout(() => {
              copyBtn.innerHTML = '<i class="fa-regular fa-copy mr-1"></i> Copy Details';
            }, 2000);
          });
        }
      });
    }

    const resetBtn = panel.querySelector(".reset-booking-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        panel.classList.add("hidden");
        form.style.display = "";
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove("opacity-60");
        }
      });
    }
  }

  function wireAllForms() {
    document.querySelectorAll("form").forEach((form) => {
      // Remove any legacy inline onsubmit handlers and broken /api/submit-lead actions
      form.removeAttribute("onsubmit");
      form.setAttribute("action", "javascript:void(0)");
      form.setAttribute("novalidate", "novalidate");

      // Prevent duplicate listeners
      if (form.dataset.waWired === "true") return;
      form.dataset.waWired = "true";

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        clearFieldError(form);

        const nameInput = form.querySelector('input[name="fullName"]');
        const phoneInput = form.querySelector('input[name="phone"]');
        const treatmentSelect = form.querySelector('select[name="interest"]');
        const dateInput = form.querySelector('input[name="date"]');
        const timeSelect = form.querySelector('select[name="timeSlot"]');
        const msgInput = form.querySelector('textarea[name="message"], input[name="message"]');

        const fullName = nameInput ? nameInput.value.trim() : "";
        const phoneRaw = phoneInput ? phoneInput.value.trim() : "";
        const phoneDigits = cleanDigits(phoneRaw);
        const treatment = treatmentSelect ? treatmentSelect.value.trim() : "General Specialist Consultation";
        const date = dateInput ? dateInput.value.trim() : "";
        const timeSlot = timeSelect ? timeSelect.value.trim() : "";
        const message = msgInput ? msgInput.value.trim() : "";

        if (fullName.length < 2) {
          showFieldError(form, "Please enter your full name.");
          if (nameInput) nameInput.focus();
          return;
        }
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
          showFieldError(form, "Please enter a valid 10-digit mobile number.");
          if (phoneInput) phoneInput.focus();
          return;
        }
        if (treatmentSelect && !treatment) {
          showFieldError(form, "Please select a treatment or service.");
          treatmentSelect.focus();
          return;
        }

        const payload = { fullName, phone: phoneRaw, treatment, date, timeSlot, message };
        const waText = formatWhatsAppBookingMessage(payload, SITE_CONFIG);
        const waUrl = buildWhatsAppUrl(SITE_CONFIG.contact.whatsappNumber, waText);

        // Open WhatsApp directly on user submit gesture
        window.open(waUrl, "_blank", "noopener,noreferrer");

        // Show clean confirmation summary & direct fallback button
        renderConfirmationPanel(form, payload, waUrl, waText);
      });
    });
  }

  // ========================================================================
  // NAVBAR, MOBILE DRAWER & UNIFIED BOOKING MODAL
  // ========================================================================
  function initNavigationAndModal() {
    const navbar = document.getElementById("navbar");
    if (navbar) {
      const onScroll = () => {
        if (window.scrollY > 10) {
          navbar.classList.remove("md:top-[34px]", "md:top-[32px]");
          navbar.classList.add("md:top-0");
        } else {
          navbar.classList.add("md:top-[34px]");
          navbar.classList.remove("md:top-0");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const closeMenuBtn = document.getElementById("closeMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    function closeMobileMenu() {
      if (!mobileMenu) return;
      mobileMenu.classList.add("translate-x-full");
      document.body.classList.remove("overflow-hidden");
    }

    function toggleMobileMenu() {
      if (!mobileMenu) return;
      const isClosed = mobileMenu.classList.contains("translate-x-full");
      if (isClosed) {
        mobileMenu.classList.remove("translate-x-full");
        document.body.classList.add("overflow-hidden");
      } else {
        closeMobileMenu();
      }
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMobileMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeMobileMenu);
    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Unified Booking Modal
    const modal = document.getElementById("appointmentModal");
    const modalContent = document.getElementById("modalContent");
    const closeModalBtn = document.getElementById("closeModalBtn");

    function openAppointmentModal(preselectTreatment) {
      if (!modal) return;
      closeMobileMenu();

      const modalForm = modal.querySelector("form");
      const confirmation = modal.querySelector(".whatsapp-booking-confirmation");
      if (confirmation) confirmation.classList.add("hidden");
      if (modalForm) {
        modalForm.style.display = "";
        clearFieldError(modalForm);
        if (preselectTreatment) {
          const sel = modalForm.querySelector('select[name="interest"]');
          if (sel) {
            const match = Array.from(sel.options).find((o) =>
              o.value.toLowerCase().includes(preselectTreatment.toLowerCase())
            );
            if (match) sel.value = match.value;
          }
        }
      }

      modal.classList.remove("hidden");
      modal.classList.add("flex");
      requestAnimationFrame(() => {
        modal.classList.remove("opacity-0");
        if (modalContent) modalContent.classList.remove("scale-95");
      });
      document.body.classList.add("overflow-hidden");
    }

    function closeAppointmentModal() {
      if (!modal) return;
      modal.classList.add("opacity-0");
      if (modalContent) modalContent.classList.add("scale-95");
      setTimeout(() => {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        if (!mobileMenu || mobileMenu.classList.contains("translate-x-full")) {
          document.body.classList.remove("overflow-hidden");
        }
      }, 250);
    }

    window.openAppointmentModal = openAppointmentModal;
    window.closeAppointmentModal = closeAppointmentModal;

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeAppointmentModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAppointmentModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileMenu();
        closeAppointmentModal();
      }
    });

    // Wire modal triggers: explicit [data-open-booking] or a[href="#contact"] when no inline #contact section exists
    const hasInlineContactSection = Boolean(document.querySelector("section#contact, div#contact"));
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openAppointmentModal(btn.getAttribute("data-book-treatment") || "");
      });
    });

    if (!hasInlineContactSection) {
      document.querySelectorAll('a[href="#contact"]').forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          openAppointmentModal(link.getAttribute("data-book-treatment") || "");
        });
      });
    }
  }

  // ========================================================================
  // INTERACTIVE WIDGETS (BEFORE/AFTER SLIDER, FILTERS, FAQS, FADE-UP)
  // ========================================================================
  function initInteractiveWidgets() {
    // Scroll Reveal
    const fadeEls = document.querySelectorAll(".fade-up");
    if (fadeEls.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      fadeEls.forEach((el) => observer.observe(el));
    } else {
      fadeEls.forEach((el) => el.classList.add("visible"));
    }

    // Draggable Before/After Sliders
    document.querySelectorAll(".ba-container").forEach((container) => {
      const slider = container.querySelector(".ba-slider");
      const beforeImg = container.querySelector(".ba-before");
      if (!slider || !beforeImg) return;
      let isDown = false;

      slider.style.left = "50%";
      beforeImg.style.clipPath = "inset(0 50% 0 0)";

      const updatePosition = (e) => {
        if (!isDown) return;
        if (e.type === "touchmove") e.preventDefault();
        const rect = container.getBoundingClientRect();
        const clientX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
        const x = clientX - rect.left;
        const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
        requestAnimationFrame(() => {
          slider.style.left = percent + "%";
          beforeImg.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
        });
      };

      const startDrag = (e) => {
        isDown = true;
        slider.style.transition = "none";
        beforeImg.style.transition = "none";
        document.body.classList.add("cursor-ew-resize", "select-none");
        if (e.type === "mousedown") e.preventDefault();
        updatePosition(e);
      };

      const stopDrag = () => {
        if (!isDown) return;
        isDown = false;
        slider.style.transition = "left 0.25s ease-out";
        beforeImg.style.transition = "clip-path 0.25s ease-out";
        document.body.classList.remove("cursor-ew-resize", "select-none");
      };

      container.addEventListener("mousedown", startDrag);
      container.addEventListener("touchstart", startDrag, { passive: false });
      window.addEventListener("mousemove", updatePosition);
      window.addEventListener("touchmove", updatePosition, { passive: false });
      window.addEventListener("mouseup", stopDrag);
      window.addEventListener("touchend", stopDrag);
    });

    // Results Category Filter
    const filterBtns = document.querySelectorAll(".filter-btn");
    const caseCards = document.querySelectorAll(".case-card");
    if (filterBtns.length && caseCards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => {
            b.classList.remove("bg-gold-500", "text-dark-950", "border-gold-500");
            b.classList.add("bg-dark-900", "border-dark-700", "text-dark-300");
          });
          btn.classList.add("bg-gold-500", "text-dark-950", "border-gold-500");
          btn.classList.remove("bg-dark-900", "border-dark-700", "text-dark-300");

          const filter = btn.getAttribute("data-filter") || "all";
          caseCards.forEach((card) => {
            const cat = card.getAttribute("data-category") || "";
            if (filter === "all" || cat === filter) {
              card.style.display = "";
            } else {
              card.style.display = "none";
            }
          });
        });
      });
    }

    // FAQ Accordions (if button-based)
    document.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const content = item.querySelector(".faq-content");
        const icon = btn.querySelector("i");
        if (content) content.classList.toggle("hidden");
        if (icon) icon.classList.toggle("rotate-180");
      });
    });
  }

  // Bootstrap
  document.addEventListener("DOMContentLoaded", async () => {
    const cfg = await loadConfig();
    hydrateTextNodes(cfg);
    hydrateBoundElements(cfg);
    wireAllForms();
    initNavigationAndModal();
    initInteractiveWidgets();
  });
})();
