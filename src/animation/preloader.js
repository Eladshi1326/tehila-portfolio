// טוען מראש את כל התמונות של האתר, לפי הרשימה ב preloadList.js.
// הקבוצה הראשונה (מסך הטעינה והפתיח) נטענת לבד, ורק אחריה כל השאר בתור,
// כמה תמונות במקביל, כדי שהתמונות החשובות לא יחכו מאחורי תמונות גדולות.
// תמונה שנכשלה נספרת כגמורה, כדי שמסך הטעינה אף פעם לא ייתקע.
import { loader as settings } from '../data/animations.js';
import { buildPreloadList } from './preloadList.js';

// כל התמונות שנטענו נשמרות כאן, כדי שהדפדפן ישאיר אותן בזיכרון
const kept = [];

let state = null;

// טוען תמונה אחת. ההבטחה תמיד מתקיימת: true אם נטענה, false אם נכשלה
function loadOne(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    kept.push(img);
    img.onload = () => {
      // מפענחים מראש כדי שהתמונה תופיע מיד כשצריך אותה
      if (img.decode) img.decode().then(() => resolve(true), () => resolve(true));
      else resolve(true);
    };
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

// מריץ רשימה של תמונות, לכל היותר limit במקביל, לפי הסדר
function runQueue(list, limit, onDone) {
  let index = 0;
  const worker = async () => {
    while (index < list.length) {
      const src = list[index++];
      onDone(await loadOne(src), src);
    }
  };
  return Promise.all(Array.from({ length: Math.min(limit, list.length) }, worker));
}

// מתחיל לטעון (פעם אחת בלבד, גם אם קוראים לזה שוב)
export function startPreload(pathname) {
  if (state) return state;
  const [first, ...rest] = buildPreloadList(pathname);
  const others = rest.flat();
  state = {
    firstTotal: first.length,
    firstDone: 0,
    restTotal: others.length,
    restDone: 0,
    failed: [],
    finished: false,
  };
  const count = (group) => (ok, src) => {
    state[group] += 1;
    if (!ok) state.failed.push(src);
  };
  const limit = settings.parallel || 6;
  runQueue(first, limit, count('firstDone'))
    .then(() => runQueue(others, limit, count('restDone')))
    .then(() => { state.finished = true; });
  return state;
}

// כמה מהטעינה הסתיים, מ 0 עד 1.
// לקבוצה הראשונה משקל גדול, כי השלבים של מסך הטעינה תלויים בה
export function preloadProgress() {
  if (!state) return 0;
  const w = settings.firstGroupWeight;
  const first = state.firstTotal ? state.firstDone / state.firstTotal : 1;
  const rest = state.restTotal ? state.restDone / state.restTotal : 1;
  return state.finished ? 1 : first * w + rest * (1 - w);
}

// מידע לבדיקות: כמה תמונות יש, כמה נטענו וכמה נכשלו
export function preloadStatus() {
  return state && { ...state, failed: [...state.failed], kept: kept.length };
}
