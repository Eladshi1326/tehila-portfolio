// המיקומים של קנבס העיצוב: איפה כל חלק של הדף, באיזה גודל המסגרת בזמן הבנייה, איפה סרגל הכלים,
// ואת השורות של כל טקסט שמוקלד. נקרא בהתחלה ובכל שינוי בגודל החלון.
import { measureLive } from './liveMeasure.js';
import { choreo } from './canvasScript.js';

// השורות של טקסט, בפיקסלים של האלמנט עצמו (לפי הטקסט שבתוכו בלבד)
function textLines(n) {
  const r = n.getBoundingClientRect();
  const k = n.offsetWidth / (r.width || 1);
  const out = [];
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT);
  let tn;
  while ((tn = w.nextNode())) {
    if (!tn.textContent.trim()) continue;
    const rg = document.createRange();
    rg.selectNodeContents(tn);
    for (const q of rg.getClientRects()) {
      if (q.width < 1) continue;
      const x = (q.left - r.left) * k;
      const y = (q.top - r.top) * k;
      const ww = q.width * k;
      const h = q.height * k;
      const m = out.find((l) => Math.abs(l.y - y) < h * 0.5);
      if (m) {
        const x1 = Math.max(m.x + m.w, x + ww);
        m.x = Math.min(m.x, x);
        m.w = x1 - m.x;
      } else out.push({ x, y, w: ww, h });
    }
  }
  return out.sort((a, b) => a.y - b.y);
}

const sizeOf = (n, r) => Object.assign(n.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` });

// המיקומים של הפתיח לפי הדף האמיתי. אם אין דף בית מתחת (עמוד אחר), לפי החישוב של העיצוב המקורי
function heroBlocks(ctx, base) {
  const { el } = ctx;
  const { vw, vh, mobile, H, G, hw, hh, live } = base;
  [el.fTitle, el.fLead].forEach((n) => {
    n.style.width = '';
    n.style.height = '';
  });
  if (live) {
    Object.assign(el.fTitle.style, { fontSize: live.title.fontSize, lineHeight: live.title.lineHeight, letterSpacing: live.title.letterSpacing });
    Object.assign(el.fLead.style, { fontSize: live.lead.fontSize, lineHeight: live.lead.lineHeight });
    el.fLead.style.width = `${live.lead.r.w}px`;
    return {
      title: live.title.r,
      ul: live.ul,
      lead: { ...live.lead.r, h: el.fLead.offsetHeight },
      btn: live.btn.r,
      btnFont: live.btn.fontSize,
      btnR: live.btn.radius,
    };
  }
  const titleW = el.fTitle.offsetWidth;
  const titleH = el.fTitle.offsetHeight;
  const ulW = mobile ? 190 : vw > 1400 ? 340 : 300;
  const ulH = (ulW * 30) / 340;
  const leadW = mobile ? hw - 2 * G : titleW;
  el.fLead.style.width = `${leadW}px`;
  const leadH = el.fLead.offsetHeight;
  const btnH = mobile ? 58 : 72;
  const gap1 = mobile ? 12 : 18;
  const gap2 = mobile ? 18 : 30;
  const gap3 = mobile ? 26 : 44;
  const blockH = titleH + gap1 + ulH + gap2 + leadH + gap3 + btnH + (mobile ? 5 : 6);
  const top = mobile ? hh - 92 - blockH + (vh < 700 ? 40 : 0) : (hh - blockH) / 2;
  const R = {};
  R.title = { x: hw - G - titleW, y: top, w: titleW, h: titleH };
  R.ul = { x: hw - G - ulW, y: top + titleH + gap1, w: ulW, h: ulH };
  R.lead = { x: hw - G - leadW, y: R.ul.y + ulH + gap2, w: leadW, h: leadH };
  const bw = mobile ? hw - 2 * G : titleW;
  R.btn = { x: hw - G - bw, y: R.lead.y + leadH + gap3 + (mobile ? 5 : 1), w: bw, h: btnH };
  // תיקונים קטנים שנמדדו מול הדף האמיתי
  if (mobile) {
    R.ul.y += 1;
    R.lead.y += 3;
  } else {
    R.title.y += 2;
    R.ul.y += 2;
    R.lead.y += 3;
    R.btn.y += 1;
    R.title.x -= 0.5;
    R.lead.x -= 0.5;
  }
  return { ...R, btnFont: `${mobile ? 18 : 22}px`, btnR: mobile ? 14 : 18 };
}

// התפריט העליון: השם, הקישורים או כפתור התפריט, באותו מקום ובאותו גודל כמו בדף האמיתי
function headerBlocks(ctx, base) {
  const { el } = ctx;
  const { G, live, vw } = base;
  const bs = el.fBurger.style;
  if (live && live.logo) {
    Object.assign(el.fLogo.style, { left: `${live.logo.r.x}px`, top: `${live.logo.r.y}px`, right: 'auto', transform: 'none', fontSize: live.logo.fontSize, lineHeight: live.logo.lineHeight });
  } else {
    Object.assign(el.fLogo.style, { right: `${G}px`, top: '50%', transform: 'translateY(-50%)' });
  }
  if (live && live.nav) Object.assign(el.fNav.style, { fontSize: live.nav.fontSize, gap: live.nav.gap });
  const burger = live ? Boolean(live.burger) : vw <= 1100;
  el.fNav.style.display = burger ? 'none' : 'flex';
  bs.display = burger ? 'block' : 'none';
  if (live && live.burger) {
    const r = live.burger.r;
    Object.assign(bs, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px`, marginTop: '0' });
    el.fBq.style.borderRadius = `${live.burger.radius}px`;
  } else Object.assign(bs, { left: `${G}px`, top: '50%', marginTop: '-21px' });
  // הסמל של שלושת הקווים יושב באמצע הכפתור
  const bw = el.fBurger.offsetWidth || 42;
  Object.assign(el.fBurgerSvg.style, { left: `${(bw - 26) / 2}px`, top: `${(bw - 26) / 2}px` });
  return burger;
}

export function layout(ctx, vw, vh) {
  const { el, TOOLS, SWS, burgerLines, CUR } = ctx;
  const mobile = vw <= 760;
  const live = measureLive();
  const H = live ? live.H : mobile ? 68 : 96;
  const G = mobile ? 20 : 40;
  Object.assign(el.frame.style, { width: `${vw}px`, height: `${vh}px` });
  // הקו התחתון של התפריט יושב מתחת לגובה שלו
  el.fHeader.style.height = `${H}px`;
  el.fHero.style.top = `${H + 1}px`;
  el.fHero.style.bottom = '-1px';
  const hw = vw;
  const hh = vh - H;
  const HT = H + 1;
  const base = { vw, vh, mobile, H, G, hw, hh, live };
  const burger = headerBlocks(ctx, base);
  const R = heroBlocks(ctx, base);
  for (const [k, n] of [['title', el.fTitle], ['ul', el.fUl], ['lead', el.fLead], ['btn', el.fBtn], ['btn', el.fBtnBg]]) sizeOf(n, R[k]);
  Object.assign(el.fBtn.style, { fontSize: R.btnFont, borderRadius: `${R.btnR}px` });
  el.fUl.style.transformOrigin = '100% 50%';

  // המסגרת בזמן הבנייה: מוקטנת באמצע, בין הפס העליון לסרגל הכלים
  const top0 = 48;
  const bottom0 = mobile ? 96 : 92;
  const s0 = Math.min((vw - (mobile ? 96 : 240)) / vw, (vh - top0 - bottom0 - 56) / vh);
  const fw = vw * s0;
  const fh = vh * s0;
  const fx = (vw - fw) / 2;
  const fy = top0 + (vh - top0 - bottom0 - fh) / 2 + 14;
  const ulLen = el.fUlP.getTotalLength();
  // התמונה של הפתיח: באתר היא ארוכה מהפתיח בגובה האזור שמתחתיו (--hero-extra), ולכן גם כאן,
  // כדי שהיא תיחתך בדיוק כמו בדף האמיתי. אם אין דף בית מתחת, לפי הערכים ב styles/tokens.css
  const photoH = live ? live.photo.h : hh + (mobile ? 180 : 260);
  const photoX = live ? live.photo.x : mobile ? 20 : 0;
  el.thumb.style.objectPosition = `${photoX}% 50%`;
  el.fFade.style.height = `${photoH}px`;
  const L = { vw, vh, mobile, burger, burgerIcon: 26, H, HT, G, hw, hh, R, s0, fx, fy, fw, fh, ulLen, btnR: R.btnR, photoH, photoX };
  ctx.L = L;
  el.fUlP.style.strokeDasharray = `${ulLen + 1} ${ulLen + 20}`;
  // הקו מתחת לכותרת, נקודה אחרי נקודה, בשביל היד שמותחת אותו
  {
    const ulW = R.ul.w;
    const ulH = R.ul.h;
    const k = Math.min(ulW / 300, ulH / 26);
    const ox = (ulW - 300 * k) / 2;
    const oy = (ulH - 26 * k) / 2;
    L.ulPts = [];
    for (let i = 0; i <= 40; i++) {
      const q = el.fUlP.getPointAtLength((ulLen * i) / 40);
      L.ulPts.push({ x: R.ul.x + ox + q.x * k, y: R.ul.y + oy + q.y * k });
    }
  }
  burgerLines.forEach((b) => {
    b.style.strokeDasharray = '17 40';
  });

  // סרגל הכלים מתחת למסגרת
  const dk = mobile ? { tw: 28, gap: 2, pad: 6, sw: 19, sg: 7 } : { tw: 32, gap: 4, pad: 6, sw: 22, sg: 10 };
  let x = dk.pad;
  const tl = {};
  for (const k of ['move', 'frame', 'rect', 'line', 'text']) {
    TOOLS[k].style.left = `${x}px`;
    tl[k] = x + dk.tw / 2;
    x += dk.tw + dk.gap;
  }
  x += 4;
  el.dv.style.left = `${x}px`;
  x += 1 + 8;
  const swc = {};
  for (const k of Object.keys(SWS)) {
    SWS[k].style.left = `${x}px`;
    swc[k] = x + dk.sw / 2;
    x += dk.sw + dk.sg;
  }
  const dw = x - dk.sg + dk.pad + 2;
  const dh = mobile ? 40 : 44;
  L.dock = { x: (vw - dw) / 2, y: fy + fh + (mobile ? 14 : 18), w: dw, h: dh };
  Object.assign(el.dock.style, { left: `${L.dock.x}px`, top: `${L.dock.y}px`, width: `${dw}px` });
  L.tool = {};
  for (const k in tl) L.tool[k] = ctx.toF(L.dock.x + tl[k] + 3, L.dock.y + dh / 2 + 4);
  L.sw = {};
  for (const k in swc) L.sw[k] = ctx.toF(L.dock.x + swc[k] + 2, L.dock.y + dh / 2 + 3);
  L.thumb = mobile ? { w: 200, h: 128 } : { w: 400, h: 240 };

  // מודדים כל טקסט שמוקלד וכל סמל שמצויר, בפיקסלים של המסגרת, כשהעולם בגודל של הבנייה
  const wt = el.world.style.transform;
  el.world.style.transform = `translate(${fx}px,${fy}px) scale(${s0})`;
  [el.fTitle, el.fLead, el.fUl, el.fBtn, el.fMk].forEach((n) => {
    n.style.transform = '';
  });
  const fRect = (n) => {
    const fr = el.frame.getBoundingClientRect();
    const k = el.frame.offsetWidth / (fr.width || 1);
    const r = n.getBoundingClientRect();
    return { x: (r.left - fr.left) * k, y: (r.top - fr.top) * k, w: r.width * k, h: r.height * k };
  };
  const M = {};
  L.M = M;
  for (const [k, n] of [['logo', el.fLogo], ['nav', el.fNav], ['title', el.fTitle], ['lead', el.fLead], ['label', el.fBtnT]]) {
    M[k] = { r: fRect(n), lines: textLines(n) };
  }
  M.mk = fRect(el.fMk);
  M.burger = fRect(el.fBurger);
  M.arr = fRect(el.fArr);
  // הטקסט של הכפתור והחץ שלו מוקלדים כשורה אחת, החץ אחרון
  {
    const lb = M.label;
    const ar = M.arr;
    const br = fRect(el.fBtn);
    const l = lb.lines[0];
    M.label = { r: br, lines: [{ x: ar.x - br.x - 2, y: lb.r.y - br.y + l.y, w: lb.r.x + l.x + l.w - ar.x + 2, h: l.h }] };
  }
  el.world.style.transform = wt;
  CUR.forEach((c) => {
    if (c.tag) c.tw = c.tag.offsetWidth || 40;
  });
  choreo(ctx);
}
