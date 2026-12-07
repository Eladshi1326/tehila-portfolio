// השכבה של הכלים מעל הדף: מסגרות בחירה, סמני הקלדה, תוויות גודל, קווי עזר ומדידות,
// סרגל הכלים (הכלי והצבע שכל יד מחזיקה נדלקים), הסמנים עצמם והפס העליון עם הטעינה.
import { lerp, segFor, smooth, ease, place, show, px } from '../timeline.js';
import { prog } from './canvasRender.js';
import { EMOVE } from './lane.js';

// בחירות, סמני הקלדה ותוויות גודל של כל יד
function selections(ctx, st) {
  const { L, LEV, CUR } = ctx;
  const { R, HT, hw, hh, vw, vh, s0 } = L;
  const { u, amp, tdx, tdy, ext, ldy, sel, car, dims, t } = st;
  const S = ctx.S;
  if (u !== null) {
    const w = (a, b, o = 1) => Math.min(segFor(u, a, 0.08), 1 - segFor(u, b, 0.2)) * o;
    const tl = LEV.titleOut;
    const tb = LEV.titleBack;
    sel.a = [{ x: R.title.x + tdx, y: HT + R.title.y + tdy, w: R.title.w, h: R.title.h }, w(tl.t0 - 0.2, tb.t1 + 0.1, amp)];
    if (u > LEV.panOut.t0 - 1) sel.a = [{ x: 0, y: HT, w: hw, h: hh }, w(LEV.panOut.t0 - 0.05, LEV.panBack.t1 + 0.1, amp)];
    sel.b = [{ x: R.btn.x, y: HT + R.btn.y, w: R.btn.w, h: R.btn.h }, w(LEV.btnSel.t0, LEV.btnSel.t1, amp)];
    if (u > LEV.leadOut.t0 - 1) sel.b = [{ x: R.lead.x, y: HT + R.lead.y + ldy, w: R.lead.w, h: R.lead.h }, w(LEV.leadOut.t0 - 0.05, LEV.leadBack.t1 + 0.1, amp)];
    const ulR = { x: R.ul.x - L.D2 * ext, y: HT + R.ul.y, w: R.ul.w + L.D2 * ext, h: R.ul.h };
    sel.t = [ulR, w(LEV.ulOut.t0 - 0.05, LEV.ulBack.t1 + 0.1, amp)];
    if (ext > 0.001 || (u > LEV.ulOut.t0 && u < LEV.ulBack.t1 + 0.3)) {
      dims.t = { r: ulR, label: `${Math.round(ulR.w)} × ${Math.round(R.ul.h)}`, o: w(LEV.ulOut.t0, LEV.ulBack.t1 + 0.05, amp) };
    }
  }
  CUR.forEach((c) => {
    const v = sel[c.k];
    const o = v ? v[1] * st.uiOut : 0;
    show(c.box, o);
    if (o > 0.001) {
      const r = v[0];
      const a = S(r.x, r.y);
      const bw = r.w * s0;
      const bh = r.h * s0;
      place(c.box, a.x, a.y, bw, bh);
      const hp = [[0, 0], [bw, 0], [0, bh], [bw, bh]];
      c.hd.forEach((hd, i) => {
        hd.style.left = px(hp[i][0] - 1);
        hd.style.top = px(hp[i][1] - 1);
      });
    }
    const cr = car[c.k];
    show(c.caret, cr ? (Math.floor(t * 4) % 2 ? 1 : 0.85) : 0);
    if (cr) {
      const a = S(cr.x, cr.y);
      place(c.caret, a.x, a.y, 2, cr.h * s0);
    }
    const d = dims[c.k];
    const od = d ? d.o * st.uiOut : 0;
    show(c.dims, od);
    if (od > 0.001) {
      c.dims.textContent = d.label;
      const a = S(d.r.x + d.r.w / 2, d.r.y + d.r.h);
      const dw = c.dims.offsetWidth;
      if (d.at) {
        const q = S(d.at.x, d.at.y);
        place(c.dims, q.x - dw - 10, q.y - 26);
      } else place(c.dims, Math.min(Math.max(a.x - dw / 2, 4), vw - dw - 4), Math.min(a.y + 8, vh - 22));
    }
  });
}

// קווי העזר הורודים והמדידות
function guides(ctx, st) {
  const { el, L, EV, LEV } = ctx;
  const { R, HT, hw, fx, fy, fw, fh } = L;
  const { t, u, amp, tdx, tdy, ldy } = st;
  const S = ctx.S;
  let meas = null;
  let o = 0;
  const g4 = [0, 0, 0, 0];
  {
    const ein = EV.photoIn;
    const ep = EV.photo;
    // התמונה נצמדת לפינה של הפתיח כשהיא מונחת, ואחר כך לקצוות הרחוקים כשהיא נמתחת
    const snapIn = Math.min(segFor(t, ein.t1 - 0.2, 0.08), 1 - segFor(t, ein.t1 + 0.15, 0.2));
    if (snapIn > 0) {
      g4[0] = snapIn;
      g4[1] = snapIn;
    }
    if (t >= ep.t0 && t < ep.t1 + 0.45) {
      const sp = ep.g(prog(EV, 'photo', t));
      const fo = 1 - segFor(t, ep.t1 + 0.1, 0.3);
      g4[2] = sp.snapR ? fo : 0;
      g4[3] = sp.snapB ? fo : 0;
    }
  }
  {
    const a0 = S(0, HT);
    const a1 = S(hw, L.vh);
    place(el.gA, Math.round(a0.x), fy - 24, 1, fh + 48);
    place(el.gB, fx - 24, Math.round(a0.y), fw + 48, 1);
    place(el.gC, Math.round(a1.x) - 1, fy - 24, 1, fh + 48);
    place(el.gD, fx - 24, Math.round(a1.y) - 1, fw + 48, 1);
  }
  if (u !== null) {
    const tl = LEV.titleOut;
    const tb = LEV.titleBack;
    // המרחק של הכותרת מהקצה בזמן שהיא נגררת, וקו השוליים שהיא נצמדת אליו בחזרה
    const mo = Math.min(segFor(u, tl.t0, 0.1), 1 - segFor(u, tb.t1 - 0.05, 0.2)) * amp;
    if (mo > 0) {
      const x2 = S(hw, 0).x;
      const right = S(R.title.x + R.title.w + tdx, 0).x;
      const ty = S(0, HT + R.title.y + tdy + R.title.h * 0.5).y;
      meas = { v: false, y: ty, x1: right, x2, label: String(Math.round(hw - R.title.x - R.title.w - tdx)) };
      o = mo;
    }
    const go = Math.min(segFor(u, tb.t1 - 0.12, 0.06), 1 - segFor(u, tb.t1 + 0.3, 0.2)) * amp;
    if (go > 0) {
      const x = S(R.title.x + R.title.w, 0).x;
      place(el.gA, Math.round(x) - 1, fy - 24, 1, fh + 48);
      g4[0] = go;
    }
    // הרווח בין הפסקה לקו בזמן שהיא זזה
    const lo = Math.min(segFor(u, LEV.leadOut.t0, 0.1), 1 - segFor(u, LEV.leadBack.t1, 0.2)) * amp;
    if (lo > 0) {
      const a = S(0, HT + R.ul.y + R.ul.h).y;
      const b = S(0, HT + R.lead.y + ldy).y;
      const x = S(R.lead.x + R.lead.w * 0.62, 0).x;
      meas = { v: true, x, y1: a, y2: b, label: String(Math.round(R.lead.y - R.ul.y - R.ul.h + ldy)) };
      o = lo;
    }
  }
  [el.gA, el.gB, el.gC, el.gD].forEach((n, i) => show(n, g4[i] * st.uiOut));
  if (meas) {
    if (meas.v) {
      const h = meas.y2 - meas.y1;
      place(el.mLine, meas.x, meas.y1, 1, h);
      place(el.mT1, meas.x - 3, meas.y1, 7, 1);
      place(el.mT2, meas.x - 3, meas.y2 - 1, 7, 1);
      el.mLab.textContent = meas.label;
      place(el.mLab, meas.x + 6, meas.y1 + h / 2 - 9);
    } else {
      const w = meas.x2 - meas.x1;
      place(el.mLine, meas.x1, meas.y, w, 1);
      place(el.mT1, meas.x1, meas.y - 3, 1, 7);
      place(el.mT2, meas.x2 - 1, meas.y - 3, 1, 7);
      el.mLab.textContent = meas.label;
      place(el.mLab, meas.x1 + w / 2 - el.mLab.offsetWidth / 2, meas.y + 6);
    }
  }
  [el.mLine, el.mT1, el.mT2, el.mLab].forEach((n) => show(n, meas ? o * st.uiOut : 0));
}

// סרגל הכלים: הכלי והצבעים שכל יד משתמשת בהם נדלקים
function dock(ctx, st) {
  const { el, TOOLS, SWS, C, DOCKUSE, LDOCK, FIG } = ctx;
  const { t, u, inFin } = st;
  const din = ease.outQuart(segFor(t, 0, 0.4));
  show(el.dock, din * st.uiOut);
  el.dock.style.transform = `translateY(${(1 - din) * 14}px)`;
  const list = u === null ? DOCKUSE : LDOCK;
  const tt = u === null ? t : u;
  const act = (x) => tt >= x.t0 && (x.t1 === undefined || tt < x.t1) && !(inFin && u !== null);
  let tool = null;
  for (const x of list) if (x.kind === 'tool' && act(x) && (!tool || x.t0 > tool.t0)) tool = x;
  for (const k in TOOLS) {
    const n = TOOLS[k];
    const hot = tool ? tool.name === k : k === 'move';
    const c = tool && tool.name === k ? C[tool.k].sel : FIG;
    n.style.background = hot ? c : 'transparent';
    n.style.color = hot ? '#fff' : '#2a2238';
    let sc = 1;
    for (const x of list) if (x.kind === 'tool' && x.name === k) sc = Math.min(sc, 1 - 0.14 * Math.sin(Math.PI * segFor(tt, x.t0 - 0.03, 0.16)));
    n.style.transform = `scale(${sc})`;
  }
  for (const k in SWS) {
    const n = SWS[k];
    const ring = n.firstChild;
    let r = 0;
    let rc = FIG;
    let sc = 1;
    for (const x of list) {
      if (x.kind === 'sw' && x.name === k) {
        if (act(x)) {
          r = 1;
          rc = C[x.k].sel;
        }
        sc = Math.min(sc, 1 - 0.18 * Math.sin(Math.PI * segFor(tt, x.t0 - 0.03, 0.18)));
      }
    }
    ring.style.opacity = r;
    ring.style.borderColor = rc;
    n.style.transform = `scale(${sc})`;
  }
}

// הסמנים: בסוף הם עוזבים ויוצאים מהקנבס
function cursors(ctx, st) {
  const { L, CUR, T } = ctx;
  const { t, inFin } = st;
  const S = ctx.S;
  const q = inFin ? EMOVE(segFor(t, ctx.FIN, T.uiOut + 0.4 - ctx.FIN)) : 0;
  CUR.forEach((c) => {
    let p = ctx.handAt(c, inFin ? ctx.FIN : t);
    if (inFin) {
      const e = L.parks[c.k];
      p = { x: lerp(p.x, e.x, q), y: lerp(p.y, e.y, q) };
    }
    const a = S(p.x, p.y);
    place(c.cur, a.x, a.y);
    const pr = inFin ? 0 : ctx.pressOf(c, t);
    c.cur.style.transform = `scale(${1 - 0.1 * pr})`;
    const op = 1 - segFor(t, T.uiOut + 0.05, 0.3);
    show(c.cur, op);
    if (c.tag) {
      // השם של תהילה יושב מימין למטה מהחץ, ומתהפך ליד הקצה של המסך
      const f = smooth(Math.min(1, Math.max(0, (a.x + 14 + c.tw - (L.vw - 6)) / 24)));
      place(c.tag, lerp(a.x + 12, a.x - c.tw - 2, f), a.y + 18 + 20 > L.vh - 2 ? a.y - 22 : a.y + 18);
      show(c.tag, op);
    }
  });
}

export function renderOverlay(ctx, st) {
  const { el, T } = ctx;
  const { t } = st;
  selections(ctx, st);
  guides(ctx, st);
  dock(ctx, st);
  cursors(ctx, st);
  show(el.avMore, ease.outCubic(segFor(t, 0.1, 0.3)));

  // ===== הפס העליון והטעינה =====
  const pr = ctx.progressAt(t);
  el.fill.style.width = `${pr}%`;
  el.pct.textContent = `${Math.round(pr)}%`;
  el.pct.style.right = `${pr}%`;
  const bo = ease.outCubic(segFor(t, 0, 0.35)) * (1 - ease.inCubic(segFor(t, T.uiOut + 0.05, 0.3)));
  el.bar.style.opacity = bo;
  el.bar.style.transform = `translateY(${-(1 - bo) * 12}px)`;
  el.pct.style.opacity = 1 - segFor(t, T.uiOut, 0.25);
}
