/* =========================================================
   Zayden Tech Solutions — site scripts
   ========================================================= */

/* ---------------------------------------------------------
   EDIT THESE: your real contact details.
   They are filled into every page automatically
   (header, footer, contact page and WhatsApp button).
   --------------------------------------------------------- */
const SITE_CONFIG = {
  email: "zaydentechnology@gmail.com",
  phone: "+91 8431945251",                // India
  phone2: "+971 55 66 55128",             // UAE
  whatsapp: "918431945251",               // WhatsApp number, digits only, with country code (check this is the right one)
  regions: "UAE • Saudi Arabia • India",
  hours: "Mon – Sat, 9:30 AM – 6:30 PM",  // TODO: confirm business hours
  social: {
    linkedin: "#",                        // TODO: full profile URLs
    instagram: "https://www.instagram.com/zayden_tech/",
    facebook: "#",
  },
  // Quote chatbot (contact page) sends enquiries by email through EmailJS (https://www.emailjs.com).
  // Setup steps are in README.md. Until the three keys are filled in, the chatbot falls back
  // to opening the visitor's email app with the enquiry pre-filled.
  // Chatbot enquiries are also saved as leads in Zayden CRM (https://zayden-crm.vercel.app).
  // The public key below can ONLY call the CRM's submit_website_lead function: it cannot read any data.
  crm: {
    url: "https://qvwbykjrsrvysnkssmvi.supabase.co",
    key: "sb_publishable_MpBB-m1UvNT6O-bkBB9ayQ_sacKm0wc",
  },
  emailjs: {
    publicKey: "iFmmnvfgG7xN9keY1",         // EmailJS → Account → Public Key
    serviceId: "service_hzp93dj",           // EmailJS → Email Services (Gmail service for the sender below)
    templateId: "template_b423uku",         // EmailJS → Email Templates
    senderEmail: "akkuakramb@gmail.com",    // Gmail account connected to the EmailJS service (emails are sent from it)
    toEmail: "zaydentechnology@gmail.com",  // enquiries inbox: gets a copy (CC) of every confirmation; client replies come here too
  },
};

document.addEventListener("DOMContentLoaded", () => {
  fillContactDetails();
  initNav();
  initReveal();
  initServiceNav();
  initQuoteBot();
  initScrollProgress();
  initSpotlight();
  initSplitText();
  initParallax();
  initMagnetic();
  initChatDemo();
  initCounters();
  initServiceDialog();
  initCursorGlow();
  initHeroParticles();
  initTilt();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

/* ---------- Contact details ---------- */
function fillContactDetails() {
  const c = SITE_CONFIG;
  const waLink = `https://wa.me/${c.whatsapp}?text=${encodeURIComponent("Hi Zayden, I'd like to discuss a project.")}`;

  const tel = (n) => `tel:${n.replace(/\s+/g, "")}`;
  const text = { email: c.email, phone: c.phone, phone2: c.phone2, regions: c.regions, hours: c.hours };
  const links = { email: `mailto:${c.email}`, phone: tel(c.phone), phone2: tel(c.phone2), whatsapp: waLink, ...c.social };

  document.querySelectorAll("[data-contact]").forEach((el) => {
    const value = text[el.dataset.contact];
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-href]").forEach((el) => {
    const href = links[el.dataset.href];
    if (href) el.href = href;
  });
}

/* ---------- Header / mobile nav ---------- */
function initNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");

  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav__links a").forEach((a) =>
      a.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  // Call-to-action bands open from a clipped frame instead of sliding up
  document.querySelectorAll(".cta.reveal").forEach((el) => el.classList.add("reveal--clip"));
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          el.classList.add("visible");
          io.unobserve(el);
          // Drop the stagger delay once revealed so hover effects respond instantly
          setTimeout(() => (el.style.transitionDelay = ""), 900);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
}

/* ---------- Scroll progress bar ---------- */
function initScrollProgress() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    ticking = false;
  };
  update();
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

/* ---------- Cursor spotlight on cards ---------- */
function initSpotlight() {
  if (!window.matchMedia("(hover: hover)").matches) return; // skip on touch devices
  document.querySelectorAll(".card, .product, .sub, .value, .step, .stat, .info-item").forEach((el) => {
    el.classList.add("spot");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Masked word-by-word heading reveal ---------- */
function initSplitText() {
  if (prefersReducedMotion()) return;
  const heads = document.querySelectorAll(".hero h1, .page-hero h1, .section h2, .svc-block h2, .cta h2");
  if (!heads.length) return;

  heads.forEach((el) => {
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    const frag = document.createDocumentFragment();
    let i = 0;
    const addWord = (content) => {
      const w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "w-in";
      inner.style.setProperty("--i", i++);
      inner.append(content);
      w.append(inner);
      frag.append(w);
    };
    el.childNodes.forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(" ");
          else addWord(part);
        });
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        addWord(n.cloneNode(true)); // e.g. <span class="accent">moves</span>
      }
    });
    el.replaceChildren(frag);
    el.classList.add("split-text");
  });

  // Page-top headings play on load; the rest play when scrolled into view
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.4 }
  );
  heads.forEach((el) => {
    if (el.closest(".hero, .page-hero")) setTimeout(() => el.classList.add("in"), 150);
    else io.observe(el);
  });
}

/* ---------- Scroll parallax (hero layers) ---------- */
function initParallax() {
  // Skip on phones/tablets: scroll-linked movement makes touch scrolling feel jittery
  if (prefersReducedMotion() || !canHover()) return;
  const layers = [
    [".hero__visual", -0.12],
    [".hv-card--a", -0.22],
    [".hv-card--b", 0.12],
  ];
  const els = [];
  layers.forEach(([sel, speed]) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.dataset.parallax = speed;
      els.push(el);
    });
  });
  if (!els.length) return;

  // Only the hero visual layers move; the headline, text and buttons stay fully visible.
  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.5) {
      els.forEach((el) => (el.style.translate = `0 ${(y * el.dataset.parallax).toFixed(1)}px`));
    }
    ticking = false;
  };
  update();
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".hero__actions .btn, .cta .btn, .nav__links .btn").forEach((btn) => {
    btn.classList.add("magnetic");
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.translate = `${(dx * 0.25).toFixed(1)}px ${(dy * 0.35).toFixed(1)}px`;
    });
    btn.addEventListener("pointerleave", () => (btn.style.translate = ""));
  });
}

/* ---------- Hero chat demo: messages appear one by one, then loop ---------- */
function initChatDemo() {
  const chat = document.querySelector(".chat");
  if (!chat || prefersReducedMotion()) return; // without JS / with reduced motion, all messages stay visible
  const msgs = [...chat.querySelectorAll(".chat__msg")];
  const typing = chat.querySelector(".chat__typing");
  chat.classList.add("js");

  const run = () => {
    msgs.forEach((m) => m.classList.remove("show"));
    let t = 700;
    msgs.forEach((m) => {
      if (m.classList.contains("chat__msg--bot") && typing) {
        setTimeout(() => typing.classList.add("show"), t);
        t += 1400;
        setTimeout(() => { typing.classList.remove("show"); m.classList.add("show"); }, t);
      } else {
        setTimeout(() => m.classList.add("show"), t);
      }
      t += 1200;
    });
    setTimeout(run, t + 3500);
  };
  run();
}

/* ---------- Home: service blocks open a slide-in detail panel ---------- */
function initServiceDialog() {
  const dialog = document.getElementById("svc-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return; // old browsers just follow the link
  const f = (name) => dialog.querySelector(`[data-f="${name}"]`);
  let lastTrigger = null;

  const open = (key, trigger) => {
    const tpl = document.getElementById(`svc-tpl-${key}`);
    if (!tpl) return false;
    const d = tpl.dataset;
    f("num").textContent = d.num;
    f("label").textContent = d.label;
    f("name").textContent = d.name;
    f("desc").textContent = d.desc;
    f("more").href = d.more;
    f("enquire").href = `contact.html?service=${encodeURIComponent(d.enquire)}`;
    f("art").setAttribute("href", `#art-${d.art || key}`);
    const body = f("body");
    body.replaceChildren(tpl.content.cloneNode(true));
    body.querySelectorAll(".sub").forEach((el, i) => el.style.setProperty("--i", i));
    dialog.scrollTop = 0;
    lastTrigger = trigger;
    dialog.classList.remove("playing");
    void dialog.offsetWidth; // restart the entrance animations
    dialog.classList.add("playing");
    dialog.showModal();
    history.replaceState(null, "", `#service-${key}`);
    return true;
  };

  const close = () => {
    if (!dialog.open || dialog.classList.contains("closing")) return;
    const finish = () => {
      dialog.classList.remove("closing");
      dialog.close();
      history.replaceState(null, "", location.pathname + location.search);
      lastTrigger?.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) return finish();
    dialog.classList.add("closing");
    setTimeout(finish, 340);
  };

  document.querySelectorAll("[data-service]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let "open in new tab" work
      if (!document.getElementById(`svc-tpl-${card.dataset.service}`)) return;
      e.preventDefault();
      if (prefersReducedMotion()) { open(card.dataset.service, card); return; }
      // press + ripple from the click point, then open the panel
      const r = card.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${(e.clientX || r.left + r.width / 2) - r.left}px`;
      ripple.style.top = `${(e.clientY || r.top + r.height / 2) - r.top}px`;
      card.appendChild(ripple);
      card.classList.add("pressed");
      setTimeout(() => card.classList.remove("pressed"), 160);
      setTimeout(() => ripple.remove(), 700);
      setTimeout(() => open(card.dataset.service, card), 180);
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", close);
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); }); // Esc key
  dialog.addEventListener("click", (e) => { // click on the dimmed backdrop (outside the panel)
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });

  // Support direct links like index.html#service-ai
  const m = location.hash.match(/^#service-([\w-]+)$/);
  if (m) open(m[1], null);
}

const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Soft glow that trails the cursor ---------- */
function initCursorGlow() {
  if (prefersReducedMotion() || !canHover()) return;
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  glow.setAttribute("aria-hidden", "true");
  document.body.appendChild(glow);
  let x = innerWidth / 2, y = innerHeight / 2, gx = x, gy = y, running = false;
  const loop = () => {
    gx += (x - gx) * 0.12;
    gy += (y - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    if (Math.abs(x - gx) + Math.abs(y - gy) > 0.5) requestAnimationFrame(loop);
    else running = false;
  };
  window.addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    glow.classList.add("on");
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  document.addEventListener("pointerleave", () => glow.classList.remove("on"));
}

/* ---------- Hero: connected-dots "neural network" canvas ---------- */
function initHeroParticles() {
  const hero = document.querySelector(".hero");
  if (!hero || prefersReducedMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero__canvas";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w, h, pts = [], visible = true, mouse = { x: -999, y: -999 };

  const resize = () => {
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      red: Math.random() < 0.35,
    }));
  };
  const LINK = 130;
  const draw = () => {
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      // gentle push away from the cursor
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) { p.x += dx * 0.02; p.y += dy * 0.02; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(120, 200, 255, ${(1 - d / LINK) * 0.22})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = a.red ? "rgba(239, 59, 69, .9)" : "rgba(53, 208, 255, .85)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.red ? 2.2 : 1.8, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  };

  resize();
  // Only rebuild when the width changes (phones fire "resize" every time the address bar shows/hides)
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (hero.clientWidth !== w) resize(); }, 200); });
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  // Pause drawing when the hero is scrolled out of view
  new IntersectionObserver(([e]) => {
    const was = visible; visible = e.isIntersecting;
    if (visible && !was) requestAnimationFrame(draw);
  }).observe(hero);
  requestAnimationFrame(draw);
}

/* ---------- 3D tilt on service and product cards ---------- */
function initTilt() {
  if (prefersReducedMotion() || !canHover()) return;

  // Home hero: the 3D glass dashboard leans toward the cursor
  const hero = document.querySelector(".home .hero");
  const dash = document.querySelector(".home .hv-dash");
  if (hero && dash) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      dash.style.setProperty("--ry", `${(px * 14).toFixed(2)}deg`);
      dash.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    });
    hero.addEventListener("pointerleave", () => {
      dash.style.removeProperty("--ry");
      dash.style.removeProperty("--rx");
    });
  }

  document.querySelectorAll(".card, .product").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("tilting");
      el.style.transform = `translateY(-6px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`;
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("tilting");
      el.style.transform = "";
    });
  });
}

/* ---------- Count-up numbers ---------- */
function initCounters() {
  const nums = document.querySelectorAll("[data-count]");
  if (!nums.length || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target;
      const end = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  nums.forEach((el) => io.observe(el));
}

/* ---------- Services page: highlight active category pill ---------- */
function initServiceNav() {
  const links = document.querySelectorAll(".svc-nav a");
  if (!links.length) return;
  const sections = [...links].map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => {
          const active = l.getAttribute("href") === `#${e.target.id}`;
          l.classList.toggle("active", active);
          if (active) l.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------- Quote chatbot (contact page inline + home page widget), sends by email via EmailJS ---------- */
// Main services → their sub-services (same names as the services page)
const QUOTE_CATALOG = {
  "Software & Technology": ["Custom Software", "ERP Solutions", "Web Development", "Mobile Apps", "HR & Payroll", "API & Integration", "Cloud & Hosting", "UI/UX Design"],
  "Data & Analytics": ["Business Intelligence", "Data Analysis", "Database Services"],
  "AI Solutions": ["Zayden AI Receptionist", "Zayden AI Sales Agent", "Website AI Chatbots", "WhatsApp & Messenger Bots", "Automated AI Calls", "AI Agents", "Lead Qualification", "CRM & System Integration", "Machine Learning", "AI Automation", "Computer Vision"],
  "IT Support & Maintenance": ["Technical Support", "Website Maintenance"],
  "Digital Marketing": ["SEO", "SEM & PPC", "Content Marketing", "Email Marketing"],
  "Social Media Management": ["Account Management", "Content Creation", "Growth Strategy", "Analytics & Reporting"],
  "Digital Advertising": ["Social Media Ads", "Google Ads", "Remarketing", "Campaign Management"],
  "Branding & Creative": ["Brand Identity", "Graphic Design", "Video Editing"],
  "Consulting": ["IT Consulting", "Business Consulting", "Marketing Consulting"],
  "Business Platforms": ["Zayden CRM", "Zayden ERP", "Zayden HRMS", "Zayden Books"],
  "Zayden Suites": ["Zayden Clinic Suite", "Zayden Polyclinic & Hospital Suite", "Zayden Physiotherapy Centre Suite", "Zayden Gym Suite", "Zayden Accounting & Audit Suite", "Zayden Typing Centre & PRO Suite", "Zayden Architecture & Interior Suite", "Zayden Manpower Suite", "Zayden Mobile Suite", "Zayden Laundry Suite", "Zayden Restaurant Suite", "Zayden Salon & Spa Suite", "Zayden Garage Suite", "Zayden Car Wash & Detailing Suite", "Zayden Cleaning & Pest Control Suite", "Zayden Rental Suite", "Zayden School Suite", "Zayden Coaching Suite", "Zayden Madrasa Result Suite", "Meelad Pro", "Zayden Masjid & Mahallu Suite", "Zayden Charity & NGO Suite", "Zayden Hotel & Holiday Home Suite", "Zayden Event & Wedding Suite", "Zayden Trading Suite", "Zayden Logistics Suite", "Zayden Shipping & Customs Clearance Suite", "Zayden Manufacturing Suite", "Zayden Property Suite", "Zayden Construction Suite", "Zayden Facility Management Suite"],
};
const QUOTE_NOT_SURE = "Not sure yet, please advise";
// Links like contact.html?service=ChatSpark still pre-select the right options
const QUOTE_ALIASES = {
  "chatspark": ["AI Solutions", "Website AI Chatbots"], "wavebot": ["AI Solutions", "WhatsApp & Messenger Bots"],
  "voicepulse": ["AI Solutions", "Automated AI Calls"], "zayden agents": ["AI Solutions", "AI Agents"],
  "leadlens": ["AI Solutions", "Lead Qualification"], "linkflow": ["AI Solutions", "CRM & System Integration"],
  "custom ai & machine learning": ["AI Solutions"],
  "crm": ["Business Platforms", "Zayden CRM"], "erp": ["Business Platforms", "Zayden ERP"],
  "custom ai & ml": ["AI Solutions", "Machine Learning"], "ai receptionist": ["AI Solutions", "Zayden AI Receptionist"], "ai sales agent": ["AI Solutions", "Zayden AI Sales Agent"],
};
const EMAILJS_SDK = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js";

function resolveQuotePreset(raw) {
  if (!raw) return null;
  const k = raw.trim().toLowerCase();
  if (QUOTE_ALIASES[k]) return { main: QUOTE_ALIASES[k][0], sub: QUOTE_ALIASES[k][1] };
  const main = Object.keys(QUOTE_CATALOG).find((m) => m.toLowerCase() === k);
  if (main) return { main };
  for (const [m, subs] of Object.entries(QUOTE_CATALOG)) {
    const sub = subs.find((x) => x.toLowerCase() === k);
    if (sub) return { main: m, sub };
  }
  return null;
}

function loadEmailJS() {
  if (window.emailjs) return Promise.resolve(window.emailjs);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = EMAILJS_SDK;
    s.onload = () => (window.emailjs ? resolve(window.emailjs) : reject(new Error("EmailJS failed to load")));
    s.onerror = () => reject(new Error("EmailJS failed to load"));
    document.head.appendChild(s);
  });
}

/* ---------- Chatbot answer checks ---------- */
// Common misspellings of email domains → the intended domain
const EMAIL_TYPOS = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gmali.com": "gmail.com",
  "gnail.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com", "gmail.comm": "gmail.com", "gmaill.com": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.con": "yahoo.com",
  "outlok.com": "outlook.com", "outllok.com": "outlook.com", "outlook.co": "outlook.com", "outlook.con": "outlook.com",
  "icloud.co": "icloud.com", "icloud.con": "icloud.com",
};

function checkEmail(raw) {
  const v = raw.trim().toLowerCase();
  const bad = (msg) => ({ ok: false, msg });
  if (/\s/.test(v)) return bad("Email addresses can't contain spaces. Could you check it?");
  const at = v.split("@");
  if (at.length !== 2 || !at[0] || !at[1]) return bad("Please enter a full email address, like name@company.com.");
  const [local, domain] = at;
  if (!/^[a-z0-9._%+-]+$/.test(local) || local.startsWith(".") || local.endsWith(".") || local.includes(".."))
    return bad("The part before the @ doesn't look right. Could you check it?");
  if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(domain) || domain.includes("..") || /(^-|-\.|\.-)/.test(domain))
    return bad("The part after the @ doesn't look right. It should look like company.com or gmail.com.");
  if (EMAIL_TYPOS[domain]) {
    const fixed = `${local}@${EMAIL_TYPOS[domain]}`;
    return { ok: false, msg: `Did you mean ${fixed}? I've corrected it for you. Just press send.`, suggest: fixed };
  }
  return { ok: true, value: v };
}

// Phone numbers: any country, with or without a country code.
// Only checks that it looks like a real number: digits (plus spaces, -, (), and an optional leading +), 7–15 digits.
function checkPhone(raw) {
  const bad = (msg) => ({ ok: false, msg });
  const typed = raw.trim();
  if (/[^\d\s()+.-]/.test(typed)) return bad("A phone number can only contain digits (and +, spaces or dashes). Could you check it?");
  let v = typed.replace(/[\s().-]/g, "");
  if (v.startsWith("00")) v = "+" + v.slice(2);
  if (v.lastIndexOf("+") > 0) return bad("The + can only be at the start of the number.");
  const digits = v.replace("+", "").length;
  if (digits < 7) return bad("That number looks too short. Please enter your full phone number.");
  if (digits > 15) return bad("That number looks too long. Please check it.");
  return { ok: true, value: typed.replace(/\s+/g, " ") };
}

/* Builds a chatbot inside `root` (which already contains the .bot__log/.bot__quick/.bot__input markup). */
function createQuoteBot(root, presetRaw) {
  const log = root.querySelector(".bot__log");
  const quick = root.querySelector(".bot__quick");
  const form = root.querySelector(".bot__input");
  const input = form.querySelector("input");
  const sendBtn = form.querySelector("button");
  const progress = root.querySelector(".bot__progress span");
  const stepLabel = root.querySelector(".bot__step");
  const reduced = prefersReducedMotion();

  let preset = resolveQuotePreset(presetRaw);
  let data = {}, stepIndex = 0, busy = false, sent = false, started = false, applied = new Set();
  let delivered = { email: false, crm: false }; // which channels already received this enquiry
  const firstName = () => (data.name || "").trim().split(/\s+/)[0];

  const steps = [
    { key: "name", type: "text", placeholder: "Type your name…",
      ask: () => ["Hi there! 👋 I'm Zayden's assistant.", "I'll help you get a free quote. It only takes a minute. What's your name?"],
      validate: (v) => v.length >= 2 || "Could you type your full name, please?" },
    { key: "email", type: "email", inputmode: "email", autocomplete: "email", placeholder: "name@company.com",
      ask: () => `Great to meet you, ${firstName()}! What's your email address?`,
      check: checkEmail },
    { key: "phone", type: "tel", inputmode: "tel", autocomplete: "tel", placeholder: "+971 55 123 4567",
      codes: [["🇦🇪 +971", "+971 "], ["🇸🇦 +966", "+966 "], ["🇮🇳 +91", "+91 "]],
      ask: () => "Thanks! What's your phone or WhatsApp number? Adding your country code (e.g. +971, +91, +44) helps us reach you.",
      check: checkPhone },
    { key: "company", type: "text", placeholder: "Company name", optional: true,
      ask: () => "Which company are you with? You can skip this." },
    { key: "services",
      multi: () => [{ options: Object.keys(QUOTE_CATALOG) }],
      presetPick: (p) => p && p.main,
      ask: () => "What can we help you with? Choose one or more, then tap Continue." },
    { key: "subservices",
      multi: (d) => d.services.map((m) => ({ group: m, options: QUOTE_CATALOG[m] })).concat([{ group: "", options: [QUOTE_NOT_SURE] }]),
      presetPick: (p) => p && p.sub,
      ask: (d) => d.services.length > 1 ? "Nice! Which of these do you need? Pick any that apply." : (["Business Platforms", "Zayden Suites"].includes(d.services[0]) ? "Great choice! Which of our products are you interested in?" : `Nice! Which ${d.services[0]} services do you need?`) },
    { key: "message", type: "text", placeholder: "e.g. A website chatbot that books appointments",
      ask: () => "Almost done! Briefly describe your project. What would you like to build or improve?" },
  ];

  const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  const scrollDown = () => { log.scrollTop = log.scrollHeight; };
  const addMsg = (content, who = "bot", extra = "") => {
    const el = document.createElement("div");
    el.className = `bot__msg bot__msg--${who}${extra ? " " + extra : ""}`;
    if (content instanceof Node) el.append(content); else el.textContent = content;
    log.append(el);
    scrollDown();
    return el;
  };
  const showTyping = () => {
    const t = document.createElement("div");
    t.className = "bot__typing";
    t.innerHTML = "<span></span><span></span><span></span>";
    log.append(t);
    scrollDown();
    return t;
  };
  const botSay = async (text, extra) => {
    for (const line of [].concat(text)) {
      const t = showTyping();
      await sleep(Math.min(900, 300 + String(line).length * 6));
      t.remove();
      addMsg(line, "bot", extra);
    }
  };
  const setProgress = () => {
    const total = steps.length;
    const shown = Math.min(stepIndex + 1, total);
    if (progress) progress.style.width = `${sent ? 100 : (stepIndex / total) * 100}%`;
    if (stepLabel) stepLabel.textContent = sent ? "Request sent ✓" : `Step ${shown} of ${total}`;
  };
  const setInput = (enabled, placeholder, type = "text") => {
    input.disabled = !enabled;
    sendBtn.disabled = !enabled;
    input.type = type;
    input.placeholder = placeholder;
    if (enabled && root.offsetParent !== null && !matchMedia("(hover: none)").matches) input.focus({ preventScroll: true });
  };
  const shake = () => {
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
  };
  const clearQuick = () => quick.replaceChildren();
  const chip = (label, onClick, cls = "") => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `bot__chip ${cls}`.trim();
    b.textContent = label;
    b.addEventListener("click", onClick);
    quick.append(b);
    return b;
  };
  const linkChip = (label, href, cls = "") => {
    const a = document.createElement("a");
    a.className = `bot__chip ${cls}`.trim();
    a.textContent = label;
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    quick.append(a);
    return a;
  };
  const backChip = () => { if (stepIndex > 0) chip("← Back", goBack, "bot__chip--ghost"); };

  // "AI Solutions (Website AI Chatbots, Lead Qualification); Digital Marketing (SEO)"
  const serviceDetail = () => {
    const subs = data.subservices || [];
    const parts = (data.services || []).map((m) => {
      const mine = subs.filter((x) => QUOTE_CATALOG[m].includes(x));
      return mine.length ? `${m} (${mine.join(", ")})` : m;
    });
    return parts.join("; ") + (subs.includes(QUOTE_NOT_SURE) ? " (needs advice on exact services)" : "");
  };

  async function ask() {
    setProgress();
    const s = steps[stepIndex];
    if (!s) return send();
    await botSay(s.ask(data));
    clearQuick();

    if (s.multi) {
      const picked = new Set();
      const pre = s.presetPick && s.presetPick(preset);
      if (pre && !applied.has(s.key)) { picked.add(pre); applied.add(s.key); }
      let done;
      s.multi(data).forEach((g) => {
        if (g.group) {
          const h = document.createElement("div");
          h.className = "bot__group";
          h.textContent = g.group;
          quick.append(h);
        }
        g.options.forEach((o) => {
          const b = chip(o, () => {
            picked.has(o) ? picked.delete(o) : picked.add(o);
            b.classList.toggle("on", picked.has(o));
            b.setAttribute("aria-pressed", picked.has(o));
            done.disabled = !picked.size;
            done.textContent = picked.size ? `Continue (${picked.size}) →` : "Continue →";
          });
          b.classList.toggle("on", picked.has(o));
          b.setAttribute("aria-pressed", picked.has(o));
        });
      });
      const bar = document.createElement("div");
      bar.className = "bot__actions";
      quick.append(bar);
      if (stepIndex > 0) { const back = chip("← Back", goBack, "bot__chip--ghost"); bar.append(back); }
      done = chip(picked.size ? `Continue (${picked.size}) →` : "Continue →", () => picked.size && answer([...picked]), "bot__chip--primary");
      bar.append(done);
      done.disabled = !picked.size;
      quick.scrollTop = 0;
      setInput(false, "Tap the options above");
    } else {
      if (s.codes) s.codes.forEach(([label, code]) => chip(label, () => {
        if (!input.value.trim().startsWith("+")) input.value = code;
        input.focus();
      }, "bot__chip--code"));
      if (s.optional) chip("Skip →", () => answer(""));
      backChip();
      input.inputMode = s.inputmode || "text";              // phones show the right keyboard
      input.autocomplete = s.autocomplete || (s.key === "name" ? "name" : "off");
      setInput(true, s.placeholder || "Type your answer…", s.type || "text");
    }
  }

  async function answer(value) {
    if (busy) return;
    const s = steps[stepIndex];
    const isList = Array.isArray(value);
    let text = isList ? value : String(value).trim();

    if (!isList && text && (s.check || s.validate)) {
      const verdict = s.check ? s.check(text)
        : ((v) => (v === true ? { ok: true } : { ok: false, msg: v }))(s.validate(text));
      if (!verdict.ok) {
        busy = true;
        shake();
        await botSay(verdict.msg);
        busy = false;
        if (verdict.suggest) {            // e.g. "gmial.com" → offer "gmail.com", ready to send
          input.value = verdict.suggest;
          input.focus();
        } else {
          input.select();
        }
        return;
      }
      if (verdict.value) text = verdict.value;   // cleaned-up version, e.g. "+971 551234567"
    }
    const shown = isList ? value.join(", ") : text || "Skipped";
    busy = true;
    clearQuick();
    addMsg(shown, "user");
    input.value = "";
    data[s.key] = text;
    stepIndex++;
    setInput(false, "…");
    await ask();
    busy = false;
  }

  async function goBack() {
    if (busy || stepIndex === 0) return;
    busy = true;
    clearQuick();
    stepIndex--;
    const key = steps[stepIndex].key;
    delete data[key];
    if (key === "services") delete data.subservices;
    addMsg("← Back", "user", "bot__msg--muted");
    await botSay("No problem, let's change that.");
    await ask();
    busy = false;
  }

  const mailtoLink = () => {
    const body = [
      `Name: ${data.name}`, `Email: ${data.email}`, `Phone: ${data.phone}`,
      `Company: ${data.company || "-"}`, `Services: ${serviceDetail()}`, "", data.message,
    ].join("\n");
    return `mailto:${SITE_CONFIG.emailjs.toEmail}?subject=${encodeURIComponent(`New enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
  };
  const whatsappLink = () => `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(`Hi Zayden, I'm ${data.name}. I'd like a quote for: ${serviceDetail()}.`)}`;
  const telLink = () => `tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`;

  // Sends automatically as soon as the project details are in
  async function send() {
    if (sent) return;
    busy = true;
    clearQuick();
    setInput(false, "Sending…");
    await botSay(`Perfect, thanks ${firstName()}! Sending your request to our team now…`);
    const typing = showTyping();
    const cfg = SITE_CONFIG.emailjs;
    // The email goes TO the client (a confirmation with a summary of their request),
    // with a copy (CC) to Zayden. Client replies go to Zayden's inbox.
    const params = {
      to_email: data.email,
      cc_email: cfg.toEmail,
      reply_to: cfg.toEmail,
      from_email: cfg.senderEmail,
      subject: `We've received your request, ${firstName()} | Zayden Tech Solutions`,
      first_name: firstName(),
      zayden_email: SITE_CONFIG.email,
      zayden_phone: SITE_CONFIG.phone,
      zayden_phone2: SITE_CONFIG.phone2,
      whatsapp_link: `https://wa.me/${SITE_CONFIG.whatsapp}`,
      website: location.origin,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || "-",
      services: serviceDetail(),
      main_services: (data.services || []).join(", "),
      sub_services: (data.subservices || []).join(", "),
      budget: "-",
      message: data.message,
      page: location.href,
      submitted_at: new Date().toLocaleString(),
    };
    // Deliver to the CRM and by email at the same time; success if either works.
    // Each part is remembered, so "Try again" only retries what failed (no duplicate leads).
    const tasks = [];
    if (!delivered.email) tasks.push(sendEmail(cfg, params).then(() => { delivered.email = true; }));
    if (!delivered.crm) tasks.push(sendToCrm().then(() => { delivered.crm = true; }));
    const results = await Promise.allSettled(tasks);
    results.filter((r) => r.status === "rejected").forEach((r) => console.warn("[Zayden chatbot] Delivery problem:", r.reason));
    try {
      if (!delivered.email && !delivered.crm) throw new Error("Neither the CRM nor email could be reached");
      typing.remove();
      sent = true;
      setProgress();
      await botSay([
        `✅ Done! Your request has been sent.`,
        `We've emailed a confirmation to ${data.email}. Our team will contact you on ${data.phone} within one business day. Need us sooner? Message us on WhatsApp.`,
      ], "bot__msg--success");
      clearQuick();
      linkChip("💬 WhatsApp us", whatsappLink(), "bot__chip--primary");
      linkChip("📞 Call us", telLink());
      chip("Start a new request", () => restart());
      setInput(false, "Request sent ✓");
    } catch (err) {
      console.warn("[Zayden chatbot] Enquiry not delivered:", err);
      typing.remove();
      await botSay("Sorry, I couldn't send that automatically. You can send it from your email app or message us on WhatsApp. Your details are already filled in.", "bot__msg--warn");
      clearQuick();
      linkChip("✉️ Send by email", mailtoLink(), "bot__chip--primary");
      linkChip("💬 WhatsApp us", whatsappLink());
      chip("Try again", () => { busy = false; send(); });
      setInput(false, "Choose an option above");
    }
    busy = false;
  }

  async function sendEmail(cfg, params) {
    if (!(cfg.publicKey && cfg.serviceId && cfg.templateId)) {
      throw new Error("EmailJS is not configured yet. Fill in SITE_CONFIG.emailjs in js/main.js (see README).");
    }
    const emailjs = await loadEmailJS();
    await emailjs.send(cfg.serviceId, cfg.templateId, params, { publicKey: cfg.publicKey });
  }

  // Creates the lead in Zayden CRM through the database's submit_website_lead function
  async function sendToCrm() {
    const c = SITE_CONFIG.crm;
    if (!(c && c.url && c.key)) throw new Error("CRM link is not configured (SITE_CONFIG.crm)");
    const res = await fetch(`${c.url}/rest/v1/rpc/submit_website_lead`, {
      method: "POST",
      headers: { apikey: c.key, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_name: data.name,
        p_email: data.email || null,
        p_phone: data.phone || null,
        p_company: data.company || null,
        p_services: data.services || [],
        p_sub_services: data.subservices || [],
        p_message: data.message || null,
        p_page: location.href,
      }),
    });
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try { msg = (await res.json()).message || msg; } catch { /* not JSON */ }
      throw new Error(`CRM: ${msg}`);
    }
  }

  function restart(newPreset) {
    if (busy) return;
    if (newPreset !== undefined) preset = resolveQuotePreset(newPreset);
    data = {}; stepIndex = 0; sent = false; applied = new Set(); started = true; delivered = { email: false, crm: false };
    log.replaceChildren();
    clearQuick();
    ask();
  }
  function start() { if (!started) { started = true; ask(); } }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.disabled) return;
    const s = steps[stepIndex];
    if (!input.value.trim() && !(s && s.optional)) { shake(); return; }
    answer(input.value);
  });
  root.querySelector(".bot__restart")?.addEventListener("click", () => restart());

  return { start, restart, get started() { return started; }, get inProgress() { return started && !sent && stepIndex > 0; } };
}

const BOT_INNER = `
  <div class="bot__head">
    <span class="bot__avatar" aria-hidden="true">Z</span>
    <div><strong>Zayden Assistant</strong><small><i></i> <span class="bot__step">Online · replies instantly</span></small></div>
    <button class="bot__restart" type="button" aria-label="Start over" title="Start over">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
    </button>
    <button class="bot__close" type="button" aria-label="Minimise chat" title="Minimise">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <div class="bot__progress" aria-hidden="true"><span></span></div>
  <div class="bot__log" role="log" aria-live="polite" aria-label="Chat with Zayden Assistant"></div>
  <div class="bot__quick"></div>
  <form class="bot__input" autocomplete="on">
    <input type="text" aria-label="Your answer" placeholder="Type your answer…" disabled>
    <button type="submit" aria-label="Send" disabled>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>
    </button>
  </form>
  <div class="bot__hint">Press Enter to send · Your details are only used to reply to you</div>`;

function initQuoteBot() {
  // Contact page: inline chat, starts when scrolled into view
  const inline = document.getElementById("quote-bot");
  if (inline) {
    const bot = createQuoteBot(inline, new URLSearchParams(location.search).get("service"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { io.disconnect(); setTimeout(bot.start, 300); }
      }, { threshold: 0.3 });
      io.observe(inline);
    } else bot.start();
    return;
  }
  if (document.body.classList.contains("home") || document.body.dataset.chat === "widget") initQuoteWidget();
}

/* Home page: floating chat that offers itself once the visitor scrolls past the hero */
function initQuoteWidget() {
  const wrap = document.createElement("div");
  wrap.className = "botw";
  wrap.innerHTML = `
    <div class="botw__teaser" role="status">
      <button class="botw__teaser-x" type="button" aria-label="Dismiss">×</button>
      <strong>Need a quote?</strong> I can help you in about a minute.
    </div>
    <div class="botw__panel bot bot--widget" role="dialog" aria-label="Chat with Zayden Assistant" aria-hidden="true">${BOT_INNER}</div>
    <button class="botw__launcher" type="button" aria-label="Chat with us for a free quote" aria-expanded="false">
      <svg class="botw__ic-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>
      <svg class="botw__ic-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
      <span class="botw__dot" aria-hidden="true"></span>
    </button>`;
  document.body.appendChild(wrap);
  document.body.classList.add("has-botw");

  const panel = wrap.querySelector(".botw__panel");
  const launcher = wrap.querySelector(".botw__launcher");
  const teaser = wrap.querySelector(".botw__teaser");
  const bot = createQuoteBot(panel, null);
  const KEY = "zaydenBotPrompted";
  const store = {
    get() { try { return sessionStorage.getItem(KEY); } catch { return null; } },
    set() { try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode: ignore */ } },
  };

  const open = (presetRaw) => {
    wrap.classList.add("open");
    wrap.classList.remove("unread");
    teaser.classList.remove("show");
    launcher.setAttribute("aria-expanded", "true");
    panel.setAttribute("aria-hidden", "false");
    store.set();
    if (presetRaw !== undefined) bot.restart(presetRaw);
    else bot.start();
  };
  window.ZaydenChat = { open }; // product panels open the chat with that product picked
  const close = () => {
    wrap.classList.remove("open");
    launcher.setAttribute("aria-expanded", "false");
    panel.setAttribute("aria-hidden", "true");
    launcher.focus({ preventScroll: true });
  };
  launcher.addEventListener("click", () => (wrap.classList.contains("open") ? close() : open()));
  panel.querySelector(".bot__close").addEventListener("click", close);
  teaser.addEventListener("click", (e) => { if (!e.target.closest(".botw__teaser-x")) open(); });
  wrap.querySelector(".botw__teaser-x").addEventListener("click", () => { teaser.classList.remove("show"); store.set(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("open") && !document.querySelector("dialog[open]")) close(); });

  // Open the chat when the visitor scrolls past the hero (every page load, phones and desktop).
  // If they close it themselves, it stays closed for the rest of this page view.
  let closedByUser = false;
  panel.querySelector(".bot__close").addEventListener("click", () => { closedByUser = true; });
  launcher.addEventListener("click", () => { if (!wrap.classList.contains("open")) closedByUser = true; });
  const onScroll = () => {
    if (window.scrollY < window.innerHeight * 0.5) return;
    window.removeEventListener("scroll", onScroll);
    if (closedByUser || wrap.classList.contains("open")) return;
    if (document.querySelector("dialog[open]")) {        // a service panel is open: wait until it closes
      const dlg = document.querySelector("dialog[open]");
      dlg.addEventListener("close", () => { if (!closedByUser && !wrap.classList.contains("open")) open(); }, { once: true });
      return;
    }
    open();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // page reloaded mid-way down: open straight away

  // Buttons marked data-open-chat (e.g. "Start a Project") open the chat instead of leaving the page
  document.querySelectorAll("[data-open-chat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // still allow "open in new tab"
      e.preventDefault();
      open(el.dataset.chatService); // e.g. "Get Zayden CRM" starts with that product picked
    });
  });

  // Arriving from an "Enquire" link (index.html?service=…) opens the chat with that service pre-selected
  const urlPreset = new URLSearchParams(location.search).get("service");
  if (urlPreset) setTimeout(() => open(urlPreset), 700);

  // "Enquire now" inside a service panel opens this chat with that service pre-selected
  document.querySelectorAll('#svc-dialog [data-f="enquire"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const preset = new URL(a.href, location.href).searchParams.get("service");
      document.querySelector("#svc-dialog [data-close]")?.click();
      setTimeout(() => open(preset || null), 400);
    });
  });
}
