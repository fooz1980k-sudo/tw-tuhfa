import { LitElement as J, nothing as z, html as c, css as L } from "lit";
import { property as U, state as P } from "lit/decorators.js";
const b = () => window.salla ?? window.Salla, G = async () => {
  var t, r;
  try {
    await ((r = (t = b()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, T = () => {
  var t, r, e, a, n;
  try {
    const s = ((r = (t = b()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((n = (a = (e = b()) == null ? void 0 : e.config) == null ? void 0 : a.get) == null ? void 0 : n.call(a, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, W = () => T() === "en", p = (t, r) => W() ? r : t, v = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const e = t.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return v(JSON.parse(e), r);
      } catch {
      }
    return e || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const e = t, a = e[T()] ?? e.ar ?? e.en ?? Object.values(e).find((n) => typeof n == "string" && n);
    return typeof a == "string" && a.trim() ? a : r;
  }
  return r;
}, m = (t, r = "") => {
  const e = Array.isArray(t) ? t[0] : t, a = typeof e == "object" && e ? e.value : e;
  return a == null || a === "" ? r : String(a);
}, f = (t, r = 0) => {
  const e = Number(t);
  return t === "" || t == null || !Number.isFinite(e) ? r : e;
}, g = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", x = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, e = Number(r);
  return Number.isFinite(e) ? e : 0;
}, K = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function Y(t) {
  var l, u, i, d, h, S, $, I, j;
  const r = x(t == null ? void 0 : t.sale_price), e = x((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), a = r && r < e ? r : x(t == null ? void 0 : t.price) || e, n = Math.max(x(t == null ? void 0 : t.regular_price), x(t == null ? void 0 : t.price), a), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((A) => String((A == null ? void 0 : A.url) ?? A ?? "")).filter(Boolean), o = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((l = t == null ? void 0 : t.image) == null ? void 0 : l.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: a,
    regular: n,
    discount: n > a ? Math.round((1 - a / n) * 100) : 0,
    rating: x(((u = t == null ? void 0 : t.rating) == null ? void 0 : u.stars) ?? ((i = t == null ? void 0 : t.rating) == null ? void 0 : i.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: x((d = t == null ? void 0 : t.rating) == null ? void 0 : d.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : x(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: o == null || o === "" || !Number.isFinite(Number(o)) ? null : Number(o),
    endsAt: K((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((h = t == null ? void 0 : t.category) == null ? void 0 : h.name) ?? (($ = (S = t == null ? void 0 : t.categories) == null ? void 0 : S[0]) == null ? void 0 : $.name) ?? ""),
    brand: String(((I = t == null ? void 0 : t.brand) == null ? void 0 : I.name) ?? ""),
    promo: String(((j = t == null ? void 0 : t.promotion) == null ? void 0 : j.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const X = (t) => (Array.isArray(t) ? t : []).map((r) => Number(typeof r == "object" && r ? r.value : r)).filter((r) => Number.isFinite(r) && r > 0), y = /* @__PURE__ */ new Map();
async function Q(t) {
  var a, n, s;
  const r = (a = b()) == null ? void 0 : a.product;
  if (!r) return null;
  const e = r.getDetails ? r.getDetails.bind(r) : (s = (n = r.api) == null ? void 0 : n.getDetails) == null ? void 0 : s.bind(r.api);
  if (!e) return null;
  try {
    const o = await e(t, ["images", "sold_quantity", "category"]), l = Y((o == null ? void 0 : o.data) ?? o);
    return l.name ? l : null;
  } catch {
    return null;
  }
}
async function V(t) {
  await G();
  const r = "ids:" + t.join(",");
  return y.has(r) || y.set(r, Promise.all(t.map(Q)).then((e) => e.filter((a) => !!a))), y.get(r);
}
async function B(t, r = [], e = 12) {
  await G();
  const a = `src:${t}:${r.join(",")}:${e}`;
  return y.has(a) || y.set(a, (async () => {
    var o, l, u, i;
    const n = (o = b()) == null ? void 0 : o.product, s = n != null && n.fetch ? n.fetch.bind(n) : (u = (l = n == null ? void 0 : n.api) == null ? void 0 : l.fetch) == null ? void 0 : u.bind(n.api);
    if (!s) return [];
    try {
      const d = { source: t, per_page: e };
      r.length && (d.source_value = r);
      const h = await s(d);
      return (Array.isArray(h == null ? void 0 : h.data) ? h.data : Array.isArray(h) ? h : ((i = h == null ? void 0 : h.data) == null ? void 0 : i.products) ?? []).map(Y).filter(($) => $.name).slice(0, e);
    } catch {
      return [];
    }
  })()), y.get(a);
}
async function Z(t, r = "best_selling", e = 12) {
  const a = X(t);
  if (a.length) return { items: (await V(a)).slice(0, e), auto: !1 };
  let n = await B(r, [], e);
  return !n.length && r !== "latest" && (n = await B("latest", [], e)), { items: n, auto: !0 };
}
const F = (t) => {
  var r, e;
  try {
    const a = (e = (r = b()) == null ? void 0 : r.money) == null ? void 0 : e.call(r, t);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${p("ر.س", "SAR")}`;
};
async function tt(t, r = 1, e) {
  var a, n, s;
  await G();
  try {
    return await ((s = (n = (a = b()) == null ? void 0 : a.cart) == null ? void 0 : n.addItem) == null ? void 0 : s.call(n, e ? { id: t, quantity: r, notes: e } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
function rt(t, r = !0) {
  var e, a, n;
  try {
    (n = r ? (e = b()) == null ? void 0 : e.success : (a = b()) == null ? void 0 : a.error) == null || n(t);
  } catch {
  }
}
const et = (t, r) => {
  var e, a, n;
  try {
    (n = (a = (e = b()) == null ? void 0 : e.event) == null ? void 0 : a.on) == null || n.call(a, t, r);
  } catch {
  }
}, at = (t) => `${Math.round(t)}٪`.replace("٪", W() ? "%" : "٪"), C = "tw_smart_mem_v1", M = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function k() {
  try {
    return { ...M(), ...JSON.parse(localStorage.getItem(C) || "{}") };
  } catch {
    return M();
  }
}
function nt(t) {
  try {
    localStorage.setItem(C, JSON.stringify(t));
  } catch {
  }
}
function q(t) {
  const r = k();
  return t(r), nt(r), r;
}
function it() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(C), sessionStorage.setItem(C, "1");
  } catch {
  }
  return t ? q((r) => {
    r.visits += 1, r.last = Date.now();
  }) : k();
}
const N = (t, r = 1) => q((e) => {
  e.seen[t.id] = (e.seen[t.id] || 0) + r, e.prices = [...e.prices.slice(-29), t.price], t.category && (e.tags[t.category] = (e.tags[t.category] || 0) + r);
});
function st() {
  const t = [...k().prices].sort((r, e) => r - e);
  return t.length >= 3 ? t[Math.floor(t.length / 2)] : 0;
}
function ot(t, r = k()) {
  let e = (r.seen[t.id] || 0) * 2 + (r.carted.includes(t.id) ? 4 : 0) + (t.category && r.tags[t.category] || 0);
  const a = st();
  return a && (e += Math.max(0, 2 - Math.abs(t.price - a) / a * 2)), e;
}
const ct = (t, r = !0) => {
  if (!r) return t;
  const e = k();
  return t.map((a, n) => ({ p: a, i: n, s: ot(a, e) })).sort((a, n) => n.s - a.s || a.i - n.i).map((a) => a.p);
};
let R = !1;
function lt() {
  R || (R = !0, et("cart::item.added", (t) => {
    var e;
    const r = Number(((e = t == null ? void 0 : t.data) == null ? void 0 : e.product_id) ?? 0);
    r && q((a) => {
      a.carted.includes(r) || (a.carted = [...a.carted.slice(-40), r]);
    });
  }));
}
const dt = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, gt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var ut = Object.defineProperty, ht = (t, r, e, a) => {
  for (var n = void 0, s = t.length - 1, o; s >= 0; s--)
    (o = t[s]) && (n = o(r, e, n) || n);
  return n && ut(r, e, n), n;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, O = /* @__PURE__ */ new Set();
function bt(t) {
  const r = ft[t];
  if (!r || O.has(r)) return r;
  O.add(r);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), r;
}
const mt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, pt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], D = class D extends J {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), lt(), it();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var e;
      r.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, e = dt();
    return !!(g(r.s_hide_mobile) && e === "mobile" || g(r.s_hide_desktop) && e !== "mobile");
  }
  vars(r = "") {
    const e = this.c, a = [], n = (o, l) => {
      l !== "" && l != null && a.push(`${o}:${l}`);
    };
    g(e.s_custom_colors) && (n("--a", e.s_accent || ""), n("--a2", e.s_accent2 || ""), n("--bgc", e.s_bg || ""), n("--fgc", e.s_text || ""), n("--cardc", e.s_card || "")), n("--r", `${f(e.s_radius, 22)}px`), n("--gap", `${f(e.s_gap, 18)}px`), n("--ts", `${f(e.s_title_size, 38)}px`), n("--fs", `${f(e.s_text_size, 16)}px`), n("--pt", `${f(e.s_pad_top, 56)}px`), n("--pb", `${f(e.s_pad_bottom, 56)}px`), n("--maxw", mt[m(e.s_width, "normal")] ?? "1240px"), n("--sh", pt[Math.max(0, Math.min(5, f(e.s_shadow, 2)))]), n("--ms", `${f(e.s_anim_ms, 700)}ms`), n("--ov", String(f(e.s_overlay, 45) / 100)), e.s_bg_image && n("--bgimg", `url("${String(e.s_bg_image)}")`);
    const s = bt(m(e.s_font, "inherit"));
    return s && n("font-family", `'${s}', inherit`), a.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${m(r.s_theme, "auto")}`,
      `al-${m(r.s_align, "start")}`,
      `an-${m(r.s_anim, "rise")}`,
      `pt-${m(r.s_pattern, "none")}`,
      `bs-${m(r.s_btn_style, "pill")}`,
      g(r.s_border) ? "bordered" : "",
      g(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, e = {}, a = "", n = "", s = !0) {
    if (this.hiddenNow()) return z;
    const o = this.c, l = v(o.eyebrow, e.eyebrow ?? ""), u = v(o.title, e.title ?? ""), i = v(o.subtitle, e.sub ?? ""), d = s && g(o.s_show_head, !0) && (l || u || i);
    return c`<section class="${this.cls()} ${a}" style=${this.vars(n)} id=${String(o.s_anchor || "") || z}>
      <div class="wrap">${d ? c`<header class="head">${l ? c`<span class="eyebrow">${l}</span>` : ""}${u ? c`<h2 class="title">${u}</h2>` : ""}${i ? c`<p class="sub">${i}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const e = r.filter(Boolean);
    return !e.length || !gt() || !g(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${p("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((a) => c`<li>${a}</li>`)}</ul></aside>`;
  }
  card(r, e = {}) {
    var a;
    return c`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => N(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(a = e.badges) != null && a.length ? c`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => N(r)}>${r.name}</a>
        <div class="pr"><b>${F(r.price)}</b>${r.regular > r.price ? c`<s>${F(r.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && r.rating > 0 ? c`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? c` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? c`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? p("أضف للسلة", "Add to cart") : p("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, e = 1, a) {
    N(r, 3), await tt(r.id, e, a) ? rt(p("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
D.base = L`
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
let _ = D;
ht([
  U({ type: Object })
], _.prototype, "config");
var xt = Object.defineProperty, H = (t, r, e, a) => {
  for (var n = void 0, s = t.length - 1, o; s >= 0; s--)
    (o = t[s]) && (n = o(r, e, n) || n);
  return n && xt(r, e, n), n;
};
const E = class E extends _ {
  constructor() {
    super(...arguments), this.prods = [], this.loaded = !1;
  }
  willUpdate(r) {
    r.has("config") && Z(this.c.products, m(this.c.auto_source, "best_selling"), f(this.c.limit, 8)).then((e) => {
      this.prods = ct(e.items.filter((a) => !g(this.c.hide_oos, !0) || a.available), g(this.c.personalize, !0)), this.loaded = !0;
    });
  }
  render() {
    var l, u;
    const r = this.c, e = this.prods;
    if (!this.loaded) return this.shell(c`<div class="grid">${[1, 2, 3, 4].map(() => c`<div class="skel" style="height:320px"></div>`)}</div>`);
    if (!e.length) return this.hints([p("لا توجد منتجات: اختر منتجات أو غيّر المصدر التلقائي.", "No products: pick some or change the source.")]) || z;
    const a = (l = e.filter((i) => i.ratingCount >= 1 && i.rating >= 4.5).sort((i, d) => d.rating - i.rating)[0]) == null ? void 0 : l.id, n = (u = e.filter((i) => i.regular > i.price).sort((i, d) => d.regular - d.price - (i.regular - i.price))[0]) == null ? void 0 : u.id, s = f(r.low_qty, 5), o = (i) => {
      const d = [];
      return g(r.b_value, !0) && i.id === n ? d.push(c`<span class="bdg ok">${p("الأوفر", "Best saving")}</span>`) : g(r.b_discount, !0) && i.regular > i.price && d.push(c`<span class="bdg">-${at((i.regular - i.price) / i.regular * 100)}</span>`), g(r.b_low, !0) && i.qty != null && i.qty > 0 && i.qty < s && d.push(c`<span class="bdg warn">${p(`آخر ${i.qty} قطع`, `Only ${i.qty} left`)}</span>`), g(r.b_top, !0) && i.id === a && d.push(c`<span class="bdg alt">★ ${p("الأعلى تقييماً", "Top rated")}</span>`), d;
    };
    return this.shell(c`<div class=${m(r.layout, "grid") === "rail" ? "rail" : "grid"}>${e.map((i) => this.card(i, { badges: o(i) }))}</div>
      ${v(r.button) && r.link ? c`<div class="more"><a class="btn ghost" href=${String(r.link)}>${v(r.button)}</a></div>` : ""}`);
  }
};
E.styles = [_.base, L`
    .more { display: flex; justify-content: center; margin-top: calc(var(--gap) * 1.6); }
    .pc { transition: transform .35s, box-shadow .35s; } .pc:hover { transform: translateY(-6px); }
  `];
let w = E;
H([
  P()
], w.prototype, "prods");
H([
  P()
], w.prototype, "loaded");
typeof w < "u" && w.registerSallaComponent("salla-tuhfa-smart-products");
export {
  w as default
};
