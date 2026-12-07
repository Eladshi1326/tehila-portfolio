// הדילוג על ההדגמה, שנראה כמו גלילה רגילה למטה.
// הבמה נשארת על הפריים שבו היא עצרה (לא מריצים את ההדגמה מהר), עולה למעלה ויוצאת מהמסך,
// והתוכן שאחרי ההדגמה עולה מלמטה צמוד אליה, בדיוק כמו בגלילה.
// בסוף, באותו פריים שבו מורידים את ההזזות, גוללים באמת למקום של התוכן, כך שאף פיקסל לא זז.
import { showNow } from '../../animation/reveal.js';
import { clamp } from '../../animation/math.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { jumpScroll } from '../../animation/jumpScroll.js';

// עקומה רכה של גלילה: מתחילה בעדינות, נוסעת, ונעצרת לאט
const EASING = 'cubic-bezier(0.62, 0, 0.3, 1)';
// זמן לגובה מסך אחד, ומה הכי קצר והכי ארוך
const PER_SCREEN = 720;
const MIN_MS = 480;
const MAX_MS = 860;

// מקשים שגוללים את הדף
const SCROLL_KEYS = new Set([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'Tab']);

// בזמן התנועה אי אפשר לגלול, ללחוץ או להשתמש במקלדת. מחזיר פונקציה שמשחררת
function holdInput() {
  const body = document.body;
  const before = body.style.pointerEvents;
  body.style.pointerEvents = 'none';
  const stop = (e) => e.preventDefault();
  const keys = (e) => {
    if (SCROLL_KEYS.has(e.key)) e.preventDefault();
  };
  const opts = { capture: true, passive: false };
  window.addEventListener('wheel', stop, opts);
  window.addEventListener('touchmove', stop, opts);
  window.addEventListener('keydown', keys, opts);
  return () => {
    body.style.pointerEvents = before;
    window.removeEventListener('wheel', stop, opts);
    window.removeEventListener('touchmove', stop, opts);
    window.removeEventListener('keydown', keys, opts);
  };
}

let running = false;

// כמה רווח נשאר בין התפריט לכותרת של החלק הבא אחרי הדילוג (בפיקסלים)
const TITLE_GAP = 24;

// section: האזור של ההדגמה. stage: הבמה שנשארת במקום. onDone: אחרי שהגענו (למשל פוקוס)
export function skipGlide(section, stage, onDone) {
  if (running || !section || !stage) return;
  const header = document.querySelector('header');
  const headerH = header ? header.getBoundingClientRect().height : 0;
  const sectionRect = section.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  // המקום האמיתי בסוף: הכותרת של החלק הבא (על הפרויקט) עומדת קרוב מאוד מתחת לתפריט, בלי רווח גדול
  const nextTitle = section.nextElementSibling?.querySelector('h2');
  // בלי ההזזה הזמנית של אנימציית ההופעה, כדי למדוד את המקום הסופי של הכותרת
  const lift = nextTitle?.closest('[data-reveal]');
  const shift = lift ? new DOMMatrix(getComputedStyle(lift).transform).m42 : 0;
  const titleGap = nextTitle ? Math.max(0, nextTitle.getBoundingClientRect().top - shift - sectionRect.bottom - TITLE_GAP) : 0;
  const target = Math.round(sectionRect.bottom + window.scrollY - headerH + titleGap);
  const delta = target - window.scrollY;

  // הבמה זזה עד שהתחתית שלה מגיעה לתפריט, שם היא עומדת גם אחרי הגלילה האמיתית
  const travel = stageRect.bottom - sectionRect.bottom + delta;
  if (prefersReducedMotion() || travel <= 1 || !stage.animate) {
    jumpScroll(target);
    onDone?.();
    return;
  }

  // מה עולה עם הבמה: הבמה עצמה וכל מה שמעליה בעמוד.
  // מה עולה מלמטה: כל מה שאחרי ההדגמה (עד סוף העמוד, כולל הפוטר), צמוד לתחתית של הבמה
  const main = section.closest('main') || section.parentElement;
  const before = [stage];
  const after = [];
  let seen = false;
  for (const el of main.children) {
    if (el === section || el.contains(section)) {
      seen = true;
      continue;
    }
    (seen ? after : before).push(el);
  }
  let next = main.nextElementSibling;
  while (next) {
    if (next.tagName === 'FOOTER') after.push(next);
    next = next.nextElementSibling;
  }
  // התוכן שאחרי ההדגמה מתחיל צמוד לתחתית של הבמה, ולא איפה שהוא יושב באמת (הרחק למטה)
  const gap = stageRect.bottom - sectionRect.bottom;

  const vh = window.innerHeight;
  const duration = Math.round(clamp((travel / vh) * PER_SCREEN, MIN_MS, MAX_MS));
  const timing = { duration, easing: EASING, fill: 'forwards' };
  const move = (from, to) => [
    { transform: `translate3d(0, ${from}px, 0)` },
    { transform: `translate3d(0, ${to}px, 0)` },
  ];

  // מה שיהיה במסך בסוף הדילוג (הכותרת והטקסט של החלק הבא) כבר גלוי כשהוא עולה, ולא מחכה לאנימציית ההופעה
  const nextPart = section.nextElementSibling;
  nextPart?.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top - delta < window.innerHeight) showNow(el);
  });
  if (nextPart?.dataset.reveal && nextPart.getBoundingClientRect().top - delta < window.innerHeight) showNow(nextPart);

  running = true;
  const release = holdInput();
  const anims = [
    ...before.map((el) => el.animate(move(0, -travel), timing)),
    ...after.map((el) => el.animate(move(gap, gap - travel), timing)),
  ];

  const finish = () => {
    // באותו פריים: מורידים את ההזזות וגוללים באמת, ולכן מה שעל המסך לא זז
    jumpScroll(target);
    anims.forEach((a) => a.cancel());
    release();
    running = false;
    onDone?.();
  };
  anims[0].finished.then(finish, finish);
}
