// בונה את ציר הזמן של ההדגמה: רשימת שלבים, ולכל שלב כמה גלילה הוא לוקח.
// הגלילה נמדדת ביחידות של גובה מסך (1 זה גלילה של מסך אחד).
import { show as settings } from '../../data/animations.js';
import { clamp } from '../../animation/math.js';

// איך תמונה יושבת במסך: 'long' נגללת, 'cover' ממלאת, 'top' קצרה ויושבת למעלה
export function fitOf(ratio, sw, sh) {
  if (!ratio || !sw || !sh) return 'cover';
  const r = (sw * ratio) / sh;
  if (r > 1.08) return 'long';
  if (r > 0.86) return 'cover';
  return 'top';
}

// כמה גלילה לוקח לעבור על דף ארוך
function scrollWeight(ratio, sw, sh) {
  const extra = (sw * ratio) / sh - 1;
  return clamp(extra * settings.scrollPerScreen, settings.scrollMin, settings.scrollMax);
}

// data: מה שחזר מ getShow. ratioOf: גובה חלקי רוחב של כל תמונה. screens: גודל המסך של כל מכשיר
export function buildTimeline(data, ratioOf, screens) {
  const segs = [];
  const add = (seg, w) => segs.push({ ...seg, w });

  const addDevice = (dev, key, pointer) => {
    const { sw, sh } = screens[key];
    dev.screens.forEach((screen, i) => {
      const ratio = ratioOf(screen.src);
      if (fitOf(ratio, sw, sh) === 'long') add({ type: 'view', dev: key, i, long: true }, scrollWeight(ratio, sw, sh));
      else add({ type: 'view', dev: key, i, long: false }, settings.hold);
      if (i < dev.screens.length - 1) {
        const tap = pointer ? dev.taps?.[i] : null;
        const w = tap ? settings.tap : key === 'a' && data.b ? settings.pageChange : settings.swipe;
        add({ type: 'change', dev: key, i, tap: tap || null }, w);
      }
    });
  };

  add({ type: 'enter' }, settings.enter);
  addDevice(data.a, 'a', !data.b);
  if (data.b) {
    add({ type: 'morph' }, settings.morph);
    addDevice(data.b, 'b', true);
  }
  if (data.finale) add({ type: 'finale' }, settings.finale);
  add({ type: 'tail' }, settings.tail);

  let start = 0;
  segs.forEach((seg) => {
    seg.start = start;
    start += seg.w;
    seg.end = start;
  });
  return { segs, total: start };
}

// מוצא באיזה שלב אנחנו לפי הגלילה, וכמה התקדמנו בתוכו (0 עד 1)
export function locate(timeline, pos) {
  const { segs } = timeline;
  for (let k = 0; k < segs.length; k += 1) {
    const seg = segs[k];
    if (pos < seg.end || k === segs.length - 1) {
      return { k, seg, s: clamp((pos - seg.start) / seg.w) };
    }
  }
  return { k: 0, seg: segs[0], s: 0 };
}
