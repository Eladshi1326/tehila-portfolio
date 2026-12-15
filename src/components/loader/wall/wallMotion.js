// התנועה של העמודות בקיר: גלילה בלי סוף, ואחרי שהאתר מוכן האטה עד עצירה,
// כשהעמודה של תהילה נעצרת בדיוק עם המסך שלה באמצע.
import { loader as settings } from '../../../data/animations.js';
import { clamp } from '../timeline.js';
import { WALL } from '../concept.js';
import { COVER } from './wallBuild.js';
import s from './InfiniteWall.module.css';

const HIDE = 0.1; // מסך שנמצא מעל החלק הזה של המסך יושב עמוק בערפל ובטשטוש

const mod = (a, n) => ((a % n) + n) % n;
// האטה ממהירות שיוט עד עצירה
const gDec = (u) => (1 - Math.pow(1 - u, 3)) / 3;
// הגלילה אל המסך שלה: ממהירות השיוט עד עצירה, בדיוק D פיקסלים בזמן T
const hLand = (u, v0, T, D) => v0 * T * (u * u * u - 2 * u * u + u) + D * (3 * u * u - 2 * u * u * u);

// זמן התנועה של הקיר: בהתחלה, כשהמצלמה קרובה, הקיר זז לאט, ומאיץ עד הקצב הרגיל ככל שהיא מתרחקת
// (w.tau נצבר בכל פריים, ראו infiniteWall.js). מהרגע שהאתר מוכן הוא רץ כרגיל
const motion = (w, t) => (w.readyAt === null || t <= w.readyAt ? w.tau : w.tauR + (t - w.readyAt));

export function colOff(w, c, t) {
  let off;
  if (w.readyAt === null || t <= w.readyAt || (c.isT && !w.fin)) off = c.off0 + c.dir * c.speed * motion(w, t);
  else if (c.isT) {
    const u = clamp((t - w.readyAt) / w.fin.T);
    off = c.off0 + c.dir * c.speed * w.tauR + c.dir * hLand(u, c.speed, w.fin.T, w.fin.D);
  } else {
    const u = clamp((t - w.readyAt) / w.D_FIN);
    off = c.off0 + c.dir * c.speed * w.tauR + c.dir * c.speed * w.D_FIN * gDec(u);
  }
  return off;
}

export function trackY(w, c, t) {
  // העמודה שלה מפסיקה לחזור על עצמה ברגע שהאתר מוכן, כדי שהמסך שהיא נוחתת עליו יישאר במקומו
  if (c.isT && w.fin && w.readyAt !== null && t > w.readyAt) return colOff(w, c, t) - w.fin.wR * c.period - c.period - COVER;
  return mod(colOff(w, c, t), c.period) - c.period - COVER;
}

export function unplant(w) {
  if (w.fin && w.fin.ov) w.fin.ov.remove();
}

// בוחר את המסך שהאתר שלה נוחת עליו: הקרוב ביותר לפנים שכבר שלה, או מסך שיושב עמוק בערפל
// ויכול להפוך לשלה בשקט. ואז קובע כמה זמן לוקחת הגלילה אליו
export function computeFin(w) {
  unplant(w);
  w.fin = null;
  if (w.readyAt === null) return;
  const c = w.target;
  const P = c.period;
  const v0 = c.speed;
  const tLand = settings.wall.landMax / 1000;
  const tMin = settings.wall.landMin / 1000;
  const offR = colOff(w, c, w.readyAt);
  const wR = Math.floor(offR / P);
  const tyR = offR - wR * P - P - COVER; // המקום של העמודה ברגע שהאתר מוכן, בלי לחזור על עצמה מכאן
  const Dmin = (v0 * tMin) / 3;
  const ahead = c.cards.map((k) => ({ k, D: -(k.top + k.h / 2 + tyR) })).filter((a) => a.D >= Dmin).sort((a, b) => a.D - b.D);
  let pick = null;
  for (const a of ahead) {
    if (a.k.own) {
      pick = a;
      break;
    }
    const r = a.k.el.getBoundingClientRect();
    const hidden = r.bottom < w.vh * HIDE || r.top > w.vh || r.right < 0 || r.left > w.vw;
    if (hidden) {
      // מסך שלה שנמצא ממש אחריו נוחת באותה טבעיות ולא צריך שום שינוי
      const near = ahead.find((b) => b.k.own && b.D > a.D && b.D - a.D < 1.5 * (a.k.h + 22));
      pick = near || a;
      break;
    }
  }
  if (!pick) pick = ahead[0];
  const D = pick.D;
  const T = Math.min(tLand, (3 * D) / v0);
  w.fin = { offR, wR, D, T, card: pick.k, plant: !pick.k.own };
  if (w.fin.plant) {
    // המסך שהקיר נוחת עליו הופך לאתר שלה: עותק חי של הדף האמיתי, בדיוק כמו במסך שלה בקיר וכמו העותק
    // בגודל מלא שמחליף אותו בצלילה. (פעם הודבקה כאן תמונה קבועה של האתר, שצולמה במסך בגובה אחר,
    // ולכן בטלפון הכותרת ישבה נמוך יותר, הכפתור נחתך, והדף קפץ ברגע שהעותק האמיתי החליף אותה)
    const copy = w.ownCopy ? w.ownCopy(w.vw, w.vh) : null;
    let ov;
    if (copy) {
      ov = copy.box;
      ov.dataset.planted = '';
      ov.style.transform = `scale(${(c.w / w.vw).toFixed(5)})`;
      ov.style.opacity = '0';
      ov.style.willChange = 'opacity';
    } else {
      // רק אם אי אפשר ליצור עותק של הדף: התמונה הקבועה
      ov = document.createElement('img');
      ov.src = WALL.src(c.own);
      ov.alt = '';
      ov.className = s.plant;
      ov.style.cssText = 'position:absolute;left:0;top:0;opacity:0';
    }
    pick.k.el.appendChild(ov);
    w.fin.ov = ov;
  }
  w.D_FIN = Math.max(1.25, T);
  w.DIVE_A = w.D_FIN - 0.25;
  w.DIVE_B = w.DIVE_A + settings.wall.diveDuration / 1000;
  w.FIN_END = w.DIVE_B;
}
