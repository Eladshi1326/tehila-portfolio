// טעינת התמונות של האתר, לפי הרשימות ב preloadList.js.
// מסך הטעינה מחכה רק לקבוצות first ו home. כל שאר המסכים נטענים ברקע ברגע שהן מוכנות (גם בזמן שמסך הטעינה עוד רץ),
// בשקט, כמה תמונות במקביל, רק לזיכרון של הדפדפן ובלי לפענח אותן מראש
// (כדי שדפים ארוכים מאוד לא יתפסו זיכרון בטלפון).
// תמונה שנכשלה נספרת כגמורה, כדי ששום דבר אף פעם לא ייתקע.
import { loader as settings } from '../data/animations.js';
import { buildPreloadList } from './preloadList.js';

// כל תמונה שהתחלנו לטעון: מצב, התמונה עצמה (שומרים אותה כדי שהדפדפן לא יזרוק אותה) ומי מחכה לה
const images = new Map();
// מי מחכה לתמונה שעוד לא התחילה לרדת (היא בתור של הטעינה ברקע)
const waiters = new Map();

// הבטחה שמתקיימת כשהתמונה נטענה, בלי להתחיל לטעון אותה עכשיו
function whenLoaded(src) {
  const known = images.get(src);
  if (known) return known.promise;
  return new Promise((resolve) => waiters.set(src, [...(waiters.get(src) || []), resolve]));
}

// טוען תמונה אחת (פעם אחת בלבד). ההבטחה תמיד מתקיימת: true אם נטענה, false אם נכשלה.
// decode: לפענח מראש, רק לתמונות קטנות שמופיעות מיד
export function loadImage(src, decode = false) {
  const known = images.get(src);
  if (known) return known.promise;
  const entry = { status: 'loading' };
  entry.promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    entry.img = img;
    const done = (ok) => {
      entry.status = ok ? 'done' : 'error';
      resolve(ok);
    };
    img.onload = () => {
      if (decode && img.decode) img.decode().then(() => done(true), () => done(true));
      else done(true);
    };
    img.onerror = () => done(false);
    img.src = src;
    // תמונה שהדפדפן כבר מחזיק בזיכרון מוכנה מיד, בלי לחכות לאירוע
    if (!decode && img.complete && img.naturalWidth > 0) entry.status = 'done';
  });
  images.set(src, entry);
  const waiting = waiters.get(src);
  if (waiting) {
    waiters.delete(src);
    entry.promise.then((ok) => waiting.forEach((resolve) => resolve(ok)));
  }
  return entry.promise;
}

// האם התמונה כבר נטענה (או נכשלה, ואז אין למה לחכות). אם עוד לא התחילה, מתחילים לטעון אותה עכשיו
export function isLoaded(src) {
  loadImage(src);
  return images.get(src).status !== 'loading';
}

let state = null;

// מתחיל לטעון את מה שמסך הטעינה מחכה לו (פעם אחת בלבד, גם אם קוראים לזה שוב)
export function startPreload(pathname) {
  if (state) return state;
  const { first, home, background, heavy, starts } = buildPreloadList(pathname);
  state = {
    firstTotal: first.length,
    firstDone: 0,
    homeTotal: home.length + starts.length,
    homeDone: 0,
    failed: [],
    // המסכים הראשונים של ההדגמות בראש התור, ואחריהם כל השאר
    background: [...starts, ...background.filter((item) => !starts.some((s) => s.src === item.src))],
  };
  const count = (group) => (src) => (ok) => {
    state[group] += 1;
    if (!ok) state.failed.push(src);
  };
  // החלקים של מסך הטעינה קודם, ורק אחריהם כל השאר
  const firstDone = Promise.all(first.map((src) => loadImage(src, true).then(count('firstDone')(src))));
  // essentials: מה שרואים בדף הבית עצמו. הטעינה ברקע מתחילה מיד אחרי זה
  state.essentials = firstDone.then(() => Promise.all(
    home.map((src) => loadImage(src, !heavy.has(src)).then(count('homeDone')(src))),
  ));
  // ready: גם המסך הראשון של כל הדגמה נטען (מסך הטעינה מחכה לזה, עד הזמן המקסימלי שלו).
  // הם יורדים דרך התור של הטעינה ברקע, כמה במקביל, ולא כולם בבת אחת
  state.ready = Promise.all([
    state.essentials,
    ...starts.map(({ src }) => whenLoaded(src).then(count('homeDone')(src))),
  ]);
  // כל השאר מתחיל לרדת ברקע ברגע ש ready מתקיים (ראו startBackground), בלי לחכות לסוף מסך הטעינה
  startBackground(pathname);
  return state;
}

// כמה מהקבוצה הראשונה (מסך הטעינה והפתיח) נטען, מ 0 עד 1
export function firstProgress() {
  if (!state) return 0;
  return state.firstTotal ? state.firstDone / state.firstTotal : 1;
}

// כמה ממה שמסך הטעינה מחכה לו נטען, מ 0 עד 1.
// לקבוצה הראשונה משקל גדול, כי השלבים של מסך הטעינה תלויים בה
export function preloadProgress() {
  if (!state) return 0;
  const w = settings.firstGroupWeight;
  const home = state.homeTotal ? state.homeDone / state.homeTotal : 1;
  return firstProgress() * w + home * (1 - w);
}

// ההתקדמות שמוצגת כשמחכים: מתחילה מההתקדמות האמיתית וזוחלת לאט לכיוון ceiling, בלי להגיע אליו.
// ככה הפס תמיד זז, גם כשהטעינה נתקעת. real: ההתקדמות האמיתית (0 עד 1), elapsed: כמה זמן מחכים
export function creep(real, elapsed, time, ceiling = 0.97) {
  if (real >= 1) return 1;
  const top = Math.max(real, ceiling);
  return real + (top - real) * (1 - Math.exp(-elapsed / time));
}

// ---------- הטעינה ברקע ----------

let queue = null;
let running = 0;

// כמה המתנות של הדגמה פתוחות עכשיו (ראו show/ShowGate.jsx). בזמן שמחכים, הטעינה ברקע עוצרת
// כדי לא להתחרות במסכים שמחכים להם
let holds = 0;

export function holdBackground() {
  holds += 1;
  return () => {
    holds -= 1;
    pump();
  };
}

// מריץ את התור: לכל היותר כמה תמונות במקביל, לפי הסדר
function pump() {
  if (!queue || holds > 0) return;
  // בזמן מסך הטעינה יותר במקביל (אין עוד מה שמתחרה ברשת), ואחריו פחות
  const limit = document.documentElement.dataset.loading ? settings.loaderParallel || 6 : settings.backgroundParallel || 3;
  while (running < limit && queue.length) {
    const { src } = queue.shift();
    if (images.has(src)) continue;
    running += 1;
    loadImage(src).then(() => {
      running -= 1;
      pump();
    });
  }
}

// מתחיל לטעון ברקע את כל שאר המסכים (פעם אחת בלבד)
export function startBackground(pathname = window.location.pathname) {
  if (queue) return;
  const list = state ? state.background : buildPreloadList(pathname).background;
  queue = list.filter((item) => !images.has(item.src));
  if (pending) prioritizeProject(pending);
  watchTiles();
  // בחיבור איטי: מתחילים רק אחרי שמה שרואים בדף הבית נטען
  if (state) state.essentials.then(pump);
  else pump();
}

let pending = null;

// המסכים של פרויקט אחד עוברים לראש התור (כשמצביעים על הריבוע שלו או נכנסים לעמוד שלו).
// now: נכנסו לעמוד של הפרויקט, אז המסכים שלו מתחילים לרדת מיד, בלי לחכות לשום דבר אחר
export function prioritizeProject(id, now = false) {
  if (!id) return;
  if (!queue) {
    // הטעינה ברקע עוד לא התחילה: נזכרים בזה כשהיא תתחיל
    pending = id;
    return;
  }
  const mine = queue.filter((item) => item.project === id);
  if (!mine.length) return;
  queue = [...mine, ...queue.filter((item) => item.project !== id)];
  if (!state || now) pump();
  else state.essentials.then(pump);
}

// מצביעים על ריבוע של פרויקט בדף הבית או נוגעים בו: המסכים שלו נטענים ראשונים
let watching = false;
function watchTiles() {
  if (watching || typeof document === 'undefined') return;
  watching = true;
  const onPoint = (event) => {
    const tile = event.target.closest && event.target.closest('[data-tile]');
    if (tile) prioritizeProject(tile.dataset.tile);
  };
  document.addEventListener('pointerover', onPoint, { passive: true });
  document.addEventListener('touchstart', onPoint, { passive: true });
}

// מידע לבדיקות: כמה תמונות יש, כמה נטענו וכמה נכשלו
export function preloadStatus() {
  const all = [...images.values()];
  return {
    ...(state && {
      firstTotal: state.firstTotal,
      firstDone: state.firstDone,
      homeTotal: state.homeTotal,
      homeDone: state.homeDone,
      failed: [...state.failed],
    }),
    started: all.length,
    loaded: all.filter((e) => e.status === 'done').length,
    queued: queue ? queue.length : null,
    running,
  };
}

if (typeof window !== 'undefined') window.__preloadStatus = preloadStatus;
