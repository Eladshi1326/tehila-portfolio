// מצייר את קיר המסכים בזמן t: העמודות, המצלמה (נטויה ונעה בזמן הטעינה, ישרה וצוללת כשהאתר מוכן),
// השכבה של המסך שלה בסוף, והטעינה.
import { clamp, lerp, segTo, bezier } from '../timeline.js';
import { trackY } from './wallMotion.js';
import s from './InfiniteWall.module.css';

const easeCam = bezier(0.65, 0, 0.35, 1);
const easeDive = bezier(0.76, 0, 0.2, 1);
const easeUi = bezier(0.22, 1, 0.36, 1);

// המספר כפי שהעיצוב המקורי מציג אותו: זוחל לכיוון 92
export const pLoop = (t) => 92 * (1 - Math.exp(-Math.max(0, t - 0.15) / 1.3));

export function render(w, t) {
  const { cols, target, vw, vh, portrait, el } = w;
  const f = w.readyAt === null ? -1 : t - w.readyAt;

  // ---- העמודות גוללות בלי סוף (כל מסך מופיע כשהתמונה שלו מוכנה, ראו infiniteWall.js)
  for (const c of cols) c.intro = 1;
  for (const c of cols) c.track.style.transform = `translate3d(0,${trackY(w, c, t).toFixed(2)}px,0)`;

  // ---- המצלמה: נטויה ונעה בזמן הטעינה, ישרה וצוללת כשהאתר מוכן
  const flat = f < 0 ? 0 : easeCam(segTo(f, 0, w.D_FIN));
  const dive = f < 0 ? 0 : easeDive(segTo(f, w.DIVE_A, w.DIVE_B));
  // ההתרחקות בהתחלה: מקרוב על המסך של תהילה (0) עד המרחק הרגיל (1), לפי כמה מהתמונות כבר מוכנות.
  // מקרוב הקיר כמעט ישר ובמרכז, וככל שמתרחקים הוא נוטה ונע כרגיל
  const zoom = easeCam(clamp(w.zoom ?? 1));
  const tilt = (1 - flat) * lerp(0.3, 1, zoom);
  const sway = (1 - flat) * zoom;
  const sw1 = Math.sin(t * 0.42);
  const sw2 = Math.sin(t * 0.29 + 1.1);
  const z = 0;
  // w.tiltX: כמה הקיר נוטה לאחור (באנדרואיד פחות, כדי שפחות מהקיר ייכנס למסך ויעמיס על הכרטיס הגרפי)
  const ax = (w.tiltX ?? 54) * tilt + 2.2 * sw2 * sway;
  const az = (portrait ? -16 : -21) * tilt + 1.6 * sw1 * sway;
  const ay = (portrait ? 6 : 9) * tilt + 1.4 * sw2 * sway;
  const panX = ((portrait ? 90 : 240) + 30 * sw1) * (1 - flat) * zoom;
  const panY = (-320 + 26 * sw2) * (1 - flat) * zoom;
  const cw = target.w;
  const ch = target.cardH;
  const sEnd = Math.max(vw / cw, vh / ch);
  const s0 = w.baseScale * lerp(0.92, 1, flat) * lerp(w.closeScale ?? 1, 1, zoom);
  const sc = Math.exp(lerp(Math.log(s0), Math.log(sEnd), dive));
  // נוחתים כשהחלק העליון של הדף שלה בחלק העליון של המסך
  const fy = lerp(0, -ch / 2 + vh / (2 * sEnd), dive);
  el.cam.style.transform = `translate3d(0,0,${z.toFixed(1)}px) rotateX(${ax.toFixed(3)}deg) rotateY(${ay.toFixed(3)}deg) rotateZ(${az.toFixed(3)}deg) scale(${sc.toFixed(5)}) translate3d(${(-w.focusX + panX).toFixed(2)}px,${(-fy + panY).toFixed(2)}px,0)`;

  const depth = f < 0 ? 1 : 1 - easeCam(segTo(f, 0, w.D_FIN));
  el.dof.style.opacity = depth.toFixed(3);
  el.dof.style.visibility = depth > 0.002 ? 'visible' : 'hidden';
  el.fog.style.opacity = ((0.25 + 0.75 * depth) * (1 - dive)).toFixed(3);
  el.vig.style.opacity = (1 - dive).toFixed(3);

  if (w.fin && w.fin.ov) w.fin.ov.style.opacity = easeCam(segTo(f, 0, 0.4)).toFixed(3);
  const dim = f < 0 ? 0 : easeCam(segTo(f, 0.3, 1.7));
  for (const c of cols) c.col.style.opacity = (c.intro * (c.isT ? 1 : 1 - dim * Math.min(0.75, 0.35 + c.dist * 0.12))).toFixed(3);
  const r = 1 - (f < 0 ? 0 : easeCam(segTo(f, w.DIVE_A + 0.9, w.DIVE_B)));
  const rad = (portrait ? 16 : 7) * r;

  // ברגע שהקיר ישר ועומד, המסך שלה עובר לשכבה רגילה שמצוירת מחדש בכל גודל,
  // ובתוכה מופיע עותק של הדף האמיתי, שבסוף ממלא את המסך בגודל המדויק שלו
  const done = f >= w.FIN_END;
  if (f >= w.D_FIN) {
    el.final.style.visibility = 'visible';
    const ww = cw * sc;
    const hh = ch * sc;
    const left = vw / 2 - ww / 2;
    const top = vh / 2 + (-ch / 2 - fy) * sc;
    el.final.style.width = `${ww.toFixed(2)}px`;
    el.final.style.height = `${hh.toFixed(2)}px`;
    el.final.style.transform = `translate(${left.toFixed(2)}px,${top.toFixed(2)}px)`;
    el.final.style.borderRadius = `${(rad * sc).toFixed(2)}px`;
    if (w.shot) {
      const box = w.shot.box.style;
      box.transform = done ? 'none' : `scale(${(ww / vw).toFixed(5)})`;
      // המסך שלה בקיר כבר מציג את אותו עותק של הדף, אז העותק בגודל מלא מופיע מיד, בלי מעבר שרואים בו הבדל
      box.opacity = '1';
    }
  } else el.final.style.visibility = 'hidden';
  el.final.classList.toggle(s.done, done);

  // באנדרואיד: ברגע שהקיר ישר, המסך שלה כבר בשכבה נפרדת (final) בדיוק באותו מקום, ולכן הקיר עצמו נעלם בפייד קצר.
  // כך בצלילה הדפדפן מגדיל רק תמונה אחת, ולא את כל הקיר (שבאנדרואיד ממלא את הזיכרון הגרפי ומתחיל להבהב)
  if (w.android) {
    const wallOp = f < w.D_FIN ? 1 : 1 - easeCam(clamp((f - w.D_FIN) / 0.3));
    el.cam.style.opacity = wallOp.toFixed(3);
    el.cam.style.visibility = wallOp > 0.001 ? 'visible' : 'hidden';
  }

  // ---- השם והטעינה
  let p = w.loopP(t);
  if (f >= 0) p = w.pR + (100 - w.pR) * easeUi(clamp(f / w.finishCount));
  const pct = f >= 0 && p > 99.5 ? 100 : Math.floor(p);
  el.fill.style.transform = `scaleX(${(p / 100).toFixed(4)})`;
  el.num.style.right = `${p}%`;
  if (pct !== w.lastPct) {
    el.num.firstChild.nodeValue = String(pct);
    w.lastPct = pct;
  }
  const uiIn = easeUi(segTo(t, 0.15, 1.05));
  el.brand.style.transform = `translate3d(0,${((1 - uiIn) * 110).toFixed(1)}%,0)`;
  el.meta.style.transform = el.brand.style.transform;
  el.rail.style.transform = `scaleX(${uiIn.toFixed(4)})`;
  el.lbl.style.opacity = uiIn.toFixed(3);
  el.num.style.opacity = el.lbl.style.opacity;
  const uiOut = f < 0 ? 0 : easeUi(segTo(f, 1.05, 1.7));
  el.ui.style.opacity = (1 - uiOut).toFixed(3);
  el.ui.style.transform = `translate3d(0,${(uiOut * 8).toFixed(2)}px,0)`;
}
