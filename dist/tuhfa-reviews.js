import { LitElement as J, nothing as S, html as c, css as H, svg as o } from "lit";
import { property as U, state as X } from "lit/decorators.js";
const f = () => window.salla ?? window.Salla, T = async () => {
  var t, a;
  try {
    await ((a = (t = f()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, V = () => {
  var t, a, r, i, e;
  try {
    const s = ((a = (t = f()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((e = (i = (r = f()) == null ? void 0 : r.config) == null ? void 0 : i.get) == null ? void 0 : e.call(i, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, Y = () => V() === "en", v = (t, a) => Y() ? a : t, g = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const r = t.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return g(JSON.parse(r), a);
      } catch {
      }
    return r || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const r = t, i = r[V()] ?? r.ar ?? r.en ?? Object.values(r).find((e) => typeof e == "string" && e);
    return typeof i == "string" && i.trim() ? i : a;
  }
  return a;
}, m = (t, a = "") => {
  const r = Array.isArray(t) ? t[0] : t, i = typeof r == "object" && r ? r.value : r;
  return i == null || i === "" ? a : String(i);
}, h = (t, a = 0) => {
  const r = Number(t);
  return t === "" || t == null || !Number.isFinite(r) ? a : r;
}, x = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", j = (t) => Array.isArray(t) ? t : [], b = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, r = Number(a);
  return Number.isFinite(r) ? r : 0;
}, K = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function Q(t) {
  var l, u, p, y, d, M, k, E, I;
  const a = b(t == null ? void 0 : t.sale_price), r = b((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), i = a && a < r ? a : b(t == null ? void 0 : t.price) || r, e = Math.max(b(t == null ? void 0 : t.regular_price), b(t == null ? void 0 : t.price), i), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((_) => String((_ == null ? void 0 : _.url) ?? _ ?? "")).filter(Boolean), n = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((l = t == null ? void 0 : t.image) == null ? void 0 : l.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: i,
    regular: e,
    discount: e > i ? Math.round((1 - i / e) * 100) : 0,
    rating: b(((u = t == null ? void 0 : t.rating) == null ? void 0 : u.stars) ?? ((p = t == null ? void 0 : t.rating) == null ? void 0 : p.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: b((y = t == null ? void 0 : t.rating) == null ? void 0 : y.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : b(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: n == null || n === "" || !Number.isFinite(Number(n)) ? null : Number(n),
    endsAt: K((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((d = t == null ? void 0 : t.category) == null ? void 0 : d.name) ?? ((k = (M = t == null ? void 0 : t.categories) == null ? void 0 : M[0]) == null ? void 0 : k.name) ?? ""),
    brand: String(((E = t == null ? void 0 : t.brand) == null ? void 0 : E.name) ?? ""),
    promo: String(((I = t == null ? void 0 : t.promotion) == null ? void 0 : I.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const z = /* @__PURE__ */ new Map();
async function Z(t, a = [], r = 12) {
  await T();
  const i = `src:${t}:${a.join(",")}:${r}`;
  return z.has(i) || z.set(i, (async () => {
    var n, l, u, p;
    const e = (n = f()) == null ? void 0 : n.product, s = e != null && e.fetch ? e.fetch.bind(e) : (u = (l = e == null ? void 0 : e.api) == null ? void 0 : l.fetch) == null ? void 0 : u.bind(e.api);
    if (!s) return [];
    try {
      const y = { source: t, per_page: r };
      a.length && (y.source_value = a);
      const d = await s(y);
      return (Array.isArray(d == null ? void 0 : d.data) ? d.data : Array.isArray(d) ? d : ((p = d == null ? void 0 : d.data) == null ? void 0 : p.products) ?? []).map(Q).filter((k) => k.name).slice(0, r);
    } catch {
      return [];
    }
  })()), z.get(i);
}
const B = (t) => {
  var a, r;
  try {
    const i = (r = (a = f()) == null ? void 0 : a.money) == null ? void 0 : r.call(a, t);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${v("ر.س", "SAR")}`;
};
async function tt(t, a = 1, r) {
  var i, e, s;
  await T();
  try {
    return await ((s = (e = (i = f()) == null ? void 0 : i.cart) == null ? void 0 : e.addItem) == null ? void 0 : s.call(e, r ? { id: t, quantity: a, notes: r } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
function at(t, a = !0) {
  var r, i, e;
  try {
    (e = a ? (r = f()) == null ? void 0 : r.success : (i = f()) == null ? void 0 : i.error) == null || e(t);
  } catch {
  }
}
const rt = (t, a) => {
  var r, i, e;
  try {
    (e = (i = (r = f()) == null ? void 0 : r.event) == null ? void 0 : i.on) == null || e.call(i, t, a);
  } catch {
  }
}, A = "tw_smart_mem_v1", D = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function W() {
  try {
    return { ...D(), ...JSON.parse(localStorage.getItem(A) || "{}") };
  } catch {
    return D();
  }
}
function et(t) {
  try {
    localStorage.setItem(A, JSON.stringify(t));
  } catch {
  }
}
function q(t) {
  const a = W();
  return t(a), et(a), a;
}
function it() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(A), sessionStorage.setItem(A, "1");
  } catch {
  }
  return t ? q((a) => {
    a.visits += 1, a.last = Date.now();
  }) : W();
}
const C = (t, a = 1) => q((r) => {
  r.seen[t.id] = (r.seen[t.id] || 0) + a, r.prices = [...r.prices.slice(-29), t.price], t.category && (r.tags[t.category] = (r.tags[t.category] || 0) + a);
});
let F = !1;
function nt() {
  F || (F = !0, rt("cart::item.added", (t) => {
    var r;
    const a = Number(((r = t == null ? void 0 : t.data) == null ? void 0 : r.product_id) ?? 0);
    a && q((i) => {
      i.carted.includes(a) || (i.carted = [...i.carted.slice(-40), a]);
    });
  }));
}
const st = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, ot = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var ct = Object.defineProperty, lt = (t, a, r, i) => {
  for (var e = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (e = n(a, r, e) || e);
  return e && ct(a, r, e), e;
};
const dt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, L = /* @__PURE__ */ new Set();
function gt(t) {
  const a = dt[t];
  if (!a || L.has(a)) return a;
  L.add(a);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), a;
}
const ht = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, ut = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], N = class N extends J {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), nt(), it();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var r;
      a.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, r = st();
    return !!(x(a.s_hide_mobile) && r === "mobile" || x(a.s_hide_desktop) && r !== "mobile");
  }
  vars(a = "") {
    const r = this.c, i = [], e = (n, l) => {
      l !== "" && l != null && i.push(`${n}:${l}`);
    };
    x(r.s_custom_colors) && (e("--a", r.s_accent || ""), e("--a2", r.s_accent2 || ""), e("--bgc", r.s_bg || ""), e("--fgc", r.s_text || ""), e("--cardc", r.s_card || "")), e("--r", `${h(r.s_radius, 22)}px`), e("--gap", `${h(r.s_gap, 18)}px`), e("--ts", `${h(r.s_title_size, 38)}px`), e("--fs", `${h(r.s_text_size, 16)}px`), e("--pt", `${h(r.s_pad_top, 56)}px`), e("--pb", `${h(r.s_pad_bottom, 56)}px`), e("--maxw", ht[m(r.s_width, "normal")] ?? "1240px"), e("--sh", ut[Math.max(0, Math.min(5, h(r.s_shadow, 2)))]), e("--ms", `${h(r.s_anim_ms, 700)}ms`), e("--ov", String(h(r.s_overlay, 45) / 100)), r.s_bg_image && e("--bgimg", `url("${String(r.s_bg_image)}")`);
    const s = gt(m(r.s_font, "inherit"));
    return s && e("font-family", `'${s}', inherit`), i.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${m(a.s_theme, "auto")}`,
      `al-${m(a.s_align, "start")}`,
      `an-${m(a.s_anim, "rise")}`,
      `pt-${m(a.s_pattern, "none")}`,
      `bs-${m(a.s_btn_style, "pill")}`,
      x(a.s_border) ? "bordered" : "",
      x(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, r = {}, i = "", e = "", s = !0) {
    if (this.hiddenNow()) return S;
    const n = this.c, l = g(n.eyebrow, r.eyebrow ?? ""), u = g(n.title, r.title ?? ""), p = g(n.subtitle, r.sub ?? ""), y = s && x(n.s_show_head, !0) && (l || u || p);
    return c`<section class="${this.cls()} ${i}" style=${this.vars(e)} id=${String(n.s_anchor || "") || S}>
      <div class="wrap">${y ? c`<header class="head">${l ? c`<span class="eyebrow">${l}</span>` : ""}${u ? c`<h2 class="title">${u}</h2>` : ""}${p ? c`<p class="sub">${p}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const r = a.filter(Boolean);
    return !r.length || !ot() || !x(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${v("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((i) => c`<li>${i}</li>`)}</ul></aside>`;
  }
  card(a, r = {}) {
    var i;
    return c`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => C(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(i = r.badges) != null && i.length ? c`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => C(a)}>${a.name}</a>
        <div class="pr"><b>${B(a.price)}</b>${a.regular > a.price ? c`<s>${B(a.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && a.rating > 0 ? c`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? c` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? c`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? v("أضف للسلة", "Add to cart") : v("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, r = 1, i) {
    C(a, 3), await tt(a.id, r, i) ? at(v("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
N.base = H`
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
let w = N;
lt([
  U({ type: Object })
], w.prototype, "config");
const R = {
  truck: o`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: o`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: o`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: o`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: o`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: o`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: o`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: o`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: o`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: o`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: o`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: o`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: o`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: o`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: o`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: o`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: o`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: o`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: o`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: o`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: o`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: o`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: o`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: o`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: o`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: o`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: o`<path d="M12 5v14M5 12h14"/>`,
  close: o`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: o`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: o`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function O(t, a = 24) {
  const r = m(t, "check"), i = R[r] ?? R.check;
  return c`<svg class="ic-svg" width=${a} height=${a} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
}
var pt = Object.defineProperty, mt = (t, a, r, i) => {
  for (var e = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (e = n(a, r, e) || e);
  return e && pt(a, r, e), e;
};
const P = (t) => c`<span class="st" aria-label=${v(`${t} من 5`, `${t} of 5`)}>${[1, 2, 3, 4, 5].map((a) => c`<i class=${a <= Math.round(t) ? "on" : ""}>★</i>`)}</span>`, G = class G extends w {
  constructor() {
    super(...arguments), this.avg = null;
  }
  willUpdate(a) {
    a.has("config") && x(this.c.summary, !0) && Z("top-rated", [], 40).then((r) => {
      const i = r.filter((s) => s.rating > 0 && s.ratingCount > 0), e = i.reduce((s, n) => s + n.ratingCount, 0);
      this.avg = e ? { r: i.reduce((s, n) => s + n.rating * n.ratingCount, 0) / e, n: e } : null;
    });
  }
  render() {
    const a = this.c, r = j(a.reviews).filter((n) => g(n.text)), i = j(a.badges).filter((n) => g(n.label)), e = m(a.layout, "marquee");
    if (!r.length && !this.avg) return this.hints([v("أضف آراء عملائك.", "Add customer reviews.")]) || S;
    const s = (n) => c`<figure class="rv" style="margin:0"><span class="q">${O("chat", 22)}</span>${P(h(n.stars, 5))}<p>${g(n.text)}</p>
      <figcaption class="who"><span class="av">${(g(n.name) || "؟").trim().charAt(0)}</span><div><b>${g(n.name)}</b>${g(n.city) ? c`<small>${g(n.city)}</small>` : ""}</div></figcaption></figure>`;
    return this.shell(c`
      ${this.avg || i.length ? c`<div class="top">${this.avg ? c`<div class="sum"><b>${this.avg.r.toFixed(1)}</b><div>${P(this.avg.r)}<small>${v(`من ${this.avg.n} تقييم حقيقي لمنتجاتنا`, `from ${this.avg.n} real product ratings`)}</small></div></div>` : c`<span></span>`}
        ${i.length ? c`<div class="bd">${i.map((n) => c`<span>${O(n.icon, 16)}${g(n.label)}</span>`)}</div>` : ""}</div>` : ""}
      ${r.length ? e === "marquee" && r.length > 2 ? c`<div class="mq" style=${`--sp:${r.length * 9}s`}><div class="tr">${r.map(s)}${r.map((n) => c`<div class="dup" aria-hidden="true">${s(n)}</div>`)}</div></div>` : c`<div class=${e === "slider" ? "rail" : "gr"} style="--cols:3;--mcols:1">${r.map(s)}</div>` : ""}`);
  }
};
G.styles = [w.base, H`
    .top { display: flex; gap: 22px; align-items: center; justify-content: space-between; flex-wrap: wrap; margin-bottom: calc(var(--gap) * 1.4); }
    .sum { display: flex; gap: 14px; align-items: center; } .sum b { font-size: 44px; font-weight: 800; line-height: 1; } .sum small { display: block; opacity: .7; font-size: 13px; margin-top: 4px; }
    .st i { font-style: normal; color: #d1d5db; font-size: 16px; } .st i.on { color: #f5b301; }
    .bd { display: flex; gap: 10px; flex-wrap: wrap; } .bd span { display: inline-flex; gap: 8px; align-items: center; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--LINE); font-weight: 700; font-size: 13px; } .bd svg { color: var(--A); }
    .rv { padding: 22px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); display: grid; gap: 12px; align-content: start; }
    .rv p { margin: 0; line-height: 1.9; } .who { display: flex; gap: 10px; align-items: center; } .av { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 18%, transparent); color: var(--A); font-weight: 800; }
    .who small { display: block; opacity: .6; font-size: 12px; } .q { color: var(--A); opacity: .5; }
    .mq { overflow: hidden; mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); } .mq .tr { display: flex; gap: var(--gap); width: max-content; animation: mq var(--sp) linear infinite; } .mq:hover .tr { animation-play-state: paused; }
    .mq .rv { width: 340px; } @keyframes mq { to { transform: translateX(50%); } } :host-context([dir='ltr']) .mq .tr { animation-name: mql; } @keyframes mql { to { transform: translateX(-50%); } }
    @media (prefers-reduced-motion: reduce) { .mq .tr { animation: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); width: auto; } .mq .rv { width: auto; } .mq .dup { display: none; } .mq { mask: none; } }
    .gr { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: var(--gap); }
  `];
let $ = G;
mt([
  X()
], $.prototype, "avg");
typeof $ < "u" && $.registerSallaComponent("salla-tuhfa-reviews");
export {
  $ as default
};
