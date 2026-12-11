"use strict";
/* Appearance: theme registry, text controls, the "hide panels" mode and the Settings view.
   Loads first (defer) so saved choices are on <html> before anything paints.
   Looks come from themes.css, backdrops from themefx.js. */
(function () {
  const KEY = "orch-theme", FX = "orch-fx", Q = "orch-quality", FS = "orch-fs", FF = "orch-ff", AUTO = "orch-autohide", FAB = "orch-fab", AC = "orch-autocompact";
  const THEMES = [
    { id: "blackhole", name: "Black hole", note: "An accretion disk glowing around an event horizon, with bent light." },
    { id: "gargantua", name: "Gargantua", note: "The same horizon in ice blue, hotter and colder at once." },
    { id: "nebula", name: "Nebula", note: "A slowly turning spiral galaxy in violet and gold." },
    { id: "andromeda", name: "Andromeda", note: "A pale blue galaxy with pink outer arms." },
    { id: "hyperspace", name: "Hyperspace", note: "Stars stretching past you at jump speed." },
    { id: "synthwave", name: "Synthwave", note: "A striped sun over a neon grid that never stops rolling." },
    { id: "vaporwave", name: "Vaporwave", note: "Pastel sunset over a teal and pink grid." },
    { id: "aurora", name: "Aurora", note: "Green northern lights over a deep teal sky." },
    { id: "borealis", name: "Borealis", note: "Violet and rose lights over a midnight sky." },
    { id: "deepsea", name: "Deep sea", note: "Light rippling through dark water, with rising bubbles." },
    { id: "magma", name: "Magma", note: "Slow molten rock cooling and cracking." },
    { id: "winter", name: "Winter", note: "Snow falling in layers over a cold blue night." },
    { id: "sakura", name: "Sakura", note: "Cherry petals drifting under a pale moon." },
    { id: "fireflies", name: "Fireflies", note: "Glowing fireflies over a dark forest edge." },
    { id: "matrix", name: "Matrix", note: "Green code rain on black, with a monospace interface." },
    { id: "amber", name: "Amber terminal", note: "Orange phosphor code rain, like an old monitor." },
    { id: "netrunner", name: "Netrunner", note: "Electric blue code rain on near-black." },
    { id: "paper", name: "Paper", note: "A warm light theme with no animation, easy in daylight." },
    { id: "lunar", name: "Lunar", note: "Cool silver light across a deep indigo night." },
    { id: "system", name: "Classic glass", note: "The original look: follows your device light or dark." },
  ];
  const SIZES = [["s", "Small"], ["m", "Default"], ["l", "Large"], ["xl", "Extra large"]];
  const FONTS = [["system", "System"], ["serif", "Serif"], ["rounded", "Rounded"], ["humanist", "Humanist"], ["mono", "Monospace"]];
  const AUTOS = [[0, "Never"], [10, "After 10 seconds"], [30, "After 30 seconds"], [60, "After 1 minute"], [120, "After 2 minutes"], [300, "After 5 minutes"]];

  const COMPACTS = [[0, "Off"], [50000, "At 50k tokens"], [100000, "At 100k tokens"], [200000, "At 200k tokens"], [500000, "At 500k tokens"], [1000000, "At 1M tokens"]];

  const root = document.documentElement;
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const pick = (list, v, d) => (list.some((x) => String(x[0]) === String(v)) ? String(v) : d);

  const api = {
    THEMES,
    get() { const v = read(KEY, "blackhole"); return THEMES.some((t) => t.id === v) ? v : "blackhole"; },
    fx() { return read(FX, "on") !== "off"; },
    quality() { return read(Q, "auto") === "low" ? "low" : "auto"; },
    set(id) { if (!THEMES.some((t) => t.id === id)) id = "blackhole"; write(KEY, id); root.setAttribute("data-theme", id); emit(); },
    setFx(on) { write(FX, on ? "on" : "off"); emit(); },
    setQuality(q) { write(Q, q === "low" ? "low" : "auto"); emit(); },
    size() { return pick(SIZES, read(FS, "m"), "m"); },
    font() { return pick(FONTS, read(FF, "system"), "system"); },
    setSize(v) { v = pick(SIZES, v, "m"); write(FS, v); root.setAttribute("data-fs", v); },
    setFont(v) { v = pick(FONTS, v, "system"); write(FF, v); root.setAttribute("data-ff", v); },
    autoHide() { return Number(pick(AUTOS, read(AUTO, "0"), "0")); },
    setAutoHide(s) { write(AUTO, String(pick(AUTOS, s, "0"))); touch(); },
    COMPACTS,
    autoCompact() { const n = Math.round(Number(read(AC, "0"))); return n >= 1000 && n <= 100000000 ? n : 0; },
    setAutoCompact(n) { n = Math.round(Number(n)); write(AC, String(n >= 1000 && n <= 100000000 ? n : 0)); },
    fab() { return read(FAB, "on") !== "off"; },
    setFab(on) { write(FAB, on ? "on" : "off"); paintFab(); },
    hide() { setHidden(true); },
    show() { setHidden(false); },
    hidden() { return hidden; },
  };
  window.OrchTheme = api;
  function emit() { window.dispatchEvent(new CustomEvent("orchtheme", { detail: { id: api.get(), fx: api.fx(), quality: api.quality() } })); }
  root.setAttribute("data-theme", api.get());
  root.setAttribute("data-fs", api.size());
  root.setAttribute("data-ff", api.font());

  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) { if (v === false || v == null) continue; n.setAttribute(k, v === true ? "" : v); }
    kids.flat().forEach((c) => { if (c != null && c !== false) n.append(c); });
    return n;
  };
  const svg = (paths) => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true");
    s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "2"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
    paths.forEach((d) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); s.append(p); });
    return s;
  };
  const EYE = ["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"];
  const EYE_OFF = ["M9.9 5.2A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2", "M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 4.4-1", "M2 2l20 20", "M9.9 9.9a3 3 0 0 0 4.2 4.2"];

  /* ------------------------------------------------ hide panels (see the backdrop only) */
  let hidden = false, lastAct = Date.now(), lastTap = 0, fab = null, hint = null, hintTimer = 0;
  function touch() { lastAct = Date.now(); }
  function paintFab() {
    if (!fab) return;
    fab.replaceChildren(svg(hidden ? EYE : EYE_OFF));
    fab.setAttribute("aria-label", hidden ? "Show panels" : "Hide panels");
    fab.setAttribute("aria-pressed", String(hidden));
    fab.title = hidden ? "Show panels" : "Hide panels and see the backdrop";
    fab.toggleAttribute("data-off", !api.fab() && !hidden);
  }
  function setHidden(v) {
    if (v === hidden) return;
    hidden = v; root.toggleAttribute("data-ui-hidden", v); touch(); paintFab();
    if (v && document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    clearTimeout(hintTimer);
    if (hint) {
      hint.hidden = !v;
      if (v) hintTimer = setTimeout(() => { hint.hidden = true; }, 5000);
    }
    window.dispatchEvent(new CustomEvent("orchuihidden", { detail: { hidden: v } }));
  }
  function mountChrome() {
    fab = el("button", { type: "button", class: "ui-fab" });
    fab.addEventListener("click", (e) => { e.stopPropagation(); setHidden(!hidden); });
    hint = el("div", { class: "ui-hint", role: "status", hidden: true }, "Click the backdrop to play with it. Double-click or press any key to bring the panels back.");
    document.body.append(fab, hint); paintFab();
  }
  ["pointerdown", "keydown", "wheel", "touchstart", "pointermove"].forEach((ev) => addEventListener(ev, () => { if (!hidden) touch(); }, { passive: true }));
  addEventListener("keydown", (e) => { if (hidden && !["Shift", "Control", "Alt", "Meta"].includes(e.key)) { e.preventDefault(); setHidden(false); } });
  addEventListener("pointerdown", (e) => {
    if (!hidden || (e.target.closest && e.target.closest(".ui-fab"))) return;
    const now = Date.now();
    if (now - lastTap < 380) { lastTap = 0; setHidden(false); return; }      // double click or double tap
    lastTap = now;
    window.dispatchEvent(new CustomEvent("orchbgclick", { detail: { x: e.clientX / innerWidth, y: e.clientY / innerHeight } }));
  });
  setInterval(() => {
    const s = api.autoHide();
    if (!hidden && s > 0 && !document.hidden && Date.now() - lastAct > s * 1000) setHidden(true);
  }, 1000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountChrome); else mountChrome();

  /* ------------------------------------------------ Settings view */
  api.build = function (host) {
    if (!host) return;
    host.replaceChildren();
    const cur = api.get();
    const cards = THEMES.map((t) => {
      const b = el("button", { type: "button", class: "th-card", role: "radio", "aria-checked": String(t.id === cur), "data-th": t.id },
        el("span", { class: "th-prev", "data-th": t.id, "aria-hidden": "true" }),
        el("span", { class: "th-name" }, t.name),
        el("span", { class: "th-note" }, t.note));
      b.addEventListener("click", () => { api.set(t.id); api.build(host); host.querySelector('.th-card[aria-checked="true"]')?.focus(); });
      return b;
    });
    const sw = (id, label, hint2, on, fn) => {
      const i = el("input", { type: "checkbox", id, class: "th-switch", role: "switch" }); i.checked = on;
      i.addEventListener("change", () => fn(i.checked));
      return el("label", { class: "th-row", for: id }, el("span", { class: "th-row-text" }, el("span", { class: "th-row-title" }, label), el("span", { class: "th-row-hint" }, hint2)), i);
    };
    const sel = (id, label, hint2, opts, val, fn) => {
      const s = el("select", { id, class: "th-select", "aria-label": label }, opts.map(([v, t]) => el("option", { value: String(v) }, t)));
      s.value = String(val); s.addEventListener("change", () => fn(s.value));
      return el("label", { class: "th-row", for: id }, el("span", { class: "th-row-text" }, el("span", { class: "th-row-title" }, label), el("span", { class: "th-row-hint" }, hint2)), s);
    };
    const hideNow = el("button", { type: "button", class: "sk-btn th-btn" }, svg(EYE_OFF), "Hide panels now");
    hideNow.addEventListener("click", () => setHidden(true));
    const reset = el("button", { type: "button", class: "sk-btn btn-secondary th-btn" }, "Reset text");
    reset.addEventListener("click", () => { api.setSize("m"); api.setFont("system"); api.build(host); });
    host.append(
      el("header", { class: "view-head" }, el("div", null, el("h1", { class: "title", id: "t-settings" }, "Settings"), el("p", { class: "sub" }, "Choose how the whole dashboard looks. Everything is saved on this device."))),
      el("section", { class: "card th-section", "aria-labelledby": "th-h" },
        el("h2", { class: "th-h", id: "th-h" }, "Theme"),
        el("div", { class: "th-grid", role: "radiogroup", "aria-labelledby": "th-h" }, cards)),
      el("section", { class: "card th-section", "aria-labelledby": "th-h2" },
        el("h2", { class: "th-h", id: "th-h2" }, "Backdrop"),
        sw("th-fx", "Animate the backdrop", "Off shows a still image. Always still when your device asks to reduce motion.", api.fx(), api.setFx),
        sel("th-q", "Detail", "Light uses fewer particles and a lower resolution.", [["auto", "Full detail"], ["low", "Light (saves battery)"]], api.quality(), api.setQuality)),
      el("section", { class: "card th-section", "aria-labelledby": "th-h3" },
        el("h2", { class: "th-h", id: "th-h3" }, "Panels"),
        el("p", { class: "th-row-hint" }, "Hide every panel to see only the backdrop. While hidden, click or tap the backdrop to play with it. Double-click, double-tap, press any key, or use the eye button to bring the panels back."),
        hideNow,
        sel("th-auto", "Hide automatically", "Panels hide after this long without a click, key or touch.", AUTOS, api.autoHide(), (v) => api.setAutoHide(v)),
        sw("th-fab", "Show the eye button", "A small button in the corner that hides and shows the panels. It always appears while hidden.", api.fab(), api.setFab)),
      el("section", { class: "card th-section", "aria-labelledby": "th-h5" },
        el("h2", { class: "th-h", id: "th-h5" }, "Context"),
        sel("th-ac", "Auto-compact task threads", "When a Work thread grows past this size, it is saved as a .md handoff and the next task continues in a fresh thread. Also available as /autocompact in the Work tab.", COMPACTS.some((c) => c[0] === api.autoCompact()) ? COMPACTS : COMPACTS.concat([[api.autoCompact(), "At " + Math.round(api.autoCompact() / 1000) + "k tokens (custom)"]]), api.autoCompact(), (v) => api.setAutoCompact(v))),
      el("section", { class: "card th-section", "aria-labelledby": "th-h4" },
        el("h2", { class: "th-h", id: "th-h4" }, "Text"),
        sel("th-fs", "Text size", "Scales all text in the dashboard.", SIZES, api.size(), api.setSize),
        sel("th-ff", "Font", "Uses fonts already on your device.", FONTS, api.font(), api.setFont),
        el("p", { class: "th-sample" }, "The quick brown fox jumps over the lazy dog. 0123456789"),
        reset));
  };
})();
