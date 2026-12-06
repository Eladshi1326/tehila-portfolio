// בכל מעבר בין עמודים: אם בכתובת יש שם של סקשן (למשל /#apps) גוללים אליו,
// ואם אין, חוזרים לראש העמוד.
// בחזרה מעמוד פרויקט לדף הבית, המעבר עצמו גולל למקום של הריבוע (ואחר כך לסקשן, אם ביקשו).
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { jumpScroll } from '../animation/jumpScroll.js';
import { scrollBehavior } from '../animation/reducedMotion.js';
import { focusSection } from '../animation/focus.js';

export default function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  // הדפדפן לא מחזיר לבד את הגלילה, האתר מטפל בזה
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useLayoutEffect(() => {
    if (transitionStore.get().mode === 'back') return undefined;
    if (hash) {
      // מחכים רגע קצר שהעמוד יוצג, ואז גוללים לסקשן
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
        // גם הפוקוס של המקלדת עובר לסקשן
        focusSection(id);
      }, 60);
      return () => clearTimeout(timer);
    }
    jumpScroll(0);
    return undefined;
  }, [pathname, hash]);
}
