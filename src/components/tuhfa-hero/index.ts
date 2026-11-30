import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, reduced } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Cinematic slider: zoom / fade / slide transitions, progress bars, arrows, swipe on mobile, pause on hover, per-slide mobile image. */
export default class TuhfaHero extends Smart {
  @state() private i = 0;
  @state() private paused = false;
  private timer?: number;
  private sx = 0;
  static styles = [Smart.base, css`
    .hs { position: relative; height: var(--h); min-height: 420px; overflow: hidden; border-radius: var(--r); background: #111; color: #fff; isolation: isolate; }
    .full .hs { border-radius: 0; }
    .s { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 1.1s ease, transform 1.1s ease, visibility 0s 1.1s; display: grid; align-items: center; }
    .s.on { opacity: 1; visibility: visible; transition: opacity 1.1s ease, transform 1.1s ease; z-index: 1; }
    .fx-slide .s { transform: translateX(-8%); } .fx-slide .s.on { transform: none; }
    .s img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
    .fx-zoom .s.on img { animation: kb var(--dur) linear both; } @keyframes kb { from { transform: scale(1.12); } to { transform: scale(1); } }
    .s::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(270deg, rgba(0,0,0,var(--o)) 0, rgba(0,0,0,calc(var(--o) * .4)) 60%, transparent); }
    :host-context([dir='ltr']) .s::after { background: linear-gradient(90deg, rgba(0,0,0,var(--o)) 0, rgba(0,0,0,calc(var(--o) * .4)) 60%, transparent); }
    .al-center .s::after { background: rgba(0,0,0,var(--o)); }
    .in { padding: clamp(28px, 7vw, 96px); max-width: 640px; } .al-center .in { margin-inline: auto; text-align: center; } .al-end .in { margin-inline-start: auto; }
    .on .in > * { animation: up .9s cubic-bezier(.2,.7,.2,1) both; } .on .in > :nth-child(2) { animation-delay: .12s; } .on .in > :nth-child(3) { animation-delay: .24s; } .on .in > :nth-child(4) { animation-delay: .36s; }
    @keyframes up { from { opacity: 0; transform: translateY(22px); } }
    .eb { display: inline-block; letter-spacing: .2em; font-size: 13px; font-weight: 700; padding-bottom: 6px; border-bottom: 1px solid #ffffff80; }
    h2 { margin: 16px 0 12px; font-size: clamp(32px, 5.6vw, 72px); line-height: 1.12; font-weight: 800; } p { margin: 0 0 26px; font-size: clamp(15px, 1.7vw, 19px); opacity: .9; line-height: 1.8; }
    .in .btn { background: #fff; color: #111; }
    .pg { position: absolute; z-index: 3; bottom: 22px; inset-inline: clamp(28px, 7vw, 96px); display: flex; gap: 8px; }
    .pg button { all: unset; cursor: pointer; flex: 1; max-width: 90px; height: 3px; border-radius: 3px; background: #ffffff4d; overflow: hidden; } .pg i { display: block; height: 100%; width: 0; background: #fff; }
    .pg .done i { width: 100%; } .pg .cur i { animation: pr var(--dur) linear forwards; } .paused .pg .cur i { animation-play-state: paused; } @keyframes pr { to { width: 100%; } }
    .ar { all: unset; cursor: pointer; position: absolute; z-index: 3; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: #ffffff1f; backdrop-filter: blur(6px); color: #fff; transition: background .2s; }
    .ar:hover { background: #ffffff40; } .pv { inset-inline-start: 18px; } .nx { inset-inline-end: 18px; } .nx svg { transform: scaleX(-1); } :host-context([dir='ltr']) .nx svg { transform: none; } :host-context([dir='ltr']) .pv svg { transform: scaleX(-1); }
    @media (max-width: 760px) { .ar { display: none; } .hs { min-height: 480px; } }
  `];
  private slides() { return list<R>(this.c.slides).filter((s) => s.image || s.image_m); }
  private start() { clearInterval(this.timer); const n = this.slides().length; if (n > 1 && !reduced()) this.timer = window.setInterval(() => !this.paused && (this.i = (this.i + 1) % n), num(this.c.seconds, 6) * 1000); }
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) { this.i = 0; this.start(); } }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  private go(k: number) { const n = this.slides().length; this.i = (k + n) % n; this.start(); }
  render() {
    const c = this.c; const ss = this.slides(); if (!ss.length) return this.hints([t('أضف شريحة بصورة.', 'Add a slide with an image.')]) || nothing;
    const mob = innerWidth < 760; const dur = `${num(c.seconds, 6)}s`;
    return this.shell(html`<div class=${`fx-${opt(c.effect, 'zoom')} al-${opt(c.align, 'start')} ${this.paused ? 'paused' : ''}`}>
      <div class="hs" style=${`--h:${num(c.height, 80)}vh;--o:${num(c.overlay, 40) / 100};--dur:${dur}`} @mouseenter=${() => bool(c.pause_hover, true) && (this.paused = true)} @mouseleave=${() => (this.paused = false)}
        @touchstart=${(e: TouchEvent) => (this.sx = e.touches[0].clientX)} @touchend=${(e: TouchEvent) => { const d = e.changedTouches[0].clientX - this.sx; if (Math.abs(d) > 50) this.go(this.i + (d > 0 ? 1 : -1)); }}>
        ${ss.map((s, k) => html`<div class="s ${k === this.i ? 'on' : ''}" aria-hidden=${k !== this.i}><img src=${String((mob && s.image_m) || s.image || s.image_m)} alt="" loading=${k ? 'lazy' : 'eager'} />
          <div class="in">${L(s.eyebrow) ? html`<span class="eb">${L(s.eyebrow)}</span>` : ''}${L(s.title) ? html`<h2>${L(s.title)}</h2>` : ''}${L(s.text) ? html`<p>${L(s.text)}</p>` : ''}${L(s.button) ? html`<a class="btn" href=${String(s.link || '/')} tabindex=${k === this.i ? 0 : -1}>${L(s.button)}</a>` : ''}</div></div>`)}
        ${ss.length > 1 && bool(c.progress, true) ? html`<div class="pg">${ss.map((_, k) => html`<button aria-label=${t(`الشريحة ${k + 1}`, `Slide ${k + 1}`)} class=${k < this.i ? 'done' : k === this.i ? 'cur' : ''} @click=${() => this.go(k)}><i></i></button>`)}</div>` : ''}
        ${ss.length > 1 && bool(c.arrows, true) ? html`<button class="ar pv" aria-label=${t('السابق', 'Previous')} @click=${() => this.go(this.i - 1)}>${icon('arrow', 20)}</button><button class="ar nx" aria-label=${t('التالي', 'Next')} @click=${() => this.go(this.i + 1)}>${icon('arrow', 20)}</button>` : ''}
      </div></div>`, {}, opt(c.s_width, 'normal') === 'full' ? 'full' : '', '', false);
  }
}
