// העכבר (במחשב) והאצבע (בטלפון ובעמדה): איפה הם בכל שלב של ההדגמה.
// כל המיקומים בפיקסלים על המסך של המכשיר, כשהנקודה 0,0 היא הפינה השמאלית העליונה של המסך.
import { clamp, ease, lerp, seg as part } from '../../animation/math.js';
import { pointOnScreen } from './geometry.js';

// מאיפה העכבר מתחיל (באחוזים מהמסך): למטה בצד שמאל
const CURSOR_START = { x: 16, y: 80 };
// מאיפה האצבע מתחילה לזוז אם אין לחיצה קודמת
const FINGER_START = { x: 50, y: 70 };
// הרגע של הלחיצה בתוך שלב המעבר (0 עד 1): העכבר זז, לוחץ, ואז המסך מתחלף
export const MOVE = [0.05, 0.42];
export const PRESS = [0.42, 0.55];

// מכשיר מחשב מקבל עכבר, כל השאר אצבע
export const isComputer = (dev) => !!dev && (dev.mode === 'laptop' || dev.mode === 'monitor');

// לאיזה מכשיר שייך כל שלב
export const devOfSeg = (seg, lastKey) =>
  seg.dev || (seg.type === 'lead' || seg.type === 'morph' ? 'a' : lastKey);

// הגודל של העכבר לפי רוחב המסך
export const cursorSize = (sw) => clamp(sw * 0.03, 15, 28);

// מחשב מראש לכל שלב: איפה העכבר נח (rest), ובכל לחיצה מאיפה הוא יוצא (from) ולאן (pt).
// לחיצה באחוזים מכל התמונה הופכת לפיקסלים על המסך, אחרי שדף ארוך נגלל (scrollAt).
export function planPointer({ timeline, data, screens, fits, ratioOf, lastKey }) {
  const pos = {};
  ['a', 'b'].forEach((key) => {
    const dev = data[key];
    if (!dev) return;
    const { sw, sh } = screens[key];
    const start = isComputer(dev) ? CURSOR_START : FINGER_START;
    pos[key] = { x: (start.x / 100) * sw, y: (start.y / 100) * sh };
  });
  timeline.segs.forEach((seg) => {
    const key = devOfSeg(seg, lastKey);
    seg.rest = pos[key];
    if (seg.type !== 'change' || !seg.tap) return;
    const { sw, sh } = screens[seg.dev];
    const src = data[seg.dev].screens[seg.i].src;
    const fit = fits[seg.dev][seg.i];
    const ratio = ratioOf(src) || sh / sw;
    const scroll = fit === 'long' ? seg.scrollAt * Math.max(0, sw * ratio - sh) : 0;
    const p = pointOnScreen(fit, ratio, sw, sh, seg.tap.x, seg.tap.y, scroll);
    // הקצה של העכבר תמיד בתוך המסך
    seg.pt = { x: clamp(p.x, 1, sw - 1), y: clamp(p.y, 1, sh - 1) };
    seg.from = pos[seg.dev];
    pos[seg.dev] = seg.pt;
  });
}

// איפה העכבר או האצבע עכשיו. s: כמה התקדמנו בשלב (0 עד 1)
export function pointerAt(seg, s) {
  if (seg.type === 'change' && seg.tap && seg.pt) {
    const move = ease(part(s, MOVE[0], MOVE[1]));
    const press = part(s, PRESS[0], PRESS[1]);
    return {
      x: lerp(seg.from.x, seg.pt.x, move),
      y: lerp(seg.from.y, seg.pt.y, move),
      press,
      tapping: true,
      at: seg.pt,
    };
  }
  return seg.rest ? { ...seg.rest, press: 0, tapping: false, at: null } : null;
}
