// בונה את כל החלקים של קנבס העיצוב: הדף שנבנה (בדיוק כמו דף הבית), הכלים, הסמנים והפס העליון.
// הטקסטים מגיעים מאותם קבצים של האתר, כך שהם תמיד זהים לדף הבית.
import { hero, navLinks, owner } from '../../../data/site.js';
import { HERO_IMAGE } from '../../Hero.jsx';
import s from './DesignCanvas.module.css';

const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// הכלים בסרגל ואחריהם הצבעים של הדף
const TOOL_ICONS = {
  move: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.5 L6 19 L10 15.3 L12.6 21 L15.1 19.9 L12.6 14.3 L17.9 14.3 Z"/></svg>',
  frame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 3v18M16 3v18M3 8h18M3 16h18"/></svg>',
  rect: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="4.5" width="15" height="15" rx="1.5"/></svg>',
  line: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 19L19 5"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5.5 5h13M12 5v14"/></svg>',
};
const SWATCHES = { plum: '#24163a', purple: '#6a4be0', lav: '#9d86ff', light: '#dad0ee', soft: '#efeaff', white: '#ffffff' };

function template() {
  const nav = navLinks.map((l, i) => `<span>${esc(l.label)}${i === 0 ? `<i class="${s.mk}" data-k="fMk"></i>` : ''}</span>`).join('');
  const tools = Object.entries(TOOL_ICONS).map(([k, svg]) => `<b class="${s.tl}" data-t="${k}">${svg}</b>`).join('');
  const sws = Object.entries(SWATCHES).map(([k, c]) => `<i class="${s.sw}" data-c="${k}" style="background:${c}"><b></b></i>`).join('');
  return `
<div class="${s.canvas}" data-k="canvas"></div>
<div class="${s.world}" data-k="world">
  <div class="${s.frame}" data-k="frame">
    <div class="${s.fHero}" data-k="fHero">
      <div class="${s.fPlum}" data-k="fPlum"></div>
      <img class="${s.fImg}" data-k="fImg" src="${HERO_IMAGE}" alt="">
      <div class="${s.fFade}" data-k="fFade"></div>
      <div class="${s.fTitle}" data-k="fTitle">${hero.titleLines.map((l) => `<span>${esc(l)}</span>`).join('')}</div>
      <svg class="${s.fUl}" data-k="fUl" viewBox="0 0 300 26" fill="none"><path data-k="fUlP" d="M294 12 C 190 6, 80 6, 6 16" stroke="currentColor" stroke-width="10" stroke-linecap="round"/></svg>
      <p class="${s.fLead}" data-k="fLead">${esc(hero.lead)}</p>
      <div class="${s.fBtnBg}" data-k="fBtnBg"></div>
      <div class="${s.fBtn}" data-k="fBtn"><span data-k="fBtnT">${esc(hero.button)}</span><svg class="${s.fArr}" data-k="fArr" viewBox="0 0 24 24" fill="none"><path d="M19 12L5 12L11 6L5 12L11 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    </div>
    <div class="${s.fHeader}" data-k="fHeader">
      <div class="${s.fLogo}" data-k="fLogo">${esc(owner.name)}</div>
      <div class="${s.fNav}" data-k="fNav">${nav}</div>
      <div class="${s.fBurger}" data-k="fBurger"><div class="${s.bq}" data-k="fBq"></div><svg data-k="fBurgerSvg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path data-bl d="M20 7H4"/><path data-bl d="M20 12H4"/><path data-bl d="M20 17H4"/></svg></div>
    </div>
    <div class="${s.fShot}" data-k="fShot"></div>
  </div>
</div>
<div class="${s.ui}" data-k="ui">
  <div class="${s.fname}" data-k="fname">דף הבית</div>
  <div class="${s.box}" data-k="draw"></div>
  <div class="${s.g}" data-k="gA"></div><div class="${s.g}" data-k="gB"></div><div class="${s.g}" data-k="gC"></div><div class="${s.g}" data-k="gD"></div>
  <div class="${s.g}" data-k="mLine"></div><div class="${s.g}" data-k="mT1"></div><div class="${s.g}" data-k="mT2"></div>
  <div class="${s.pill}" data-k="mLab" style="background:var(--guide)"></div>
  <div class="${s.dock}" data-k="dock">${tools}<b class="${s.dv}" data-k="dv"></b>${sws}</div>
  <img class="${s.thumb}" data-k="thumb" src="${HERO_IMAGE}" alt="">
</div>
<div class="${s.bar}" data-k="bar">
  <div class="${s.file}"><span class="${s.ic}"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M4 0.5v11M8 0.5v11M0.5 4h11M0.5 8h11" stroke="#fff" stroke-width="1.2"/></svg></span><span>תיק עבודות</span><span class="${s.muted}">/</span><span class="${s.muted}">דף הבית</span></div>
  <div class="${s.avs}"><span class="${s.av}" style="background:#6a4be0">ת</span><span class="${s.av} ${s.more}" data-k="avMore">+2</span></div>
  <div class="${s.track}"></div><div class="${s.fill}" data-k="fill"></div><div class="${s.pct}" data-k="pct">0%</div>
</div>`;
}

// שלוש הידיים: תהילה, ושני חברי צוות עם חץ שחור
const FIG = '#0d99ff';
const TEH = '#6a4be0';
const SVGNS = 'http://www.w3.org/2000/svg';

export function buildCanvas(root) {
  const host = document.createElement('div');
  host.className = s.root;
  host.innerHTML = template();
  root.appendChild(host);
  const el = {};
  host.querySelectorAll('[data-k]').forEach((n) => {
    el[n.dataset.k] = n;
  });
  const TOOLS = {};
  el.dock.querySelectorAll('[data-t]').forEach((n) => {
    TOOLS[n.dataset.t] = n;
  });
  const SWS = {};
  el.dock.querySelectorAll('[data-c]').forEach((n) => {
    SWS[n.dataset.c] = n;
  });
  const burgerLines = [...el.fBurger.querySelectorAll('[data-bl]')];

  const CUR = [
    { k: 'a', col: '#111111', sel: FIG },
    { k: 'b', col: '#111111', sel: FIG },
    { k: 't', col: TEH, sel: TEH, name: 'תהילה' },
  ];
  const C = {};
  CUR.forEach((c) => {
    C[c.k] = c;
  });
  const mk = (cls, parent, before = null) => {
    const n = document.createElement('div');
    n.className = cls;
    parent.insertBefore(n, before);
    return n;
  };
  // לכל יד: מסגרת בחירה עם ידיות, סמן הקלדה ותווית גודל
  CUR.forEach((c) => {
    c.box = mk(s.box, el.ui, el.draw);
    c.box.style.borderColor = c.sel;
    c.hd = [0, 1, 2, 3].map(() => {
      const h = mk(s.hd, c.box);
      h.style.borderColor = c.sel;
      return h;
    });
    c.caret = mk(s.caret, el.ui);
    c.caret.style.background = c.sel;
    c.dims = mk(s.pill, el.ui);
    c.dims.style.background = c.sel;
  });
  // הסמנים עצמם, ולתהילה גם תווית עם השם שלה
  CUR.forEach((c) => {
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('class', s.cursor);
    svg.setAttribute('viewBox', '0 0 22 22');
    const p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', 'M3 2.5 L3 18 L7.2 14.2 L10 20.3 L12.8 19 L10.1 13 L15.8 13 Z');
    p.setAttribute('fill', c.col);
    p.setAttribute('stroke', '#fff');
    p.setAttribute('stroke-width', '1.5');
    p.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(p);
    el.ui.appendChild(svg);
    c.cur = svg;
    if (c.name) {
      const tag = document.createElement('div');
      tag.className = s.tag;
      tag.textContent = c.name;
      el.ui.appendChild(tag);
      c.tag = tag;
    }
  });
  return { el, TOOLS, SWS, burgerLines, CUR, C, FIG };
}
