// במעבר לעמוד חדש בתוך האתר: אם הפוקוס של המקלדת אבד (למשל הריבוע שלחצו עליו כבר לא בעמוד),
// הוא עובר לתוכן הראשי, כדי שמי שמנווט במקלדת או בקורא מסך ימשיך מהעמוד החדש ולא מתחילת האתר.
// בעמוד הראשון של הביקור לא נוגעים בפוקוס.
import { useEffect } from 'react';
import { focusMain } from '../animation/focus.js';

let firstPage = true;

export default function usePageFocus() {
  useEffect(() => {
    if (firstPage) {
      firstPage = false;
      return;
    }
    const current = document.activeElement;
    if (!current || current === document.body) focusMain();
  }, []);
}
