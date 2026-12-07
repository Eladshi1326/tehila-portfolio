// בונה את ציר הזמן של ההדגמה: רשימת שלבים, ולכל שלב כמה גלילה הוא לוקח.
// הגלילה נמדדת ביחידות של גובה מסך (1 זה גלילה של מסך אחד).
import { show as settings } from '../../data/animations.js';
import { clamp } from '../../animation/math.js';

// איך תמונה יושבת במסך: 'long' נגללת, 'cover' ממלאת, 'top' קצרה ויושבת למעלה
// wide: מסך של מחשב או עמדה. שם רואים תמיד את כל הרוחב של התמונה ולא חותכים בצדדים,
// אז תמונה שנמוכה מהמסך יושבת למעלה לפי הרוחב, ומתחתיה ממשיך הצבע שלה
export function fitOf(ratio, sw, sh, wide = false) {
  if (!ratio || !sw || !sh) return wide ? 'top' : 'cover';
  const r = (sw * ratio) / sh;
  if (r > 1.08) return 'long';
  if (r >= (wide ? 1 : 0.86)) return 'cover';
  return 'top';
}

// כמה גלילה לוקח לגלול בדף ארוך, לפי המרחק בפועל (במסכים). גלילה קצרה לוקחת פחות
function scrollWeight(screensAway) {
  return clamp(screensAway * settings.scrollPerScreen, settings.scrollMin, settings.scrollMax);
}

// בדף ארוך: לאיזה מקום (0 למעלה, 1 למטה) צריך לגלול כדי שהלחיצה תהיה בתוך המסך.
// tap.y הוא באחוזים מכל הדף. הנקודה יושבת קצת מעל אמצע המסך.
export function tapScroll(ratio, sw, sh, tap) {
  const extra = sw * ratio - sh;
  if (!tap || extra <= 0) return 1;
  const y = (tap.y / 100) * sw * ratio;
  return clamp((y - sh * settings.tapView) / extra);
}

// data: מה שחזר מ getShow. ratioOf: גובה חלקי רוחב של כל תמונה. screens: גודל המסך של כל מכשיר
// panWeight: כמה גלילה לוקח לעבור על רשת המסכים בסוף, כשהיא גבוהה מהמסך (0 אם היא נכנסת)
export function buildTimeline(data, ratioOf, screens, panWeight = 0) {
  const segs = [];
  // כל שלב מתקצר לפי האורך הכללי של ההדגמה (settings.length), ולפי הקיצור של הפרויקט עצמו (lengthScale)
  const scale = (settings.length ?? 1) * (data.lengthScale ?? 1);
  const add = (seg, w) => segs.push({ ...seg, w: w * scale });

  // איפה כל מכשיר נשאר בדף האחרון שלו (0 למעלה, 1 למטה), בשביל המעבר לטלפון ובשביל הסוף
  const ends = {};

  const addDevice = (dev, key) => {
    const { sw, sh } = screens[key];
    // במחשב: גוללים רק עד שהלחיצה נראית ולא חוזרים למעלה. בטלפון ובעמדה: כל הדף ואז חזרה
    const toTap = !!settings.scrollToTap?.[dev.mode];
    // הצצה (show.peek): כמה מסכים יורדים בכל דף לפני שחוזרים למעלה אל הלחיצה. 0 זה בלי הצצה
    const peek = Math.max(0, data.peek?.[dev.mode] || 0);
    dev.screens.forEach((screen, i) => {
      const ratio = ratioOf(screen.src);
      const long = fitOf(ratio, sw, sh) === 'long';
      const hasNext = i < dev.screens.length - 1;
      const tap = hasNext ? dev.taps?.[i] || null : null;
      const extra = long ? sw * ratio - sh : 0;
      // האם הלחיצה כבר נראית במסך הראשון של הדף (למשל בתפריט שלמעלה)
      const tapOnTop = long && tap && (tap.y / 100) * sw * ratio <= sh * settings.tapVisible;
      // מאיפה עד איפה הדף נגלל לפני המעבר (0 למעלה, 1 למטה)
      let scrollAt = long ? 1 : 0;

      if (long && peek > 0 && (!tap || tapOnTop)) {
        // הצצה: הדף יורד קצת כדי להראות שיש בו תוכן, ואם יש לחיצה למעלה הוא חוזר למעלה אליה.
        // דף בלי לחיצה (האחרון במכשיר) יורד ונשאר שם
        const to = clamp((peek * sh) / extra);
        add({ type: 'view', dev: key, i, long: true, to }, scrollWeight((to * extra) / sh));
        scrollAt = to;
        if (tap) {
          // החזרה למעלה באותו קצב קבוע של הירידה (בלי האצה באמצע), כדי שלא תרגיש כמו קפיצה
          add({ type: 'seek', dev: key, i, from: to, to: 0, linear: true }, scrollWeight((to * extra) / sh));
          scrollAt = 0;
        }
      } else if (long && tap && (toTap || peek > 0)) {
        // הלחיצה כבר נראית במסך הראשון: לא גוללים בכלל, רק עצירה קצרה ולחיצה
        scrollAt = tapOnTop ? 0 : tapScroll(ratio, sw, sh, tap);
        const away = (scrollAt * extra) / sh;
        if (away > 0.02) add({ type: 'view', dev: key, i, long: true, to: scrollAt }, scrollWeight(away));
        else {
          scrollAt = 0;
          add({ type: 'view', dev: key, i, long: false }, settings.hold);
        }
      } else if (long) {
        add({ type: 'view', dev: key, i, long: true, to: 1 }, scrollWeight(extra / sh));
      } else {
        add({ type: 'view', dev: key, i, long: false }, settings.hold);
      }

      if (!hasNext) {
        ends[key] = long ? scrollAt : 0;
        return;
      }
      // בטלפון ובעמדה: לפני לחיצה בדף ארוך גוללים בחזרה עד שהמקום של הלחיצה נראה במסך
      if (long && tap && !toTap && peek <= 0) {
        const to = tapScroll(ratio, sw, sh, tap);
        const screensAway = ((1 - to) * extra) / sh;
        // אם הלחיצה כבר כמעט במקום, לא גוללים בכלל (וגם לא קופצים)
        if (screensAway > 0.02) {
          const w = clamp(screensAway * settings.seekPerScreen, settings.seekMin, settings.seekMax);
          add({ type: 'seek', dev: key, i, from: 1, to }, w);
          scrollAt = to;
        }
      }
      const w = tap ? settings.tap : key === 'a' && data.b ? settings.pageChange : settings.swipe;
      add({ type: 'change', dev: key, i, tap: tap || null, scrollAt }, w);
    });
  };

  // ההתחלה: המכשיר כבר במקום עם המסך הראשון, רגע קצר לפני שמשהו זז
  add({ type: 'lead' }, settings.lead);
  addDevice(data.a, 'a');
  if (data.b) {
    add({ type: 'morph' }, settings.morph);
    addDevice(data.b, 'b');
  }
  if (data.finale) add({ type: 'finale' }, settings.finale);
  if (data.pair) add({ type: 'pair' }, settings.pair);
  if (data.finale && panWeight > 0) add({ type: 'pan' }, panWeight);
  add({ type: 'tail' }, settings.tail);

  let start = 0;
  segs.forEach((seg) => {
    seg.start = start;
    start += seg.w;
    seg.end = start;
  });
  return { segs, total: start, ends };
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
