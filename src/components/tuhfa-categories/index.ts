import { css, html, nothing } from 'lit';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Editorial category tiles: asymmetric mosaic, even grid or swipe rail; text at the bottom or centre; hover zoom and a «shop» arrow. */
export default class TuhfaCategories extends Smart {
  static styles = [Smart.base, css`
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
  render() {
    const c = this.c; const ts = list<R>(c.tiles).filter((x) => x.image || L(x.title)); if (!ts.length) return this.hints([t('أضف أقساماً بصورها.', 'Add category tiles.')]) || nothing;
    const lay = opt(c.layout, 'mosaic'); const cls = lay === 'grid' ? 'eq' : lay === 'rail' ? 'rail' : 'mo';
    return this.shell(html`<div class=${`tp-${opt(c.text_pos, 'bottom')}`}><div class=${cls} style=${`--th:${num(c.tile_h, 260)}px;--cols:4;--mcols:2`}>${ts.map((x) => html`<a class="tl" href=${String(x.link || '/')}>
      ${x.image ? html`<img src=${String(x.image)} alt="" loading="lazy" />` : ''}<span class="cap"><span><b>${L(x.title)}</b>${L(x.sub) ? html`<small>${L(x.sub)}</small>` : ''}</span>${bool(c.arrow, true) ? html`<span class="go">${icon('arrow', 18)}</span>` : ''}</span></a>`)}</div></div>`);
  }
}
