import { LitElement as L, nothing as k, html as s, css as E, svg as n } from "lit";
import { property as R } from "lit/decorators.js";
const g = () => window.salla ?? window.Salla, j = async () => {
  var a, t;
  try {
    await ((t = (a = g()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, I = () => {
  var a, t, r, e, i;
  try {
    const o = ((t = (a = g()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((i = (e = (r = g()) == null ? void 0 : r.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, D = () => I() === "en", u = (a, t) => D() ? t : a, h = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const r = a.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return h(JSON.parse(r), t);
      } catch {
      }
    return r || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const r = a, e = r[I()] ?? r.ar ?? r.en ?? Object.values(r).find((i) => typeof i == "string" && i);
    return typeof e == "string" && e.trim() ? e : t;
  }
  return t;
}, d = (a, t = "") => {
  const r = Array.isArray(a) ? a[0] : a, e = typeof r == "object" && r ? r.value : r;
  return e == null || e === "" ? t : String(e);
}, l = (a, t = 0) => {
  const r = Number(a);
  return a === "" || a == null || !Number.isFinite(r) ? t : r;
}, p = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", F = (a) => Array.isArray(a) ? a : [], A = (a) => {
  var t, r;
  try {
    const e = (r = (t = g()) == null ? void 0 : t.money) == null ? void 0 : r.call(t, a);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${u("ر.س", "SAR")}`;
};
async function O(a, t = 1, r) {
  var e, i, o;
  await j();
  try {
    return await ((o = (i = (e = g()) == null ? void 0 : e.cart) == null ? void 0 : i.addItem) == null ? void 0 : o.call(i, r ? { id: a, quantity: t, notes: r } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function q(a, t = !0) {
  var r, e, i;
  try {
    (i = t ? (r = g()) == null ? void 0 : r.success : (e = g()) == null ? void 0 : e.error) == null || i(a);
  } catch {
  }
}
const P = (a, t) => {
  var r, e, i;
  try {
    (i = (e = (r = g()) == null ? void 0 : r.event) == null ? void 0 : e.on) == null || i.call(e, a, t);
  } catch {
  }
}, m = "tw_smart_mem_v1", z = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function N() {
  try {
    return { ...z(), ...JSON.parse(localStorage.getItem(m) || "{}") };
  } catch {
    return z();
  }
}
function H(a) {
  try {
    localStorage.setItem(m, JSON.stringify(a));
  } catch {
  }
}
function $(a) {
  const t = N();
  return a(t), H(t), t;
}
function V() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(m), sessionStorage.setItem(m, "1");
  } catch {
  }
  return a ? $((t) => {
    t.visits += 1, t.last = Date.now();
  }) : N();
}
const w = (a, t = 1) => $((r) => {
  r.seen[a.id] = (r.seen[a.id] || 0) + t, r.prices = [...r.prices.slice(-29), a.price], a.category && (r.tags[a.category] = (r.tags[a.category] || 0) + t);
});
let C = !1;
function W() {
  C || (C = !0, P("cart::item.added", (a) => {
    var r;
    const t = Number(((r = a == null ? void 0 : a.data) == null ? void 0 : r.product_id) ?? 0);
    t && $((e) => {
      e.carted.includes(t) || (e.carted = [...e.carted.slice(-40), t]);
    });
  }));
}
const Y = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, J = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var T = Object.defineProperty, K = (a, t, r, e) => {
  for (var i = void 0, o = a.length - 1, c; o >= 0; o--)
    (c = a[o]) && (i = c(t, r, i) || i);
  return i && T(t, r, i), i;
};
const U = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, S = /* @__PURE__ */ new Set();
function X(a) {
  const t = U[a];
  if (!t || S.has(t)) return t;
  S.add(t);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), t;
}
const Q = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, Z = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], M = class M extends L {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), W(), V();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var r;
      t.some((e) => e.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, r = Y();
    return !!(p(t.s_hide_mobile) && r === "mobile" || p(t.s_hide_desktop) && r !== "mobile");
  }
  vars(t = "") {
    const r = this.c, e = [], i = (c, f) => {
      f !== "" && f != null && e.push(`${c}:${f}`);
    };
    p(r.s_custom_colors) && (i("--a", r.s_accent || ""), i("--a2", r.s_accent2 || ""), i("--bgc", r.s_bg || ""), i("--fgc", r.s_text || ""), i("--cardc", r.s_card || "")), i("--r", `${l(r.s_radius, 22)}px`), i("--gap", `${l(r.s_gap, 18)}px`), i("--ts", `${l(r.s_title_size, 38)}px`), i("--fs", `${l(r.s_text_size, 16)}px`), i("--pt", `${l(r.s_pad_top, 56)}px`), i("--pb", `${l(r.s_pad_bottom, 56)}px`), i("--maxw", Q[d(r.s_width, "normal")] ?? "1240px"), i("--sh", Z[Math.max(0, Math.min(5, l(r.s_shadow, 2)))]), i("--ms", `${l(r.s_anim_ms, 700)}ms`), i("--ov", String(l(r.s_overlay, 45) / 100)), r.s_bg_image && i("--bgimg", `url("${String(r.s_bg_image)}")`);
    const o = X(d(r.s_font, "inherit"));
    return o && i("font-family", `'${o}', inherit`), e.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${d(t.s_theme, "auto")}`,
      `al-${d(t.s_align, "start")}`,
      `an-${d(t.s_anim, "rise")}`,
      `pt-${d(t.s_pattern, "none")}`,
      `bs-${d(t.s_btn_style, "pill")}`,
      p(t.s_border) ? "bordered" : "",
      p(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, r = {}, e = "", i = "", o = !0) {
    if (this.hiddenNow()) return k;
    const c = this.c, f = h(c.eyebrow, r.eyebrow ?? ""), v = h(c.title, r.title ?? ""), y = h(c.subtitle, r.sub ?? ""), B = o && p(c.s_show_head, !0) && (f || v || y);
    return s`<section class="${this.cls()} ${e}" style=${this.vars(i)} id=${String(c.s_anchor || "") || k}>
      <div class="wrap">${B ? s`<header class="head">${f ? s`<span class="eyebrow">${f}</span>` : ""}${v ? s`<h2 class="title">${v}</h2>` : ""}${y ? s`<p class="sub">${y}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const r = t.filter(Boolean);
    return !r.length || !J() || !p(this.c.s_hints, !0) ? "" : s`<aside class="hints" role="note"><b>💡 ${u("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((e) => s`<li>${e}</li>`)}</ul></aside>`;
  }
  card(t, r = {}) {
    var e;
    return s`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => w(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(e = r.badges) != null && e.length ? s`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => w(t)}>${t.name}</a>
        <div class="pr"><b>${A(t.price)}</b>${t.regular > t.price ? s`<s>${A(t.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && t.rating > 0 ? s`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? s` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? s`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? u("أضف للسلة", "Add to cart") : u("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, r = 1, e) {
    w(t, 3), await O(t.id, r, e) ? q(u("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
M.base = E`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let b = M;
K([
  R({ type: Object })
], b.prototype, "config");
const G = {
  truck: n`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: n`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: n`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: n`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: n`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: n`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: n`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: n`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: n`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: n`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: n`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: n`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: n`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: n`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: n`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: n`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: n`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: n`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: n`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: n`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: n`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: n`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: n`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: n`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: n`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: n`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: n`<path d="M12 5v14M5 12h14"/>`,
  close: n`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: n`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: n`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function tt(a, t = 24) {
  const r = d(a, "check"), e = G[r] ?? G.check;
  return s`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;
}
const _ = class _ extends b {
  render() {
    const t = this.c, r = F(t.tiles).filter((o) => o.image || h(o.title));
    if (!r.length) return this.hints([u("أضف أقساماً بصورها.", "Add category tiles.")]) || k;
    const e = d(t.layout, "mosaic"), i = e === "grid" ? "eq" : e === "rail" ? "rail" : "mo";
    return this.shell(s`<div class=${`tp-${d(t.text_pos, "bottom")}`}><div class=${i} style=${`--th:${l(t.tile_h, 260)}px;--cols:4;--mcols:2`}>${r.map((o) => s`<a class="tl" href=${String(o.link || "/")}>
      ${o.image ? s`<img src=${String(o.image)} alt="" loading="lazy" />` : ""}<span class="cap"><span><b>${h(o.title)}</b>${h(o.sub) ? s`<small>${h(o.sub)}</small>` : ""}</span>${p(t.arrow, !0) ? s`<span class="go">${tt("arrow", 18)}</span>` : ""}</span></a>`)}</div></div>`);
  }
};
_.styles = [b.base, E`
    .mo { display: grid; grid-template-columns: 1.3fr 1fr 1fr; grid-auto-rows: var(--th); gap: var(--gap); }
    .mo .tl:nth-child(5n + 1) { grid-row: span 2; }
    @media (max-width: 860px) { .mo { grid-template-columns: 1fr 1fr; grid-auto-rows: calc(var(--th) * .7); } .mo .tl:nth-child(5n + 1) { grid-row: span 1; grid-column: span 2; } }
    .eq { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: var(--gap); } .eq .tl { height: var(--th); }
    @media (max-width: 860px) { .eq { grid-template-columns: 1fr 1fr; } .eq .tl { height: calc(var(--th) * .7); } }
    .rail .tl { height: var(--th); }
    .tl { position: relative; display: block; overflow: hidden; border-radius: var(--r); color: #fff; text-decoration: none; box-shadow: var(--sh); background: #8882; isolation: isolate; }
    .tl img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; transition: transform .8s cubic-bezier(.2,.7,.2,1); } .tl:hover img { transform: scale(1.07); }
    .tl::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, #000a, transparent 60%); } .tp-center .tl::after { background: #0006; }
    .cap { position: absolute; inset: auto 0 0; padding: 18px; display: flex; justify-content: space-between; align-items: end; gap: 10px; } .tp-center .cap { inset: 0; display: grid; place-content: center; text-align: center; }
    .cap b { display: block; font-size: clamp(17px, 2vw, 24px); font-weight: 800; } .cap small { opacity: .85; font-size: 13px; }
    .go { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #111; flex: none; opacity: 0; transform: translateY(8px); transition: all .35s; }
    .go svg { transform: scaleX(-1); } :host-context([dir='ltr']) .go svg { transform: none; } .tl:hover .go, .tl:focus-visible .go { opacity: 1; transform: none; } .tp-center .go { display: none; }
    @media (hover: none) { .go { opacity: 1; transform: none; } }
    @media (max-width: 860px) { .go { display: none; } .cap { padding: 12px; } }
  `];
let x = _;
typeof x < "u" && x.registerSallaComponent("salla-tuhfa-categories");
export {
  x as default
};
