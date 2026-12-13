(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------------- Translations ---------------- */
  const en = {
    nav_about: "About",
    nav_services: "Services",
    nav_why: "Why me",
    nav_process: "Process",
    nav_contact: "Contact",
    nav_wa: "WhatsApp me",

    hero_eyebrow: "Available for new projects",
    hero_title: "Your idea,<br /><em>my code.</em>",
    hero_lead: "Apps, websites, menu pages and cyber security help, all in one place. Clear communication, fair prices and on-time delivery.",
    hero_cta_wa: "Chat on WhatsApp",
    hero_cta_services: "See services",
    hero_location: "Ghoraghat, Dinajpur",
    photo_alt: "Mofizul Islam, founder of Mofizul Tech",

    about_label: "About me",
    about_title: "Complicated tech work,<br />done <em>the simple way.</em>",
    about_p1: "I'm Mofizul Islam, the founder of Mofizul Tech. I work from Ghoraghat, Dinajpur, and my job is to solve real people's problems with simple, practical technology.",
    about_p2: "Whether it's a clean menu page for a small shop, a website or app for a new business, or recovering a hacked account and staying safe online, I treat every project as if it were my own. Before we start, I explain exactly what will be done, how long it will take and what it will cost. No hidden charges, no confusing jargon.",
    about_quote: "My goal is simple: when the work is done, you should say, \"That's exactly what I wanted.\"",
    fact_loc_k: "Location",
    fact_loc_v: "Ghoraghat, Dinajpur, Rangpur",
    fact_lang_k: "Languages",
    fact_lang_v: "Bangla & English",
    fact_area_k: "Service area",
    fact_area_v: "All of Bangladesh, online",

    services_label: "Services",
    services_title: "What I can do for you",
    services_sub: "Tell me what you need, and I'll find the simplest solution that actually works.",
    s_app_t: "App Development & Help",
    s_app_d: "New mobile apps for your business or idea. Fixing problems in an existing app, adding new features, and honest advice on what to build.",
    s_app_l1: "New app builds",
    s_app_l2: "Bug fixes & updates",
    s_app_l3: "App consulting",
    s_sec_t: "Cyber Security Help",
    s_sec_d: "Help recovering hacked Facebook and other accounts, securing your accounts with strong passwords and two-factor login, and simple advice to avoid online scams.",
    s_sec_l1: "Account recovery help",
    s_sec_l2: "Account & phone safety",
    s_sec_l3: "Security advice",
    s_web_t: "Website Development",
    s_web_d: "Fast, good-looking, mobile-friendly websites for businesses, shops, organisations or personal use.",
    s_menu_t: "Menu Page Design",
    s_menu_d: "Online menus for restaurants, cafés and shops, with a QR code so customers can scan and browse the menu on their phone.",
    s_other_t: "Other Tech Help",
    s_other_d: "Don't see your task here? No problem. Tell me about any tech question or issue and I'll show you the way forward.",
    price_ask: "Contact me for pricing",

    why_label: "Why me",
    why_title: "Why choose<br /><em>Mofizul Tech?</em>",
    w1_t: "Fair prices",
    w1_d: "Work is planned around your budget. The price is agreed before we start, with no hidden charges later.",
    w2_t: "Quick replies",
    w2_d: "You talk to me directly on WhatsApp. No agents or middlemen, so you get answers fast.",
    w3_t: "Plain language",
    w3_d: "I explain everything in Bangla or English without the technical jargon, so you always know what's happening.",
    w4_t: "Support after delivery",
    w4_d: "If anything comes up after the work is handed over, just let me know. I'm still here.",

    process_label: "Process",
    process_title: "Done in just 3 steps",
    p1_t: "Tell me what you need",
    p1_d: "Message on WhatsApp, call, or use the form below. Share as much detail as you can.",
    p2_t: "Plan & price agreed",
    p2_d: "I give you a clear plan, timeline and price. Once you're happy, the work begins.",
    p3_t: "Work handed over",
    p3_d: "When it's finished I walk you through it and hand it over, with changes if you need them.",

    contact_label: "Contact",
    contact_title: "Let's get your<br /><em>project started.</em>",
    contact_sub: "WhatsApp is the fastest way to reach me. You can also call, send an email, or fill in the form.",
    c_primary: "Main number",
    c_alt: "Alternative number",
    c_call: "Call",
    c_email: "Email",
    c_address: "Address",
    c_address_v: "Ghoraghat, Dinajpur, Rangpur, Bangladesh",

    f_title: "Send a message",
    f_sub: "Fill in the details. WhatsApp will open with your message ready to send.",
    f_name: "Your name",
    f_name_ph: "e.g. Rakib Hasan",
    f_phone: "Phone / WhatsApp number",
    f_email: "Email",
    f_optional: "(optional)",
    f_service: "Which service do you need?",
    f_msg: "Briefly describe the work",
    f_msg_ph: "e.g. I need a website for my shop...",
    f_send: "Send on WhatsApp",
    f_err_name: "Please enter your name",
    f_err_phone: "Please enter a valid phone number",
    f_err_email: "Please enter a valid email",
    f_err_msg: "Please tell me a little about what you need",
    f_ok: "WhatsApp opened with your message. Review it and press Send to deliver.",
    f_fail: "Could not open WhatsApp. Please use the WhatsApp button or call me directly.",

    footer_tag: "Apps, websites and cyber security, made simple.",
    footer_rights: "All rights reserved.",
    footer_top: "Back to top ↑",
  };

  const bnStatus = {
    f_ok: "আপনার মেসেজ WhatsApp-এ তৈরি হয়েছে। দেখে Send চাপলেই পাঠানো হবে।",
    f_fail: "WhatsApp খোলা যায়নি। WhatsApp বাটন ব্যবহার করুন অথবা সরাসরি কল করুন।",
  };

  // Capture the original Bangla copy from the HTML so it is the single source.
  const bn = { ...bnStatus };
  const pick = (attr, read) =>
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      const k = el.getAttribute(attr);
      if (!(k in bn)) bn[k] = read(el);
    });
  pick("data-i18n", (el) => el.textContent);
  pick("data-i18n-html", (el) => el.innerHTML);
  pick("data-i18n-ph", (el) => el.getAttribute("placeholder"));
  pick("data-i18n-alt", (el) => el.getAttribute("alt"));
  const bnTitle = document.title;

  const dict = { bn, en };
  let lang = "bn";
  const t = (k) => dict[lang][k] ?? bn[k] ?? "";

  function applyLang(next) {
    lang = next === "en" ? "en" : "bn";
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => el.setAttribute("placeholder", t(el.dataset.i18nPh)));
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => el.setAttribute("alt", t(el.dataset.i18nAlt)));
    document.title = lang === "en" ? "Mofizul Tech | App, Website & Cyber Security Services" : bnTitle;
    try { localStorage.setItem("mt-lang", lang); } catch (_) {}
  }

  let saved = null;
  try { saved = localStorage.getItem("mt-lang"); } catch (_) {}
  if (saved === "en") applyLang("en");

  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "bn" ? "en" : "bn"));

  /* ---------------- Nav ---------------- */
  const nav = document.querySelector(".nav");
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Active link highlighting
  const navMap = new Map([...links.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
  const secObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navMap.forEach((a) => a.classList.remove("is-active"));
        navMap.get(e.target.id)?.classList.add("is-active");
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) secObs.observe(s); });

  /* ---------------- Reveal on scroll ---------------- */
  const groups = new Map();
  document.querySelectorAll(".reveal").forEach((el) => {
    const parent = el.parentElement;
    const i = groups.get(parent) ?? 0;
    groups.set(parent, i + 1);
    el.style.setProperty("--d", `${Math.min(i * 0.08, 0.4)}s`);
  });
  const revObs = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); revObs.unobserve(e.target); }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));

  /* ---------------- Card spotlight ---------------- */
  document.querySelectorAll(".card").forEach((card) =>
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    })
  );

  /* ---------------- Terminal typing ---------------- */
  const term = document.getElementById("term");
  const script = [
    ["cmd", "mofizul --services"],
    ["ok", "app-development"],
    ["ok", "website-development"],
    ["ok", "menu-page-design"],
    ["ok", "cyber-security-help"],
    ["cmd", "status"],
    ["out", "available — WhatsApp 01831305680"],
  ];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lineHTML = ([type, text]) =>
    type === "cmd" ? `<span class="p">$</span> ${text}` :
    type === "ok" ? `<span class="ok">✓</span> ${text}` : `  ${text}`;

  if (reduce) {
    term.innerHTML = script.map(lineHTML).join("\n") + "\n<span class=\"p\">$</span> <span class=\"c\"></span>";
  } else {
    const done = [];
    let li = 0;
    const cursor = '<span class="c"></span>';
    const render = (partial) => (term.innerHTML = [...done, partial].join("\n"));
    const typeLine = () => {
      if (li >= script.length) {
        render(`<span class="p">$</span> ${cursor}`);
        setTimeout(() => { done.length = 0; li = 0; typeLine(); }, 6000);
        return;
      }
      const [type, text] = script[li];
      if (type !== "cmd") {
        done.push(lineHTML(script[li])); li++;
        render(cursor);
        setTimeout(typeLine, 180);
        return;
      }
      let n = 0;
      const tick = () => {
        render(`<span class="p">$</span> ${text.slice(0, n)}${cursor}`);
        if (n++ < text.length) setTimeout(tick, 55 + Math.random() * 45);
        else { done.push(lineHTML(script[li])); li++; setTimeout(typeLine, 380); }
      };
      tick();
    };
    setTimeout(typeLine, 900);
  }

  /* ---------------- Contact form ---------------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const validators = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => v.replace(/[^\d]/g, "").length >= 10,
    email: (v) => v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v) => v.trim().length >= 3,
  };
  const check = (input) => {
    const fn = validators[input.name];
    if (!fn) return true;
    const ok = fn(input.value);
    input.closest(".field").classList.toggle("is-invalid", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    return ok;
  };
  Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => input.value && check(input));
    input.addEventListener("input", () => input.closest(".field").classList.contains("is-invalid") && check(input));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    status.className = "form__status";
    const results = Object.keys(validators).map((n) => check(form.elements[n]));
    if (results.includes(false)) {
      form.querySelector(".is-invalid input, .is-invalid textarea")?.focus();
      return;
    }

    const values = Object.fromEntries(new FormData(form).entries());
    const message = [
      "নতুন কাজের অনুরোধ — Mofizul Tech",
      `নাম: ${values.name.trim()}`,
      `ফোন: ${values.phone.trim()}`,
      `ইমেইল: ${values.email.trim() || "দেওয়া হয়নি"}`,
      `সার্ভিস: ${values.service}`,
      `বিস্তারিত: ${values.message.trim()}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/8801831305680?text=${encodeURIComponent(message)}`;
    const opened = window.open(whatsappUrl, "_blank");
    if (opened) opened.opener = null;
    status.textContent = opened ? t("f_ok") : t("f_fail");
    status.classList.add(opened ? "ok" : "err");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
