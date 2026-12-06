// העברת הפוקוס של המקלדת למקום חדש בעמוד (בשביל מי שמנווט במקלדת או בקורא מסך).
// אזור שאי אפשר להגיע אליו בטאב מקבל tabindex="-1", כך שאפשר לשים עליו פוקוס בלי להוסיף עצירה בטאב.

// שם פוקוס על אלמנט. scroll: האם לגלול אליו (ברירת המחדל: לא, כי הגלילה כבר נעשית בנפרד)
export function focusElement(el, { scroll = false } = {}) {
  if (!el) return;
  // קישור או כפתור כבר מקבלים פוקוס. רק לאזור רגיל מוסיפים tabindex
  if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: !scroll });
}

// פוקוס על סקשן לפי ה id שלו
export function focusSection(id) {
  focusElement(document.getElementById(id));
}

// פוקוס על התוכן הראשי של העמוד
export function focusMain(options) {
  focusElement(document.getElementById('main') || document.querySelector('main'), options);
}
