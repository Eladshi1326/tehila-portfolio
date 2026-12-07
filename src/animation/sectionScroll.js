// גלילה לסקשן בדף הבית מהתפריט: הכותרת של הסקשן נעצרת קרוב מאוד מתחת לתפריט הקבוע.
import { jumpScroll } from './jumpScroll.js';
import { scrollBehavior } from './reducedMotion.js';

// כמה רווח נשאר בין התפריט לכותרת של הסקשן (בפיקסלים)
const TITLE_GAP = 24;

// המקום בדף שאליו צריך לגלול כדי להגיע לסקשן (top: ראש הדף)
export function sectionTop(id) {
  if (id === 'top') return 0;
  const section = document.getElementById(id);
  if (!section) return null;
  const header = document.querySelector('header');
  const headerH = header ? header.getBoundingClientRect().height : 0;
  const title = section.querySelector('h2') || section;
  // בלי ההזזה הזמנית של אנימציית ההופעה, כדי למדוד את המקום הסופי של הכותרת
  const lift = title.closest('[data-reveal]');
  const shift = lift ? new DOMMatrix(getComputedStyle(lift).transform).m42 : 0;
  const top = title.getBoundingClientRect().top - shift + window.scrollY;
  return Math.max(0, Math.round(top - headerH - TITLE_GAP));
}

// גלילה רכה לסקשן (או קפיצה, אם instant)
export function scrollToSection(id, { instant = false } = {}) {
  const y = sectionTop(id);
  if (y == null) return;
  if (instant) jumpScroll(y);
  else window.scrollTo({ top: y, behavior: scrollBehavior() });
}
