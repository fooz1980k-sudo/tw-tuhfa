import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, fromSource, type Prod } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
const stars = (n: number) => html`<span class="st" aria-label=${t(`${n} من 5`, `${n} of 5`)}>${[1, 2, 3, 4, 5].map((i) => html`<i class=${i <= Math.round(n) ? 'on' : ''}>★</i>`)}</span>`;
/** Customer reviews: the merchant's quotes in a marquee, grid or swipe rail, a summary computed from the store's real product ratings (hidden when there are none), and trust badges. */
export default class TuhfaReviews extends Smart {
  @state() private avg: { r: number; n: number } | null = null;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (ch.has('config') && bool(this.c.summary, true)) fromSource('top-rated', [], 40).then((ps: Prod[]) => { const r = ps.filter((p) => p.rating > 0 && p.ratingCount > 0); const n = r.reduce((a, p) => a + p.ratingCount, 0); this.avg = n ? { r: r.reduce((a, p) => a + p.rating * p.ratingCount, 0) / n, n } : null; });
  }
  render() {
    const c = this.c; const rs = list<R>(c.reviews).filter((r) => L(r.text)); const bd = list<R>(c.badges).filter((b) => L(b.label)); const lay = opt(c.layout, 'marquee');
    if (!rs.length && !this.avg) return this.hints([t('أضف آراء عملائك.', 'Add customer reviews.')]) || nothing;
    const card = (r: R) => html`<figure class="rv" style="margin:0"><span class="q">${icon('chat', 22)}</span>${stars(num(r.stars, 5))}<p>${L(r.text)}</p>
      <figcaption class="who"><span class="av">${(L(r.name) || '؟').trim().charAt(0)}</span><div><b>${L(r.name)}</b>${L(r.city) ? html`<small>${L(r.city)}</small>` : ''}</div></figcaption></figure>`;
    return this.shell(html`
      ${this.avg || bd.length ? html`<div class="top">${this.avg ? html`<div class="sum"><b>${this.avg.r.toFixed(1)}</b><div>${stars(this.avg.r)}<small>${t(`من ${this.avg.n} تقييم حقيقي لمنتجاتنا`, `from ${this.avg.n} real product ratings`)}</small></div></div>` : html`<span></span>`}
        ${bd.length ? html`<div class="bd">${bd.map((b) => html`<span>${icon(b.icon, 16)}${L(b.label)}</span>`)}</div>` : ''}</div>` : ''}
      ${rs.length ? lay === 'marquee' && rs.length > 2 ? html`<div class="mq" style=${`--sp:${rs.length * 9}s`}><div class="tr">${rs.map(card)}${rs.map((r) => html`<div class="dup" aria-hidden="true">${card(r)}</div>`)}</div></div>`
        : html`<div class=${lay === 'slider' ? 'rail' : 'gr'} style="--cols:3;--mcols:1">${rs.map(card)}</div>` : ''}`);
  }
}
