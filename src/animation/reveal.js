// המנוע של ההופעה בגלילה, בשני הכיוונים (ההגדרות ב data/animations.js, העיצוב ב styles/animations.css).
// חלק מופיע כשרואים מספיק ממנו (15%), ונעלם רק אחרי שהוא יצא מהמסך לגמרי.
// הפער בין שני המצבים מונע הבהוב בקצה המסך, וחלק שקוראים אותו אף פעם לא חצי שקוף.
// כשהוא נעלם הוא נזכר מאיזה צד יצא, כדי לחזור מאותו צד: מלמטה כשגוללים למטה, מלמעלה כשגוללים למעלה.
// צופה אחד (IntersectionObserver) לכל הדף, בלי שום חישוב בכל פריים של גלילה.
import { reveal as settings } from '../data/animations.js';

const records = new Map();
let observer = null;

// נקודות הבדיקה: כל 5% מהחלק
const thresholds = Array.from({ length: 21 }, (_, i) => i / 20);

// בזמן מסך הטעינה או מעבר בין ריבוע לעמוד: חלקים במסך מופיעים מיד, בלי תנועה,
// כדי שהתמונה בסוף מסך הטעינה ובסוף המעבר תהיה זהה לעמוד
const locked = () => Boolean(document.documentElement.dataset.loading);

// שינוי מצב בלי מעבר: הדפדפן מצייר את המצב החדש מיד
function setInstant(el, apply) {
  el.dataset.revealInstant = '';
  apply();
  void el.offsetWidth;
  delete el.dataset.revealInstant;
}

// will-change רק בזמן התנועה עצמה
function hint(rec, el, delay) {
  clearTimeout(rec.timer);
  el.style.willChange = 'opacity, transform';
  rec.timer = setTimeout(() => {
    el.style.willChange = '';
  }, delay + settings.duration + 60);
}

function show(el, rec, delay) {
  if (rec.state === 'in') return;
  rec.state = 'in';
  if (locked()) {
    setInstant(el, () => {
      el.style.transitionDelay = '';
      el.dataset.reveal = 'in';
    });
  } else {
    el.style.transitionDelay = delay ? `${delay}ms` : '';
    hint(rec, el, delay);
    el.dataset.reveal = 'in';
  }
  if (rec.once) unwatch(el);
}

// נעלם (מחוץ למסך, אז לא רואים את זה) ומתכונן לחזור מהצד שממנו יצא
function hide(el, rec, from) {
  if (rec.state === 'out' && el.dataset.revealFrom === from) return;
  rec.state = 'out';
  clearTimeout(rec.timer);
  setInstant(el, () => {
    el.style.transitionDelay = '';
    el.style.willChange = '';
    el.dataset.revealFrom = from;
    el.dataset.reveal = 'out';
  });
}

// כמה חלקים שנכנסים יחד (באותה קבוצה) מופיעים אחד אחרי השני:
// השורה הקרובה לקצה שממנו נכנסו קודם, ובכל שורה מימין לשמאל
function delaysFor(list) {
  const rows = [];
  list
    .slice()
    .sort((a, b) => a.rect.top - b.rect.top)
    .forEach((item) => {
      const row = rows.find((r) => Math.abs(r[0].rect.top - item.rect.top) < 12);
      if (row) row.push(item);
      else rows.push([item]);
    });
  if (list[0].rec.from === 'above') rows.reverse();
  rows.forEach((row, r) => {
    row.sort((a, b) => b.rect.right - a.rect.right);
    row.forEach((item, c) => {
      item.delay = item.rec.delay + Math.min((c + r) * item.rec.stagger, settings.maxStagger);
    });
  });
}

function onEntries(entries) {
  const entering = [];
  entries.forEach((entry) => {
    const el = entry.target;
    const rec = records.get(el);
    if (!rec) return;
    const rect = entry.boundingClientRect;
    const screen = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
    const seen = entry.isIntersecting ? entry.intersectionRect.height : 0;
    if (seen <= 0) {
      // יצא לגמרי מהמסך
      rec.visible = false;
      hide(el, rec, rect.top < 0 ? 'above' : 'below');
      return;
    }
    if (entry.intersectionRatio >= settings.inRatio || seen >= screen * settings.inScreen) {
      rec.visible = true;
      if (rec.state !== 'in' && rec.gate) entering.push({ el, rec, rect, delay: rec.delay });
    } else if (rec.state !== 'in') {
      // רואים רק קצה קטן: עדיין מוסתר, ומתכונן להיכנס מהצד הנכון
      hide(el, rec, rect.top < 0 ? 'above' : 'below');
    }
  });
  if (!entering.length) return;
  const groups = new Map();
  entering.forEach((item) => {
    item.rec.from = item.el.dataset.revealFrom;
    if (!item.rec.group) return;
    const list = groups.get(item.rec.group) || [];
    list.push(item);
    groups.set(item.rec.group, list);
  });
  groups.forEach(delaysFor);
  entering.forEach((item) => show(item.el, item.rec, item.delay));
}

// הסימון הראשון, לפני שהדף מצויר: מוסתר, ומוכן להיכנס מהצד הנכון
function prepare(el, rec) {
  const rect = el.getBoundingClientRect();
  const screen = window.innerHeight;
  const seen = Math.min(rect.bottom, screen) - Math.max(rect.top, 0);
  // בזמן מסך הטעינה או מעבר: מה שכבר במסך מופיע מיד
  if (rec.gate && locked() && seen > 0) {
    rec.state = 'in';
    el.dataset.reveal = 'in';
    return;
  }
  rec.state = 'out';
  // בלי מעבר: חלק חדש מתחיל מוסתר כבר מהפריים הראשון, ולא נעלם מול העיניים
  setInstant(el, () => {
    el.dataset.revealFrom = rect.top < 0 ? 'above' : 'below';
    el.dataset.reveal = 'out';
  });
}

// מתחילים לעקוב אחרי חלק. מחזיר פונקציה לעצירה, ופונקציה לפתיחת השער (gate)
export function watch(el, { variant = 'up', delay = 0, group = null, stagger = settings.stagger, gate = true, once = false } = {}) {
  if (!observer) observer = new IntersectionObserver(onEntries, { threshold: thresholds });
  const rec = { delay, group, stagger, gate, once, state: 'out', visible: false, timer: 0 };
  records.set(el, rec);
  if (variant !== 'up') el.dataset.revealVariant = variant;
  prepare(el, rec);
  observer.observe(el);
  return {
    stop: () => unwatch(el),
    // השער נפתח (למשל: המעבר לעמוד נגמר): אם החלק כבר במסך, הוא מופיע עכשיו
    setGate(open) {
      rec.gate = open;
      if (open && rec.visible) show(el, rec, rec.delay);
    },
  };
}

export function unwatch(el) {
  const rec = records.get(el);
  if (!rec) return;
  clearTimeout(rec.timer);
  records.delete(el);
  observer?.unobserve(el);
}

// מציג חלק מיד, בלי תנועה (למשל הריבוע שאליו חוזרים מעמוד פרויקט)
export function showNow(el) {
  const rec = records.get(el);
  if (rec) {
    rec.state = 'in';
    clearTimeout(rec.timer);
  }
  setInstant(el, () => {
    el.style.transitionDelay = '';
    el.style.willChange = '';
    el.dataset.reveal = 'in';
  });
}
