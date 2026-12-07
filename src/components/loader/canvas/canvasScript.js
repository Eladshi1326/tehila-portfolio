// התסריט של הידיים: קודם בונים את דף הבית חלק אחרי חלק,
// ואחר כך, כל עוד האתר נטען, לולאה שבה בכל פעם יד נכנסת, מתקנת משהו קטן ויוצאת.
import { lerp, clamp, smooth, ease } from '../timeline.js';
import { Lane, EDRAG } from './lane.js';

const rectG = (x0, y0, x1, y1) => (p) => {
  const x = lerp(x0, x1, p);
  const y = lerp(y0, y1, p);
  return { pt: { x, y }, r: { x: Math.min(x0, x), y: Math.min(y0, y), w: Math.abs(x - x0), h: Math.abs(y - y0) } };
};
// הנקודה שבה מתחילים להקליד טקסט (בצד ימין של השורה הראשונה)
const startOf = (m) => {
  const l = m.lines[0];
  return { x: m.r.x + l.x + l.w + 1, y: m.r.y + l.y + l.h * 0.52 };
};

export function choreo(ctx) {
  const { L, toF, S, C } = ctx;
  const { vw, vh, mobile, H, HT, hw, hh, R, M } = L;
  ctx.EV = {};
  ctx.DOCKUSE = [];
  const EV = ctx.EV;
  const off = (sx, sy) => toF(sx, sy); // נקודה ממש מחוץ למסך
  const parkA = off(vw * 0.78, vh + 40);
  const parkB = off(vw * 0.3, vh + 40);
  const parkT = off(-110, vh * 0.5);
  L.parks = { a: parkA, b: parkB, t: off(-110, vh * 0.42) };
  const A = new Lane(ctx, 'a', 0.0, parkA, EV, ctx.DOCKUSE);
  const B = new Lane(ctx, 'b', 0.7, parkB, EV, ctx.DOCKUSE);
  const Tl = new Lane(ctx, 't', 1.2, parkT, EV, ctx.DOCKUSE);

  // 1. המסגרת: כלי המסגרת, וגרירה מהפינה הימנית העליונה לשמאלית התחתונה
  A.tool('frame').act('frame', 0.75, rectG(vw, 0, 0, vh));
  // 2. הבלוק של הפתיח: כלי המלבן והסגול הכהה, נגרר מתחת לתפריט עד למטה, ברגע שהמסגרת מוכנה
  const heroG = rectG(vw, HT, 0, vh);
  B.tool('rect').color('plum').ready(heroG(0).pt, EV.frame.t1 + 0.1).act('hero', 0.55, heroG).close();
  // 3. הפס העליון: כלי המלבן, נגרר לאורך החלק העליון של המסגרת (באותו זמן)
  A.tool('rect').act('header', 0.5, rectG(vw, 0, 0, H));
  // 4. תהילה מביאה את התמונה שלה מבחוץ, מניחה אותה בפינה של הפתיח ומותחת אותה עד שהיא ממלאת אותו
  const th = L.thumb;
  const dropAt = { x: th.w * 0.8, y: HT + th.h * 0.4 };
  Tl.until(EV.hero.t1 - 0.55);
  const tIn = Tl.t;
  Tl.holds.push([tIn, tIn + 0.65]);
  Tl.segs.push({ t0: tIn, t1: tIn + 0.65, a: Tl.p, b: dropAt, bend: -0.06 });
  Tl.t += 0.65;
  Tl.p = dropAt;
  EV.photoIn = { t0: tIn, t1: Tl.t, k: 't' };
  Tl.wait(0.1);
  const sn = 8 / L.s0;
  const snap = (v, to) => (Math.abs(v - to) < sn ? to : v);
  Tl.act('photo', 0.62, (p) => {
    const w = lerp(th.w, hw, p);
    const h = lerp(th.h, hh, p);
    const W = snap(w, hw);
    const Hh = snap(h, hh);
    return { pt: { x: w, y: HT + h }, r: { x: 0, y: HT, w: W, h: Hh }, snapR: W === hw, snapB: Hh === hh };
  }, EDRAG);
  // 5. ההצללה הסגולה מעל התמונה: התמונה עדיין בחורה, והיא לוחצת על הסגול הכהה
  Tl.color('plum');
  EV.fade = { t0: Tl.t - 0.1, t1: Tl.t + 0.4, k: 't' };
  // 6. הכותרת: כלי הטקסט והלבן, לחיצה על הפתיח והקלדה
  B.tool('text').color('white').to(toF(L.fx + L.fw + (mobile ? 24 : 60), S(0, startOf(M.title).y).y + 40))
    .ready(startOf(M.title), EV.fade.t0 + 0.12).type('title', 0.8, startOf(M.title));
  // 7. הכפתור: תהילה לוקחת את כלי המלבן והסגול וגוררת אותו נמוך בפתיח
  const bt = R.btn;
  const btnG = rectG(bt.x + bt.w, HT + bt.y, bt.x, HT + bt.y + bt.h);
  Tl.wait(0.12).tool('rect').color('purple').ready(btnG(0).pt, EV.title.t1 - 0.1).act('btn', 0.45, btnG).close();
  // 8. הטקסט והחץ של הכפתור: כלי הטקסט והלבן עוד ביד, אז הוא מוקלד מיד, והחץ אחרון
  B.ready(startOf(M.label), EV.btn.t1 + 0.05).type('label', 0.55, startOf(M.label));
  // 9. הפסקה: אותו כלי טקסט, בסגול הבהיר, מוקלדת בין הכותרת לכפתור
  B.color('light').type('lead', 0.8, startOf(M.lead)).close();
  // 10. הקו מתחת לכותרת: תהילה לוקחת את כלי הקו והלילך ומותחת אותו מימין לשמאל
  const ulG = (p) => {
    const q = p * 40;
    const i = Math.min(39, Math.floor(q));
    const f = q - i;
    const a = L.ulPts[i];
    const b = L.ulPts[i + 1];
    const pt = { x: a.x + (b.x - a.x) * f, y: HT + a.y + (b.y - a.y) * f };
    return { pt, r: { x: pt.x - 6, y: HT + R.ul.y, w: R.ul.x + R.ul.w - pt.x + 6, h: R.ul.h } };
  };
  Tl.tool('line').color('lav').act('ul', 0.55, ulG).close();
  // 11. התוכן של התפריט העליון
  if (!L.burger) {
    // השם והקישורים: כלי הטקסט, לחיצה והקלדה. ואז הקו מתחת ל"בית" בכלי הקו והסגול
    A.tool('text').type('logo', 0.45, startOf(M.logo)).type('nav', 0.6, startOf(M.nav));
    const y = M.mk.y + M.mk.h / 2;
    const x0 = M.mk.x + M.mk.w;
    const x1 = M.mk.x;
    A.color('purple').tool('line', true)
      .act('mark', 0.3, (p) => ({ pt: { x: lerp(x0, x1, p), y }, r: { x: lerp(x0, x1, p), y: M.mk.y, w: (x0 - x1) * p, h: M.mk.h } }))
      .close();
  } else {
    // כפתור התפריט: כלי המלבן עוד ביד, לילך רך, ריבוע קטן. השם, ואז שלושה קווים סגולים בעט
    const b = M.burger;
    A.color('soft').act('burger', 0.35, rectG(b.x + b.w, b.y, b.x, b.y + b.h));
    A.tool('text').type('logo', 0.45, startOf(M.logo));
    const k = L.burgerIcon / 24;
    const ox = b.x + (b.w - L.burgerIcon) / 2;
    const oy = b.y + (b.h - L.burgerIcon) / 2;
    const Q = (x, y) => ({ x: ox + x * k, y: oy + y * k });
    const st = [[Q(20, 7), Q(4, 7)], [Q(20, 12), Q(4, 12)], [Q(20, 17), Q(4, 17)]];
    A.tool('line').color('purple').act('blines', 0.6, (p) => {
      // שלושה קווים, העט מתרומם וחוזר ביניהם
      const q = p * 5;
      const i = Math.min(4, Math.floor(q));
      const f = q - i;
      let pt;
      if (i % 2 === 0) {
        const sg = st[i / 2];
        pt = { x: lerp(sg[0].x, sg[1].x, f), y: sg[0].y };
      } else {
        const a = st[(i - 1) / 2][1];
        const c = st[(i + 1) / 2][0];
        pt = { x: lerp(a.x, c.x, smooth(f)), y: lerp(a.y, c.y, smooth(f)) };
      }
      return { pt, r: b, lines: [0, 1, 2].map((j) => clamp(q - 2 * j)) };
    }, ease.lin).close();
  }
  // כולם יוצאים מהמסגרת
  A.to(parkA);
  B.to(parkB);
  Tl.to(L.parks.t);
  C.a.intro = A;
  C.b.intro = B;
  C.t.intro = Tl;
  ctx.LOOP_START = Math.max(A.t, B.t, Tl.t) + 0.05;
  loopChoreo(ctx);
}

// הלולאה: בכל פעם יד נכנסת, מתקנת דבר אחד, מחזירה אותו ויוצאת.
// אף פעם לא יותר משתי ידיים בתוך המסגרת. יד שאין לה מה לעשות מחכה מחוץ למסך.
// 0.0 עד 2.7  יד מזיזה את הכותרת מהשוליים וגוררת אותה חזרה עד שהיא נצמדת לקו העזר
// 1.4 עד 3.6  יד בוחרת את הכפתור, מנסה לילך בהיר יותר, וחוזרת לסגול
// 3.2 עד 5.8  תהילה מאריכה את הקו מתחת לכותרת ומחזירה אותו לרוחב שלו
// 4.8 עד 7.4  יד חותכת מחדש את התמונה ומשאירה אותה לחזור למקום
// 6.6 עד 8.9  יד מזיזה את הפסקה למטה וגוררת אותה חזרה לרווח שלה
function loopChoreo(ctx) {
  const { L, toF, S, C } = ctx;
  const { vw, vh, mobile, HT, hw, hh, R } = L;
  ctx.LEV = {};
  ctx.LDOCK = [];
  const LEV = ctx.LEV;
  const off = (sx, sy) => toF(sx, sy);
  const pa = L.parks.a;
  const pb = L.parks.b;
  const pt = L.parks.t;
  const A = new Lane(ctx, 'a', 0, pa, LEV, ctx.LDOCK);
  const B = new Lane(ctx, 'b', 0, pb, LEV, ctx.LDOCK);
  const Tl = new Lane(ctx, 't', 0, pt, LEV, ctx.LDOCK);
  const D = mobile ? 22 : 64;
  const DY = mobile ? 8 : 16;
  // הכותרת זזה
  const G1 = { x: R.title.x + R.title.w * 0.62, y: HT + R.title.y + R.title.h * 0.3 };
  const inA = off(vw + 40, S(0, G1.y).y);
  A.p = inA;
  A.wait(0.05).to(G1, 0.6, 0.08).click();
  A.act('titleOut', 0.55, (p) => ({ pt: { x: G1.x - D * p, y: G1.y + DY * p } })).wait(0.35);
  A.act('titleBack', 0.5, (p) => ({ pt: { x: G1.x - D * (1 - p), y: G1.y + DY * (1 - p) } })).wait(0.1).to(inA, 0.55, -0.08);
  // הצבע של הכפתור
  const BT = { x: R.btn.x + R.btn.w * (mobile ? 0.8 : 0.3), y: HT + R.btn.y + R.btn.h * 0.5 };
  B.wait(1.4).to(BT, 0.6, 0.1).click();
  LEV.btnSel = { t0: B.t - 0.11, t1: 0, k: 'b' };
  B.color('lav');
  LEV.btnUp = { t0: B.t - 0.1, t1: B.t + 0.25, k: 'b' };
  B.wait(0.35);
  B.color('purple');
  LEV.btnDown = { t0: B.t - 0.1, t1: B.t + 0.25, k: 'b' };
  LEV.btnSel.t1 = B.t + 0.2;
  B.wait(0.1).close().to(off(vw * 0.3, vh + 40), 0.45);
  // הקו מתחת לכותרת
  const ulEnd = L.ulPts[40];
  const UL = { x: ulEnd.x, y: HT + ulEnd.y };
  const D2 = R.ul.w * 0.24;
  L.D2 = D2;
  const inT = off(-110, S(0, UL.y).y);
  Tl.p = inT;
  Tl.wait(3.2).to(UL, 0.62, 0.1).wait(0.05);
  Tl.act('ulOut', 0.55, (p) => ({ pt: { x: UL.x - D2 * p, y: UL.y } })).wait(0.35);
  Tl.act('ulBack', 0.45, (p) => ({ pt: { x: UL.x - D2 * (1 - p), y: UL.y } })).wait(0.05).to(inT, 0.55, -0.1);
  // החיתוך של התמונה
  const IP = mobile ? { x: hw * 0.3, y: HT + hh * 0.16 } : { x: hw * 0.2, y: HT + hh * 0.48 };
  const PX = mobile ? 60 : 120;
  const PY = mobile ? 6 : 14;
  const inA2 = mobile ? off(-60, S(0, IP.y).y + 30) : off(vw * 0.12, vh + 40);
  A.until(4.8);
  A.p = inA2;
  A.segs.push({ t0: A.t, t1: A.t, a: inA2, b: inA2, bend: 0 });
  A.to(IP, 0.6, 0.1).wait(0.05).act('panOut', 0.55, (p) => ({ pt: { x: IP.x - PX * p, y: IP.y + PY * p } })).wait(0.25);
  A.act('panBack', 0.45, (p) => ({ pt: { x: IP.x - PX * (1 - p), y: IP.y + PY * (1 - p) } })).wait(0.05).to(inA2, 0.55, -0.1).to(pa, 0.01);
  // הרווח של הפסקה
  const LP = { x: R.lead.x + R.lead.w * (mobile ? 0.3 : 0.34), y: HT + R.lead.y + R.lead.h * 0.42 };
  const LD = mobile ? 6 : 12;
  const inB = off(vw * 0.62, vh + 40);
  B.until(6.6);
  B.p = inB;
  B.segs.push({ t0: B.t, t1: B.t, a: inB, b: inB, bend: 0 });
  B.to(LP, 0.62, 0.1).wait(0.05).act('leadOut', 0.4, (p) => ({ pt: { x: LP.x, y: LP.y + LD * p } })).wait(0.3);
  B.act('leadBack', 0.38, (p) => ({ pt: { x: LP.x, y: LP.y + LD * (1 - p) } })).wait(0.05).to(inB, 0.5, -0.1).to(pb, 0.01);
  Tl.to(pt, 0.01);
  C.a.loop = A;
  C.b.loop = B;
  C.t.loop = Tl;
}
