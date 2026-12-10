/* =========================================================
   Zayden products: detail panel (content from the product posters),
   industry filters and search. Data: js/products-data.js
   ========================================================= */
(() => {
  "use strict";
  const DATA = window.ZAYDEN_PRODUCTS || [];
  const byId = Object.fromEntries(DATA.map((p) => [p.id, p]));
  const dlg = document.getElementById("product-dialog");
  const onProductsPage = document.body.classList.contains("products-page");
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waNumber = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG.whatsapp : "918431945251";
  const ICON = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 13.9c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };

  function render(p) {
    const po = p.poster || {};
    const head = po.headline && po.headline.length === 2 ? po.headline : p.headline ? [p.headline, ""] : [p.summary, ""];
    const benefit = po.benefit || p.summary;
    const live = po.whatsapp || po.insight
      ? `<div class="pd__live">
          <span class="pd__sample">Sample</span>
          ${po.whatsapp ? `<div class="pd__wa"><span class="pd__wa-ic">${ICON.wa}</span><div><b>WhatsApp</b><p>${esc(po.whatsapp)}</p></div></div>` : ""}
          ${po.insight ? `<div class="pd__insight"><b>${ICON.spark} AI insight</b><p>${esc(po.insight)}</p></div>` : ""}
        </div>` : "";
    let feats = "";
    if (po.features && po.features.length) {
      feats = `<h3 class="pd__h">What you get</h3><div class="pd__feats">${po.features.map(([t, d], i) =>
        `<div class="pd__feat" style="--i:${i}"><span class="pd__fic">${ICON.check}</span><div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join("")}</div>`;
    } else if (po.list && po.list.length) {
      feats = `<h3 class="pd__h">Everything in one suite</h3><ul class="pd__list">${po.list.map((t) => `<li>${ICON.check}${esc(t)}</li>`).join("")}</ul>`;
    } else if (p.features && p.features.length) {
      feats = `<h3 class="pd__h">Key features</h3><ul class="pd__list">${p.features.map((t) => `<li>${ICON.check}${esc(t)}</li>`).join("")}</ul>`;
    } else if (p.tags) {
      feats = `<h3 class="pd__h">What it does</h3><ul class="pd__list">${p.tags.map((t) => `<li>${ICON.check}${esc(t)}</li>`).join("")}</ul>`;
    }
    const extra = [];
    if (p.ai) extra.push(`<div class="pd__ai ${p.ai.startsWith("WhatsApp") ? "pd__ai--wa" : ""}">${p.ai.startsWith("WhatsApp") ? ICON.wa : ICON.spark}<span><b>${p.ai.startsWith("WhatsApp") ? "Built in" : "AI-powered"}</b>${esc(p.ai)}</span></div>`);
    if (p.bestFor) extra.push(`<p class="pd__best"><b>Best for:</b> ${esc(p.bestFor)}</p>`);
    if (p.cat === "suite" && p.features && po.features && po.features.length) {
      extra.push(`<p class="pd__also"><b>Also included:</b> ${p.features.map(esc).join(" · ")}</p>`);
    }
    const ask = po.question || "Tell us what you need";
    const waText = encodeURIComponent(`Hi Zayden, I'm interested in ${p.name}.`);
    return `
      <div class="pd__head" style="--pc:${p.color}">
        <span class="pd__icon">${p.svg}</span>
        <div>
          <span class="pd__label">${esc(p.group)}${p.india ? ' <em class="pc__in">India</em>' : ""}</span>
          <h2 id="pd-title">${esc(p.name)}</h2>
          <p class="pd__headline">${esc(head[0])}${head[1] ? ` <em>${esc(head[1])}</em>` : ""}</p>
          <p class="pd__benefit">${esc(benefit)}</p>
        </div>
      </div>
      <div class="pd__body">
        ${live}
        ${feats}
        ${extra.join("")}
      </div>
      <div class="svc-dialog__foot pd__foot">
        <p class="pd__ask">${esc(ask)}</p>
        <button type="button" class="btn btn--primary" data-pd-enquire="${esc(p.name)}">Talk to our team ${ICON.arrow}</button>
        <a class="btn btn--outline" href="https://wa.me/${waNumber}?text=${waText}" target="_blank" rel="noopener">WhatsApp us</a>
      </div>`;
  }

  if (dlg) {
    const body = dlg.querySelector("[data-pd-body]");
    let closing = false;
    const open = (id, remember = true) => {
      const p = byId[id];
      if (!p) return;
      body.innerHTML = render(p);
      dlg.style.setProperty("--pc", p.color);
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      dlg.classList.remove("playing"); void dlg.offsetWidth; dlg.classList.add("playing");
      if (onProductsPage && remember) history.replaceState(null, "", "#" + id);
    };
    const close = (after) => {
      if (!dlg.open || closing) return;
      closing = true;
      dlg.classList.add("closing");
      setTimeout(() => {
        dlg.close(); dlg.classList.remove("closing", "playing"); closing = false;
        if (onProductsPage && byId[location.hash.slice(1)]) history.replaceState(null, "", location.pathname + location.search);
        after?.();
      }, 340);
    };
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-product]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      if (!byId[a.dataset.product]) return;
      e.preventDefault();
      open(a.dataset.product);
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest("[data-pd-close]")) return close();
      const enq = e.target.closest("[data-pd-enquire]");
      if (enq) {
        const name = enq.dataset.pdEnquire;
        close(() => { if (window.ZaydenChat) window.ZaydenChat.open(name); else location.href = "contact.html?service=" + encodeURIComponent(name); });
      }
    });
    dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    // products.html#zayden-clinic-suite opens that product
    const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id]) open(id, false); };
    if (onProductsPage) { setTimeout(fromHash, 250); window.addEventListener("hashchange", fromHash); }
  }

  // Industry chips + search (home page and Products page)
  document.querySelectorAll("[data-pfilter]").forEach((block) => {
    const cards = [...block.querySelectorAll(".pc--suite")];
    const chips = [...block.querySelectorAll("[data-filter]")];
    const search = block.querySelector("[data-psearch]");
    const empty = block.querySelector("[data-pempty]");
    let group = "all";
    const apply = () => {
      const q = (search?.value || "").trim().toLowerCase();
      let shown = 0;
      cards.forEach((c) => {
        const ok = (group === "all" || c.dataset.group === group) && (!q || c.dataset.search.includes(q));
        c.hidden = !ok; if (ok) { shown++; c.classList.add("in"); }
      });
      if (empty) empty.hidden = shown > 0;
    };
    chips.forEach((b) => b.addEventListener("click", () => {
      group = b.dataset.filter;
      chips.forEach((x) => x.classList.toggle("on", x === b));
      apply();
    }));
    search?.addEventListener("input", () => {
      if (search.value && group !== "all") { group = "all"; chips.forEach((x) => x.classList.toggle("on", x.dataset.filter === "all")); }
      apply();
    });
  });
})();
