import { css, html, nothing, type TemplateResult } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, pct, smart, type Prod } from '../../shared/salla';
import { rank } from '../../shared/memory';

/** Products with automatic badges computed from real store data: discount %, low stock, top rated, best saving; grid or swipe rail. */
export default class TuhfaSmartProducts extends Smart {
  @state() private prods: Prod[] = [];
  @state() private loaded = false;
  static styles = [Smart.base, css`
    .more { display: flex; justify-content: center; margin-top: calc(var(--gap) * 1.6); }
    .pc { transition: transform .35s, box-shadow .35s; } .pc:hover { transform: translateY(-6px); }
  `];
  willUpdate(ch: Map<string, unknown>) {
    if (ch.has('config')) smart(this.c.products, opt(this.c.auto_source, 'best_selling'), num(this.c.limit, 8)).then((r) => { this.prods = rank(r.items.filter((p) => !bool(this.c.hide_oos, true) || p.available), bool(this.c.personalize, true)); this.loaded = true; });
  }
  render() {
    const c = this.c; const ps = this.prods;
    if (!this.loaded) return this.shell(html`<div class="grid">${[1, 2, 3, 4].map(() => html`<div class="skel" style="height:320px"></div>`)}</div>`);
    if (!ps.length) return this.hints([t('لا توجد منتجات: اختر منتجات أو غيّر المصدر التلقائي.', 'No products: pick some or change the source.')]) || nothing;
    const rated = ps.filter((p) => p.ratingCount >= 1 && p.rating >= 4.5).sort((a, b) => b.rating - a.rating)[0]?.id;
    const saver = ps.filter((p) => p.regular > p.price).sort((a, b) => (b.regular - b.price) - (a.regular - a.price))[0]?.id; const low = num(c.low_qty, 5);
    const badges = (p: Prod) => {
      const b: TemplateResult[] = [];
      if (bool(c.b_value, true) && p.id === saver) b.push(html`<span class="bdg ok">${t('الأوفر', 'Best saving')}</span>`);
      else if (bool(c.b_discount, true) && p.regular > p.price) b.push(html`<span class="bdg">-${pct(((p.regular - p.price) / p.regular) * 100)}</span>`);
      if (bool(c.b_low, true) && p.qty != null && p.qty > 0 && p.qty < low) b.push(html`<span class="bdg warn">${t(`آخر ${p.qty} قطع`, `Only ${p.qty} left`)}</span>`);
      if (bool(c.b_top, true) && p.id === rated) b.push(html`<span class="bdg alt">★ ${t('الأعلى تقييماً', 'Top rated')}</span>`);
      return b;
    };
    return this.shell(html`<div class=${opt(c.layout, 'grid') === 'rail' ? 'rail' : 'grid'}>${ps.map((p) => this.card(p, { badges: badges(p) }))}</div>
      ${L(c.button) && c.link ? html`<div class="more"><a class="btn ghost" href=${String(c.link)}>${L(c.button)}</a></div>` : ''}`);
  }
}
