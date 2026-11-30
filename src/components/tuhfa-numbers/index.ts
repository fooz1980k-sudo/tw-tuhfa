import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, list, t, reduced } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Animated numbers that count up when scrolled into view: cards, one line with dividers, or big figures; prefix/suffix and decimals. */
export default class TuhfaNumbers extends Smart {
  @state() private k = 0;
  private obs?: IntersectionObserver;
  private raf = 0;
  static styles = [Smart.base, css`
    .row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--gap); } @media (max-width: 600px) { .row { grid-template-columns: 1fr 1fr; } }
    .it { text-align: center; display: grid; justify-items: center; gap: 8px; }
    .st-cards .it { padding: 26px 16px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); }
    .ic { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); }
    .n { font-size: clamp(30px, 4vw, 44px); font-weight: 800; font-variant-numeric: tabular-nums; } .n small { font-size: .5em; font-weight: 700; margin-inline-start: 4px; } .l { opacity: .75; font-weight: 600; }
    .st-inline .row { gap: 0; } .st-inline .it + .it { border-inline-start: 1px solid var(--LINE); } @media (max-width: 700px) { .st-inline .row { grid-template-columns: 1fr 1fr; row-gap: 18px; } .st-inline .it:nth-child(odd) { border: 0; } }
    .st-big .n { font-size: clamp(42px, 7vw, 84px); color: var(--A); line-height: 1; } .st-big .ic { display: none; }
  `];
  firstUpdated() {
    super.firstUpdated();
    this.obs = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { this.obs?.disconnect(); this.run(); } }, { threshold: 0.3 }); this.obs.observe(this);
  }
  disconnectedCallback() { super.disconnectedCallback(); this.obs?.disconnect(); cancelAnimationFrame(this.raf); }
  private run() { if (reduced()) { this.k = 1; return; } const d = num(this.c.duration, 2) * 1000; const s = performance.now(); const f = (n: number) => { this.k = Math.min(1, (n - s) / d); if (this.k < 1) this.raf = requestAnimationFrame(f); }; this.raf = requestAnimationFrame(f); }
  render() {
    const c = this.c; const its = list<R>(c.items).filter((x) => L(x.label) || num(x.value)); if (!its.length) return this.hints([t('أضف أرقاماً.', 'Add numbers.')]) || nothing;
    const e = 1 - Math.pow(1 - this.k, 3); const fmt = (v: number, d: number) => (v * e / Math.pow(10, d)).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return this.shell(html`<div class=${`st-${opt(c.style, 'cards')}`}><div class="row">${its.map((x) => html`<div class="it"><span class="ic">${icon(x.icon, 26)}</span>
      ${((suf: string) => { const ar = /[\u0600-\u06FF]/.test(suf); return html`<span class="n"><bdi dir="ltr">${String(x.prefix || '')}${fmt(num(x.value), Math.max(0, Math.min(3, num(x.decimals, 0))))}${ar ? '' : suf}</bdi>${ar ? html`<small>${suf.trim()}</small>` : ''}</span>`; })(L(x.suffix))}<span class="l">${L(x.label)}</span></div>`)}</div></div>`);
  }
}
