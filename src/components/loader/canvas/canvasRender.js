// מצייר את קנבס העיצוב בזמן t: כל תמונה מחושבת מהזמן בלבד.
// כאן החלקים של הדף עצמו (המסגרת, התפריט, הפתיח, הטקסטים שמוקלדים וההתקרבות בסוף).
// הסמנים, הבחירות, קווי העזר, סרגל הכלים והפס העליון נמצאים ב canvasOverlay.js
import { lerp, segFor, smooth, spring, ease, bezier, place, show } from '../timeline.js';
import { renderOverlay } from './canvasOverlay.js';

const EZ = bezier(0.76, 0, 0.24, 1);

// ההתקדמות של פעולה בתסריט (0 לפניה, 1 אחריה, 0 אם היא לא קיימת בגודל המסך הזה)
export const prog = (ev, n, t) => {
  const v = ev[n];
  if (!v) return 0;
  const p = segFor(t, v.t0, v.t1 - v.t0);
  return v.ease ? v.ease(p) : p;
};

// הלולאה: כמה כל דבר זז כרגע מהמקום שלו
function loopState(ctx, u) {
  const s = { tdx: 0, tdy: 0, btnV: 0, pan: 0, ext: 0, ldy: 0 };
  if (u === null) return s;
  const { LEV } = ctx;
  const { mobile } = ctx.L;
  const D = mobile ? 22 : 64;
  const DY = mobile ? 8 : 16;
  const k = prog(LEV, 'titleOut', u) - prog(LEV, 'titleBack', u);
  s.tdx = -D * k;
  s.tdy = DY * k;
  s.btnV = ease.outCubic(prog(LEV, 'btnUp', u)) - ease.outCubic(prog(LEV, 'btnDown', u));
  s.ext = prog(LEV, 'ulOut', u) - prog(LEV, 'ulBack', u);
  s.pan = prog(LEV, 'panOut', u) - prog(LEV, 'panBack', u);
  s.ldy = (mobile ? 6 : 12) * (prog(LEV, 'leadOut', u) - prog(LEV, 'leadBack', u));
  return s;
}

// החיתוך שחושף טקסט בזמן שהוא מוקלד, מימין לשמאל, שורה אחרי שורה
function typeClip(m, p) {
  const Ls = m.lines;
  if (p <= 0) return { clip: 'polygon(0 0,0 0,0 0)', caret: null, box: null };
  if (p >= 1) return { clip: 'none', caret: null, box: null };
  const tot = Ls.reduce((s, l) => s + l.w, 0);
  let d = p * tot;
  let i = 0;
  while (i < Ls.length - 1 && d > Ls[i].w) {
    d -= Ls[i].w;
    i++;
  }
  const l = Ls[i];
  const xr = l.x + l.w * (1 - Math.min(1, Math.max(0, d / l.w)));
  const top = i ? l.y : -30;
  const bot = l.y + l.h + (i === Ls.length - 1 ? 30 : 1);
  const W = m.r.w + 30;
  const right = Math.max(...Ls.slice(0, i + 1).map((q) => q.x + q.w));
  const left = i ? Math.min(xr, ...Ls.slice(0, i).map((q) => q.x)) : xr;
  return {
    clip: `polygon(-30px -30px,${W}px -30px,${W}px ${bot}px,${xr}px ${bot}px,${xr}px ${top}px,-30px ${top}px)`,
    caret: { x: m.r.x + xr, y: m.r.y + l.y, h: l.h },
    box: { x: m.r.x + left, y: m.r.y + Ls[0].y, w: right - left, h: l.y + l.h - Ls[0].y },
  };
}

export function render(ctx, t) {
  const { el, L, EV, T, burgerLines } = ctx;
  const { vw, vh, H, HT, R, s0, fx, fy, fw, fh, hw, hh, M } = L;
  const S = ctx.S;
  const inFin = ctx.FIN !== null && t >= ctx.FIN;
  // מצב הלולאה, קופא ברגע שהאתר מוכן וחוזר בקפיץ לעיצוב הגמור
  const u = inFin ? ctx.UFIN : ctx.uAt(t);
  const ls = loopState(ctx, u);
  const amp = inFin ? 1 - spring(t - ctx.FIN, 380, 26) : 1;
  const tdx = ls.tdx * amp;
  const tdy = ls.tdy * amp;
  const btnV = ls.btnV * amp;
  const pan = ls.pan * amp;
  const ext = ls.ext * amp;
  const ldy = ls.ldy * amp;
  const pe = (n) => prog(EV, n, t);
  const st = { t, u, inFin, amp, tdx, tdy, ext, ldy, sel: { a: null, b: null, t: null }, car: { a: null, b: null, t: null }, dims: { a: null, b: null, t: null } };
  const { sel, car, dims } = st;

  // ===== ההתקרבות: המסגרת הופכת לדף =====
  const z = EZ(segFor(t, T.zoom, T.zoomDur));
  const s = lerp(s0, 1, z);
  const wx = lerp(fx, 0, z);
  const wy = lerp(fy, 0, z);
  el.world.style.transform = z >= 1 ? 'none' : `translate(${wx}px,${wy}px) scale(${s})`;
  el.frame.style.boxShadow = z >= 1 ? 'none' : `0 1px 2px rgba(36,22,58,${0.08 * (1 - z)}), 0 12px 40px rgba(36,22,58,${0.08 * (1 - z)})`;
  st.uiOut = 1 - ease.outCubic(segFor(t, T.uiOut, 0.4));
  show(el.canvas, 1 - segFor(t, T.zoom + 0.35, 0.6));
  el.canvas.style.backgroundSize = `${(24 * s) / s0}px ${(24 * s) / s0}px`;
  el.canvas.style.backgroundPosition = `${wx}px ${wy}px`;
  // העיצוב הופך לדף האמיתי בזמן שהוא גדל
  show(el.fShot, smooth(segFor(t, T.zoom + 0.14, 0.82)));

  // ===== 1. המסגרת =====
  {
    const ev = EV.frame;
    const p = pe('frame');
    const g = ev.g(p).r;
    const a = S(g.x, g.y);
    if (t < ev.t1) {
      place(el.draw, a.x, a.y, g.w * s0, g.h * s0);
      show(el.draw, t >= ev.t0 && p > 0.002 ? 1 : 0);
      el.draw.style.background = 'rgba(255,255,255,.9)';
    } else {
      place(el.draw, fx, fy, fw, fh);
      el.draw.style.background = 'transparent';
      show(el.draw, 1 - segFor(t, ev.t1 + 0.25, 0.2));
    }
    el.frame.style.opacity = t >= ev.t1 ? 1 : 0;
    if (t >= ev.t0 && t < ev.t1 + 0.35) {
      dims.a = { r: g, label: `${Math.round(g.w)} × ${Math.round(g.h)}`, o: Math.min(1, Math.max(0, (g.w * s0 - 60) / 30)) * (1 - segFor(t, ev.t1 + 0.15, 0.2)) };
    }
    const o = segFor(t, ev.t0 + 0.05, 0.15) * st.uiOut;
    show(el.fname, o);
    place(el.fname, a.x + g.w * s0 - el.fname.offsetWidth, fy - 20);
    el.fname.style.color = t < ev.t1 + 0.3 ? ctx.FIG : '#7b7190';
  }

  // ===== 2. הפס העליון =====
  {
    const ev = EV.header;
    const p = pe('header');
    const g = ev.g(p).r;
    el.fHeader.style.visibility = t >= ev.t0 ? 'visible' : 'hidden';
    el.fHeader.style.clipPath = p >= 1 ? 'none' : `inset(0 0 ${H - g.h}px ${vw - g.w}px)`;
    if (t >= ev.t0 && t < ev.t1 + 0.3) {
      sel.a = [g, 1];
      dims.a = { r: g, label: `${Math.round(g.w)} × ${Math.round(g.h)}`, o: 1 - segFor(t, ev.t1 + 0.1, 0.2) };
    }
  }
  // ===== השם והתפריט, מוקלדים =====
  const typed = (n, key, k) => {
    const ev = EV[key];
    if (!ev) return;
    const c = typeClip(M[key], pe(key));
    n.style.clipPath = c.clip;
    if (t >= ev.t0 && t < ev.t1 + 0.3) {
      const fo = 1 - segFor(t, ev.t1 + 0.1, 0.2);
      const ln = M[key].lines;
      if (c.box) sel[k] = [c.box, fo];
      else if (t >= ev.t1) {
        const x0 = Math.min(...ln.map((l) => l.x));
        sel[k] = [{ x: M[key].r.x + x0, y: M[key].r.y + ln[0].y, w: Math.max(...ln.map((l) => l.x + l.w)) - x0, h: ln.at(-1).y + ln.at(-1).h - ln[0].y }, fo];
      }
      if (c.caret) car[k] = c.caret;
    }
  };
  typed(el.fLogo, 'logo', 'a');
  if (!L.burger) {
    typed(el.fNav, 'nav', 'a');
    const ev = EV.mark;
    const p = pe('mark');
    el.fMk.style.transform = `scaleX(${p})`;
    el.fMk.style.visibility = p > 0 ? 'visible' : 'hidden';
    if (t >= ev.t0 && t < ev.t1 + 0.3) sel.a = [ev.g(p).r, 1 - segFor(t, ev.t1 + 0.1, 0.2)];
  } else {
    const ev = EV.burger;
    const p = pe('burger');
    const g = ev.g(p).r;
    const b = M.burger;
    const rad = parseFloat(el.fBq.style.borderRadius) || 12;
    el.fBq.style.clipPath = p >= 1 ? 'none' : `inset(0 0 ${b.h - g.h}px ${b.w - g.w}px round ${Math.min(rad, g.w / 2, g.h / 2)}px)`;
    el.fBq.style.visibility = p > 0 ? 'visible' : 'hidden';
    if (t >= ev.t0 && t < ev.t1 + 0.25) {
      sel.a = [g, 1 - segFor(t, ev.t1 + 0.05, 0.2)];
      dims.a = { r: g, label: `${Math.round(g.w)} × ${Math.round(g.h)}`, o: 1 - segFor(t, ev.t1, 0.2) };
    }
    const e2 = EV.blines;
    const q = pe('blines');
    const fr = e2.g(q).lines;
    burgerLines.forEach((n, i) => {
      n.style.strokeDashoffset = `${16 * (1 - fr[i])}`;
      n.style.visibility = fr[i] > 0 ? 'visible' : 'hidden';
    });
    if (t >= e2.t0 && t < e2.t1 + 0.3) sel.a = [b, 1 - segFor(t, e2.t1 + 0.1, 0.2)];
  }

  // ===== 3. הבלוק של הפתיח, בסגול כהה מההתחלה =====
  {
    const ev = EV.hero;
    const p = pe('hero');
    const g = ev.g(p).r;
    el.fPlum.style.visibility = t >= ev.t0 && p > 0 ? 'visible' : 'hidden';
    el.fPlum.style.clipPath = p >= 1 ? 'none' : `inset(0 0 ${vh - HT - g.h + 2}px ${hw - g.w}px)`;
    if (t >= ev.t0 && t < ev.t1 + 0.3) {
      sel.b = [g, 1 - segFor(t, ev.t1 + 0.1, 0.2)];
      dims.b = { r: g, label: `${Math.round(g.w)} × ${Math.round(g.h)}`, o: 1 - segFor(t, ev.t1 + 0.1, 0.2) };
    }
  }

  // ===== 6. התמונה: מגיעה מבחוץ, מונחת בפינה ונמתחת עד שהיא ממלאת =====
  const th = L.thumb;
  {
    const ein = EV.photoIn;
    const ep = EV.photo;
    if (t < ein.t1) {
      const c = ctx.handAt(ctx.C.t, t);
      const a = S(c.x - th.w * 0.8, c.y - th.h * 0.4);
      place(el.thumb, a.x, a.y, th.w * s0, th.h * s0);
      show(el.thumb, ease.outCubic(segFor(t, ein.t0 - 0.05, 0.2)));
      el.thumb.style.boxShadow = '0 10px 30px rgba(36,22,58,.28), 0 2px 6px rgba(36,22,58,.12)';
      el.fImg.style.visibility = 'hidden';
    } else {
      show(el.thumb, 0);
      el.fImg.style.visibility = 'visible';
      const sp = ep.g(pe('photo'));
      const r = sp.r;
      // התמונה עצמה ארוכה יותר מהמלבן שנגרר (כמו באתר, שבו היא ממשיכה מתחת לפתיח),
      // והחלק העודף מוסתר עד שהיא ממלאת את הפתיח
      const pp = pe('photo');
      const more = (L.photoH - hh) * pp;
      const rad = (6 / s0) * (1 - pp);
      Object.assign(el.fImg.style, { left: `${r.x}px`, top: `${r.y - HT}px`, width: `${r.w}px`, height: `${r.h + more}px` });
      el.fImg.style.clipPath = pp >= 1 ? 'none' : `inset(0 0 ${more}px 0 round ${rad}px)`;
      if (t < EV.fade.t1 + 0.3) sel.t = [r, 1 - segFor(t, EV.fade.t1 + 0.05, 0.2)];
      if (t >= ep.t0 && t < ep.t1 + 0.35) dims.t = { r, label: `${Math.round(r.w)} × ${Math.round(r.h)}`, o: 1 - segFor(t, ep.t1 + 0.1, 0.25), at: sp.pt };
    }
    el.fImg.style.objectPosition = `${L.photoX + 16 * pan}% 50%`;
    el.fImg.style.transformOrigin = '20% 50%';
    el.fImg.style.transform = pan > 0.0005 ? `scale(${1 + 0.06 * pan})` : '';
    // ===== 7. ההצללה נכנסת מהצד שבו הטקסט יישב =====
    const fp = ease.outCubic(pe('fade'));
    el.fFade.style.visibility = fp > 0 ? 'visible' : 'hidden';
    el.fFade.style.clipPath = fp >= 1 ? 'none' : L.mobile ? `inset(${(1 - fp) * 100}% 0 0 0)` : `inset(0 0 0 ${(1 - fp) * 100}%)`;
  }

  // ===== הטקסטים של הפתיח, מוקלדים =====
  typed(el.fTitle, 'title', 'b');
  typed(el.fLead, 'lead', 'b');
  typed(el.fBtn, 'label', 'b');
  el.fTitle.style.transform = tdx || tdy ? `translate(${tdx}px,${tdy}px)` : '';
  el.fLead.style.transform = ldy ? `translateY(${ldy}px)` : '';
  // ===== הקו מתחת לכותרת, מצויר בעט =====
  {
    const ev = EV.ul;
    const p = pe('ul');
    el.fUlP.style.strokeDashoffset = (L.ulLen + 1) * (1 - p);
    el.fUl.style.visibility = p > 0 ? 'visible' : 'hidden';
    const ulK = 1 + (ext * L.D2) / R.ul.w;
    el.fUl.style.transform = ulK !== 1 ? `scaleX(${ulK})` : '';
    if (t >= ev.t0 && t < ev.t1 + 0.3) sel.t = [ev.g(p).r, 1 - segFor(t, ev.t1 + 0.1, 0.2)];
  }
  // ===== הכפתור, נגרר בסגול =====
  {
    const ev = EV.btn;
    const p = pe('btn');
    const g = ev.g(p).r;
    const rr = Math.min(L.btnR, g.w / 2, g.h / 2);
    Object.assign(el.fBtnBg.style, { left: `${g.x}px`, top: `${g.y - HT}px`, width: `${g.w}px`, height: `${g.h}px`, borderRadius: `${rr}px`, visibility: p > 0 ? 'visible' : 'hidden' });
    const bg = [106 + (157 - 106) * btnV, 75 + (134 - 75) * btnV, 224 + (255 - 224) * btnV].map(Math.round);
    const sh = [69 + (118 - 69) * btnV, 48 + (96 - 48) * btnV, 158 + (222 - 158) * btnV].map(Math.round);
    el.fBtnBg.style.background = `rgb(${bg})`;
    el.fBtnBg.style.boxShadow = `0 ${(L.mobile ? 5 : 6) * p}px 0 rgb(${sh})`;
    if (t >= ev.t0 && t < ev.t1 + 0.3) {
      sel.t = [g, 1 - segFor(t, ev.t1 + 0.1, 0.2)];
      dims.t = { r: g, label: `${Math.round(g.w)} × ${Math.round(g.h)}`, o: 1 - segFor(t, ev.t1 + 0.1, 0.2) };
    }
  }

  renderOverlay(ctx, st);
}
