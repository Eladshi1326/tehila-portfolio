// מסלול של יד אחת: לאן היא זזה, מתי היא לוחצת, ואיזה כלי היא מחזיקה.
// כל פעולה שיוצרת משהו מקבלת פונקציה אחת g(p) שמחזירה גם איפה היד וגם את הצורה שנוצרה עד עכשיו,
// כך שהצורה תמיד גדלה מקצה החץ.
import { segFor, bezier } from '../timeline.js';

export const EDRAG = bezier(0.45, 0, 0.3, 1);
export const EMOVE = bezier(0.45, 0, 0.2, 1);
export const ETYPE = bezier(0.3, 0.1, 0.7, 0.9);

export class Lane {
  constructor(geo, k, t, p, ev, dock) {
    this.geo = geo;
    this.k = k;
    this.t = t;
    this.p = p;
    this.segs = [];
    this.clicks = [];
    this.holds = [];
    this.ev = ev;
    this.dock = dock;
    this.cur = null;
    this.start = t;
  }

  // כמה זמן לוקחת תנועה בין שתי נקודות (לפי המרחק על המסך)
  travel(q) {
    const { S, L } = this.geo;
    const a = S(this.p.x, this.p.y);
    const b = S(q.x, q.y);
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    const diag = Math.hypot(L.vw, L.vh);
    return 0.17 + 0.2 * Math.min(1, dist / (0.55 * diag));
  }

  to(q, d, bend = 0.1) {
    if (d === undefined) d = this.travel(q);
    this.segs.push({ t0: this.t, t1: this.t + d, a: this.p, b: q, bend });
    this.t += d;
    this.p = q;
    return this;
  }

  wait(d) {
    if (d > 0) {
      this.segs.push({ t0: this.t, t1: this.t + d, a: this.p, b: this.p, bend: 0 });
      this.t += d;
    }
    return this;
  }

  until(t) {
    return this.wait(t - this.t);
  }

  click() {
    this.clicks.push(this.t + 0.02);
    return this.wait(0.09);
  }

  // יוצאת בזמן כדי להגיע ל q בדיוק בזמן t (מחכה במקום שבו היא נמצאת)
  ready(q, t) {
    return this.until(t - this.travel(q) - 0.05);
  }

  // בוחרת כלי או צבע בסרגל: הוא נדלק כל עוד היד הזאת משתמשת בו
  tool(name, keep = false) {
    if (keep) {
      if (this.cur && this.cur.t1 === undefined) this.cur.t1 = this.t;
      this.cur = null;
    } else this.close();
    this.to(this.geo.L.tool[name]).click();
    this.cur = { kind: 'tool', name, t0: this.t - 0.11, k: this.k };
    this.dock.push(this.cur);
    return this;
  }

  color(name) {
    if (this.col) this.col.t1 = this.t;
    this.to(this.geo.L.sw[name]).click();
    this.col = { kind: 'sw', name, t0: this.t - 0.11, k: this.k };
    this.dock.push(this.col);
    return this;
  }

  close() {
    if (this.cur && this.cur.t1 === undefined) this.cur.t1 = this.t;
    if (this.col && this.col.t1 === undefined) this.col.t1 = this.t;
    this.cur = null;
    this.col = null;
    return this;
  }

  // לחיצה וגרירה (או קו בעט) לאורך g
  act(name, d, g, ease = EDRAG, extra = {}) {
    const q = g(0).pt;
    if (Math.hypot(q.x - this.p.x, q.y - this.p.y) * this.geo.L.s0 > 0.5) {
      this.to(q);
      this.wait(0.05);
    }
    this.holds.push([this.t, this.t + d]);
    this.ev[name] = Object.assign({ t0: this.t, t1: this.t + d, k: this.k, ease, g }, extra);
    this.segs.push({ t0: this.t, t1: this.t + d, g, ease });
    this.t += d;
    this.p = g(1).pt;
    return this.wait(0.08);
  }

  // לחיצה עם כלי הטקסט, ואז הטקסט מוקלד באותו מקום
  type(name, d, at) {
    this.to(at).click();
    this.ev[name] = { t0: this.t, t1: this.t + d, k: this.k, ease: ETYPE };
    return this.wait(d + 0.08);
  }

  // איפה היד בזמן t
  pos(t) {
    const s = this.segs;
    if (!s.length || t <= s[0].t0) return s.length ? s[0].a || this.p : this.p;
    for (const g of s) {
      if (t < g.t1) {
        if (g.g) return g.g(g.ease(segFor(t, g.t0, g.t1 - g.t0))).pt;
        const p = EMOVE(segFor(t, g.t0, g.t1 - g.t0));
        const dx = g.b.x - g.a.x;
        const dy = g.b.y - g.a.y;
        const bend = g.bend * Math.sin(Math.PI * p);
        return { x: g.a.x + dx * p - dy * bend, y: g.a.y + dy * p + dx * bend };
      }
    }
    return this.p;
  }

  // כמה היד לוחצת בזמן t (0 עד 1)
  press(t) {
    let v = 0;
    for (const c of this.clicks) v = Math.max(v, Math.sin(Math.PI * segFor(t, c - 0.06, 0.16)));
    for (const [a, b] of this.holds) v = Math.max(v, Math.min(segFor(t, a - 0.05, 0.05), 1 - segFor(t, b, 0.07)));
    return v;
  }
}
