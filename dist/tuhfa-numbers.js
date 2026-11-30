import { LitElement as D, nothing as k, html as c, css as I, svg as s } from "lit";
import { property as R, state as B } from "lit/decorators.js";
const h = () => window.salla ?? window.Salla, N = async () => {
  var a, t;
  try {
    await ((t = (a = h()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, E = () => {
  var a, t, r, e, i;
  try {
    const n = ((t = (a = h()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((i = (e = (r = h()) == null ? void 0 : r.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, "user.language_code"));
    if (typeof n == "string" && n) return n.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, j = () => E() === "en", f = (a, t) => j() ? t : a, u = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const r = a.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return u(JSON.parse(r), t);
      } catch {
      }
    return r || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const r = a, e = r[E()] ?? r.ar ?? r.en ?? Object.values(r).find((i) => typeof i == "string" && i);
    return typeof e == "string" && e.trim() ? e : t;
  }
  return t;
}, p = (a, t = "") => {
  const r = Array.isArray(a) ? a[0] : a, e = typeof r == "object" && r ? r.value : r;
  return e == null || e === "" ? t : String(e);
}, l = (a, t = 0) => {
  const r = Number(a);
  return a === "" || a == null || !Number.isFinite(r) ? t : r;
}, g = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", O = (a) => Array.isArray(a) ? a : [], A = (a) => {
  var t, r;
  try {
    const e = (r = (t = h()) == null ? void 0 : t.money) == null ? void 0 : r.call(t, a);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${f("ر.س", "SAR")}`;
};
async function P(a, t = 1, r) {
  var e, i, n;
  await N();
  try {
    return await ((n = (i = (e = h()) == null ? void 0 : e.cart) == null ? void 0 : i.addItem) == null ? void 0 : n.call(i, r ? { id: a, quantity: t, notes: r } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function q(a, t = !0) {
  var r, e, i;
  try {
    (i = t ? (r = h()) == null ? void 0 : r.success : (e = h()) == null ? void 0 : e.error) == null || i(a);
  } catch {
  }
}
const H = (a, t) => {
  var r, e, i;
  try {
    (i = (e = (r = h()) == null ? void 0 : r.event) == null ? void 0 : e.on) == null || i.call(e, a, t);
  } catch {
  }
}, U = () => matchMedia("(prefers-reduced-motion: reduce)").matches, x = "tw_smart_mem_v1", z = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function F() {
  try {
    return { ...z(), ...JSON.parse(localStorage.getItem(x) || "{}") };
  } catch {
    return z();
  }
}
function V(a) {
  try {
    localStorage.setItem(x, JSON.stringify(a));
  } catch {
  }
}
function $(a) {
  const t = F();
  return a(t), V(t), t;
}
function W() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(x), sessionStorage.setItem(x, "1");
  } catch {
  }
  return a ? $((t) => {
    t.visits += 1, t.last = Date.now();
  }) : F();
}
const y = (a, t = 1) => $((r) => {
  r.seen[a.id] = (r.seen[a.id] || 0) + t, r.prices = [...r.prices.slice(-29), a.price], a.category && (r.tags[a.category] = (r.tags[a.category] || 0) + t);
});
let C = !1;
function J() {
  C || (C = !0, H("cart::item.added", (a) => {
    var r;
    const t = Number(((r = a == null ? void 0 : a.data) == null ? void 0 : r.product_id) ?? 0);
    t && $((e) => {
      e.carted.includes(t) || (e.carted = [...e.carted.slice(-40), t]);
    });
  }));
}
const T = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, Y = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var K = Object.defineProperty, X = (a, t, r, e) => {
  for (var i = void 0, n = a.length - 1, o; n >= 0; n--)
    (o = a[n]) && (i = o(t, r, i) || i);
  return i && K(t, r, i), i;
};
const Q = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, S = /* @__PURE__ */ new Set();
function Z(a) {
  const t = Q[a];
  if (!t || S.has(t)) return t;
  S.add(t);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), t;
}
const tt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, rt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], M = class M extends D {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), J(), W();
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
    const t = this.c, r = T();
    return !!(g(t.s_hide_mobile) && r === "mobile" || g(t.s_hide_desktop) && r !== "mobile");
  }
  vars(t = "") {
    const r = this.c, e = [], i = (o, d) => {
      d !== "" && d != null && e.push(`${o}:${d}`);
    };
    g(r.s_custom_colors) && (i("--a", r.s_accent || ""), i("--a2", r.s_accent2 || ""), i("--bgc", r.s_bg || ""), i("--fgc", r.s_text || ""), i("--cardc", r.s_card || "")), i("--r", `${l(r.s_radius, 22)}px`), i("--gap", `${l(r.s_gap, 18)}px`), i("--ts", `${l(r.s_title_size, 38)}px`), i("--fs", `${l(r.s_text_size, 16)}px`), i("--pt", `${l(r.s_pad_top, 56)}px`), i("--pb", `${l(r.s_pad_bottom, 56)}px`), i("--maxw", tt[p(r.s_width, "normal")] ?? "1240px"), i("--sh", rt[Math.max(0, Math.min(5, l(r.s_shadow, 2)))]), i("--ms", `${l(r.s_anim_ms, 700)}ms`), i("--ov", String(l(r.s_overlay, 45) / 100)), r.s_bg_image && i("--bgimg", `url("${String(r.s_bg_image)}")`);
    const n = Z(p(r.s_font, "inherit"));
    return n && i("font-family", `'${n}', inherit`), e.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${p(t.s_theme, "auto")}`,
      `al-${p(t.s_align, "start")}`,
      `an-${p(t.s_anim, "rise")}`,
      `pt-${p(t.s_pattern, "none")}`,
      `bs-${p(t.s_btn_style, "pill")}`,
      g(t.s_border) ? "bordered" : "",
      g(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, r = {}, e = "", i = "", n = !0) {
    if (this.hiddenNow()) return k;
    const o = this.c, d = u(o.eyebrow, r.eyebrow ?? ""), v = u(o.title, r.title ?? ""), w = u(o.subtitle, r.sub ?? ""), L = n && g(o.s_show_head, !0) && (d || v || w);
    return c`<section class="${this.cls()} ${e}" style=${this.vars(i)} id=${String(o.s_anchor || "") || k}>
      <div class="wrap">${L ? c`<header class="head">${d ? c`<span class="eyebrow">${d}</span>` : ""}${v ? c`<h2 class="title">${v}</h2>` : ""}${w ? c`<p class="sub">${w}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const r = t.filter(Boolean);
    return !r.length || !Y() || !g(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${f("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((e) => c`<li>${e}</li>`)}</ul></aside>`;
  }
  card(t, r = {}) {
    var e;
    return c`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => y(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(e = r.badges) != null && e.length ? c`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => y(t)}>${t.name}</a>
        <div class="pr"><b>${A(t.price)}</b>${t.regular > t.price ? c`<s>${A(t.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && t.rating > 0 ? c`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? c` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? c`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? f("أضف للسلة", "Add to cart") : f("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, r = 1, e) {
    y(t, 3), await P(t.id, r, e) ? q(f("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
M.base = I`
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
X([
  R({ type: Object })
], b.prototype, "config");
const G = {
  truck: s`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: s`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: s`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: s`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: s`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: s`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: s`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: s`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: s`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: s`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: s`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: s`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: s`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: s`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: s`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: s`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: s`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: s`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: s`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: s`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: s`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: s`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: s`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: s`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: s`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: s`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: s`<path d="M12 5v14M5 12h14"/>`,
  close: s`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: s`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: s`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function at(a, t = 24) {
  const r = p(a, "check"), e = G[r] ?? G.check;
  return c`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;
}
var et = Object.defineProperty, it = (a, t, r, e) => {
  for (var i = void 0, n = a.length - 1, o; n >= 0; n--)
    (o = a[n]) && (i = o(t, r, i) || i);
  return i && et(t, r, i), i;
};
const _ = class _ extends b {
  constructor() {
    super(...arguments), this.k = 0, this.raf = 0;
  }
  firstUpdated() {
    super.firstUpdated(), this.obs = new IntersectionObserver((t) => {
      var r;
      t.some((e) => e.isIntersecting) && ((r = this.obs) == null || r.disconnect(), this.run());
    }, { threshold: 0.3 }), this.obs.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.obs) == null || t.disconnect(), cancelAnimationFrame(this.raf);
  }
  run() {
    if (U()) {
      this.k = 1;
      return;
    }
    const t = l(this.c.duration, 2) * 1e3, r = performance.now(), e = (i) => {
      this.k = Math.min(1, (i - r) / t), this.k < 1 && (this.raf = requestAnimationFrame(e));
    };
    this.raf = requestAnimationFrame(e);
  }
  render() {
    const t = this.c, r = O(t.items).filter((n) => u(n.label) || l(n.value));
    if (!r.length) return this.hints([f("أضف أرقاماً.", "Add numbers.")]) || k;
    const e = 1 - Math.pow(1 - this.k, 3), i = (n, o) => (n * e / Math.pow(10, o)).toLocaleString("en-US", { minimumFractionDigits: o, maximumFractionDigits: o });
    return this.shell(c`<div class=${`st-${p(t.style, "cards")}`}><div class="row">${r.map((n) => c`<div class="it"><span class="ic">${at(n.icon, 26)}</span>
      ${((o) => {
      const d = /[\u0600-\u06FF]/.test(o);
      return c`<span class="n"><bdi dir="ltr">${String(n.prefix || "")}${i(l(n.value), Math.max(0, Math.min(3, l(n.decimals, 0))))}${d ? "" : o}</bdi>${d ? c`<small>${o.trim()}</small>` : ""}</span>`;
    })(u(n.suffix))}<span class="l">${u(n.label)}</span></div>`)}</div></div>`);
  }
};
_.styles = [b.base, I`
    .row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--gap); } @media (max-width: 600px) { .row { grid-template-columns: 1fr 1fr; } }
    .it { text-align: center; display: grid; justify-items: center; gap: 8px; }
    .st-cards .it { padding: 26px 16px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); }
    .ic { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); }
    .n { font-size: clamp(30px, 4vw, 44px); font-weight: 800; font-variant-numeric: tabular-nums; } .n small { font-size: .5em; font-weight: 700; margin-inline-start: 4px; } .l { opacity: .75; font-weight: 600; }
    .st-inline .row { gap: 0; } .st-inline .it + .it { border-inline-start: 1px solid var(--LINE); } @media (max-width: 700px) { .st-inline .row { grid-template-columns: 1fr 1fr; row-gap: 18px; } .st-inline .it:nth-child(odd) { border: 0; } }
    .st-big .n { font-size: clamp(42px, 7vw, 84px); color: var(--A); line-height: 1; } .st-big .ic { display: none; }
  `];
let m = _;
it([
  B()
], m.prototype, "k");
typeof m < "u" && m.registerSallaComponent("salla-tuhfa-numbers");
export {
  m as default
};
