import { css, html, nothing, svg } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, addCoupon, toast } from '../../shared/salla';
import { icon } from '../../shared/icons';

const pad = (n: number) => String(Math.max(0, n)).padStart(2, '0');
/** Offer banner with a live countdown (daily to midnight, a fixed date, or N hours per visitor), one-tap coupon copy/apply, and auto-hide when the offer ends. */
export default class TuhfaCountdown extends Smart {
  @state() private now = Date.now();
  @state() private copied = false;
  private timer?: number;
  static styles = [Smart.base, css`
    .bn { display: grid; grid-template-columns: 1.1fr .9fr; border-radius: var(--r); overflow: hidden; background: var(--CARD); box-shadow: var(--sh); align-items: stretch; } .noimg { grid-template-columns: 1fr; }
    @media (max-width: 860px) { .bn { grid-template-columns: 1fr; } .pic { order: -1; aspect-ratio: 16 / 9; } }
    .tx { padding: clamp(24px, 5vw, 56px); display: grid; gap: 18px; align-content: center; } .tx .head { margin: 0; }
    .pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .cd { display: flex; gap: 10px; direction: ltr; justify-content: flex-end; flex-wrap: wrap; } :host-context([dir='ltr']) .cd { justify-content: flex-start; }
    .u { display: grid; justify-items: center; gap: 6px; min-width: 64px; } .u small { font-size: 12px; opacity: .7; direction: rtl; }
    .st-boxes .u b { font-size: clamp(26px, 4vw, 40px); font-weight: 800; padding: 10px 12px; min-width: 64px; text-align: center; border-radius: 16px; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); font-variant-numeric: tabular-nums; }
    .st-minimal .u b { font-size: clamp(30px, 4.6vw, 48px); font-weight: 800; color: var(--A); font-variant-numeric: tabular-nums; }
    .st-ring .u { position: relative; } .st-ring svg { width: 76px; height: 76px; } .st-ring .u b { position: absolute; top: 22px; font-size: 24px; font-weight: 800; }
    .cp { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; } .code { all: unset; cursor: pointer; padding: 10px 18px; border: 2px dashed var(--A); border-radius: 14px; font-weight: 800; letter-spacing: .12em; display: inline-flex; gap: 8px; align-items: center; color: var(--A); }
    .end { padding: 28px; text-align: center; font-weight: 700; }
  `];
  connectedCallback() { super.connectedCallback(); this.timer = window.setInterval(() => (this.now = Date.now()), 1000); }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  private end(): number {
    const c = this.c; const mode = opt(c.mode, 'midnight');
    if (mode === 'date') { const v = String(c.end || '').trim().replace(' ', 'T'); const d = v ? Date.parse(v.length <= 10 ? v + 'T23:59' : v) : NaN; return Number.isFinite(d) ? d : 0; }
    if (mode === 'hours') { const k = 'tuhfa-cd-' + num(c.hours, 24); let s = 0; try { s = Number(localStorage.getItem(k)) || 0; if (!s) { s = Date.now(); localStorage.setItem(k, String(s)); } } catch { s = Date.now(); } return s + num(c.hours, 24) * 3600e3; }
    const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime();
  }
  private ring(v: number, max: number) { const r = 32, C = 2 * Math.PI * r; return svg`<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r=${r} fill="none" stroke="var(--LINE)" stroke-width="5"/><circle cx="38" cy="38" r=${r} fill="none" stroke="var(--A)" stroke-width="5" stroke-linecap="round" stroke-dasharray=${C} stroke-dashoffset=${C * (1 - v / max)} transform="rotate(-90 38 38)"/></svg>`; }
  render() {
    const c = this.c; const end = this.end(); const st = opt(c.style, 'boxes');
    if (!end) return this.hints([t('اكتب تاريخ الانتهاء بصيغة 2026-12-31 23:59 أو اختر «منتصف الليل».', 'Enter the end date or choose midnight.')]) || nothing;
    const left = Math.max(0, end - this.now);
    if (!left) return bool(c.hide_after, true) ? (this.hints([t('انتهى العرض والعنصر مخفي عن العملاء.', 'Offer ended; hidden from shoppers.')]) || nothing) : this.shell(html`<div class="panel end">${L(c.ended, t('انتهى العرض، ترقّب العروض القادمة', 'This offer has ended'))}</div>`, { title: '' });
    const s = Math.floor(left / 1000); const parts: [number, number, string][] = [[Math.floor(s / 86400), 30, t('يوم', 'Days')], [Math.floor(s / 3600) % 24, 24, t('ساعة', 'Hrs')], [Math.floor(s / 60) % 60, 60, t('دقيقة', 'Min')], [s % 60, 60, t('ثانية', 'Sec')]];
    const shown = parts[0][0] ? parts : parts.slice(1); const code = String(c.coupon || '').trim(); const img = String(c.image || '');
    return this.shell(html`<div class="bn ${img ? '' : 'noimg'}"><div class="tx">
        <header class="head">${L(c.eyebrow) ? html`<span class="eyebrow">${L(c.eyebrow)}</span>` : ''}${L(c.title) ? html`<h2 class="title">${L(c.title)}</h2>` : ''}${L(c.subtitle) ? html`<p class="sub">${L(c.subtitle)}</p>` : ''}</header>
        <div class="cd st-${st}" role="timer" aria-live="off">${shown.map(([v, m, l]) => html`<div class="u">${st === 'ring' ? this.ring(v, m) : ''}<b>${pad(v)}</b><small>${l}</small></div>`)}</div>
        <div class="cp">${code ? html`<button class="code" @click=${async () => { try { await navigator.clipboard.writeText(code); } catch { /* */ } this.copied = true; const ok = await addCoupon(code); toast(ok ? t('تم تطبيق الكود على سلتك', 'Code applied') : t('تم نسخ الكود', 'Code copied')); }}>${icon(this.copied ? 'check' : 'tag', 18)} ${code}</button>` : ''}
          ${L(c.button) ? html`<a class="btn" href=${String(c.link || '/')}>${L(c.button)}</a>` : ''}</div>
      </div>${img ? html`<div class="pic"><img src=${img} alt="" loading="lazy" /></div>` : ''}</div>`, {}, '', '', false);
  }
}
