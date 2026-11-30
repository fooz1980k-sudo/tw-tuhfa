import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, pct, smart, type Prod } from '../../shared/salla';
import { icon } from '../../shared/icons';

/** Side-by-side comparison of 2–4 real products (price, saving, rating, stock) with an automatic «smart pick» by value, rating or price. */
export default class TuhfaCompare extends Smart {
  @state() private prods: Prod[] = [];
  @state() private loaded = false;
  static styles = [Smart.base, css`
    .cmp { display: grid; grid-template-columns: repeat(var(--n), minmax(200px, 1fr)); gap: var(--gap); overflow-x: auto; scroll-snap-type: x mandatory; padding: 14px 2px 6px; }
    @media (max-width: 760px) { .cmp { grid-template-columns: repeat(var(--n), 72%); } }
    .col { scroll-snap-align: start; position: relative; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); padding: 14px; display: grid; gap: 12px; align-content: start; border: 2px solid transparent; }
    .col.win { border-color: var(--A); } .pick { position: absolute; top: -13px; inset-inline-start: 50%; translate: 50% 0; background: var(--A); color: #fff; padding: 5px 14px; border-radius: 99px; font-size: 12px; font-weight: 800; white-space: nowrap; display: inline-flex; gap: 6px; align-items: center; }
    :host-context([dir='ltr']) .pick { translate: -50% 0; }
    .col img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: calc(var(--r) * .7); } .col a.nm { color: inherit; text-decoration: none; font-weight: 800; line-height: 1.5; min-height: 3em; }
    dl { margin: 0; display: grid; gap: 0; } dl div { display: flex; justify-content: space-between; gap: 8px; padding: 9px 0; border-top: 1px solid var(--LINE); font-size: 14px; } dt { opacity: .65; } dd { margin: 0; font-weight: 700; }
    .ok { color: #15803d; } .no { color: #b91c1c; } .best { color: var(--A); }
  `];
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) smart(this.c.products, opt(this.c.auto_source, 'top-rated'), num(this.c.limit, 3)).then((r) => { this.prods = r.items.slice(0, 4); this.loaded = true; }); }
  render() {
    const c = this.c; const ps = this.prods;
    if (!this.loaded) return this.shell(html`<div class="cmp" style="--n:3">${[1, 2, 3].map(() => html`<div class="skel" style="height:420px"></div>`)}</div>`);
    if (ps.length < 2) return this.hints([t('اختر منتجين على الأقل للمقارنة.', 'Pick at least two products.')]) || nothing;
    const by = opt(c.pick_by, 'value'); const avail = ps.filter((p) => p.available); const pool = avail.length ? avail : ps;
    const score = (p: Prod) => (by === 'price' ? -p.price : by === 'rating' ? p.rating * 100 + p.ratingCount / 100 : ((p.rating || 3.5) / Math.max(1, p.price)) * (1 + (p.regular - p.price) / Math.max(1, p.regular)));
    const win = [...pool].sort((a, b) => score(b) - score(a))[0]?.id; const minP = Math.min(...ps.map((p) => p.price)); const maxR = Math.max(...ps.map((p) => p.rating));
    return this.shell(html`<div class="cmp" style=${`--n:${ps.length}`}>${ps.map((p) => html`<div class="col ${p.id === win ? 'win' : ''}">
      ${p.id === win && L(c.pick_label, t('الاختيار الذكي', 'Smart pick')) ? html`<span class="pick">${icon('award', 14)} ${L(c.pick_label, t('الاختيار الذكي', 'Smart pick'))}</span>` : ''}
      <a href=${p.url}><img src=${p.image} alt="" loading="lazy" /></a><a class="nm" href=${p.url}>${p.name}</a>
      <dl>${bool(c.r_price, true) ? html`<div><dt>${t('السعر', 'Price')}</dt><dd class=${p.price === minP ? 'best' : ''}>${money(p.price)}</dd></div>` : ''}
        ${bool(c.r_saving, true) ? html`<div><dt>${t('التوفير', 'Saving')}</dt><dd>${p.regular > p.price ? html`<bdi>${money(p.regular - p.price)}</bdi> <small>(${pct(((p.regular - p.price) / p.regular) * 100)})</small>` : '—'}</dd></div>` : ''}
        ${bool(c.r_rating, true) ? html`<div><dt>${t('التقييم', 'Rating')}</dt><dd class=${p.rating && p.rating === maxR ? 'best' : ''}>${p.rating ? html`★ ${p.rating.toFixed(1)}${p.ratingCount ? html` <small>(${p.ratingCount})</small>` : ''}` : '—'}</dd></div>` : ''}
        ${bool(c.r_stock, true) ? html`<div><dt>${t('التوفر', 'Stock')}</dt><dd class=${p.available ? 'ok' : 'no'}>${p.available ? t('متوفر', 'In stock') : t('نفدت الكمية', 'Sold out')}</dd></div>` : ''}</dl>
      <button class="btn sm" ?disabled=${!p.available} @click=${() => this.add(p)}>${p.available ? t('أضف للسلة', 'Add to cart') : t('نفدت الكمية', 'Sold out')}</button></div>`)}</div>`);
  }
}
