// בכל מעבר בין עמודים: אם בכתובת יש שם של סקשן (למשל /#apps) גוללים אליו,
// ואם אין, חוזרים לראש העמוד.
// בחזרה מעמוד פרויקט לריבוע שלו, המעבר עצמו גולל למקום של הריבוע.
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';

export default function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  // הדפדפן לא מחזיר לבד את הגלילה, האתר מטפל בזה
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useLayoutEffect(() => {
    if (hash) {
      // מחכים רגע קצר שהעמוד יוצג, ואז גוללים לסקשן
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => clearTimeout(timer);
    }
    if (transitionStore.get().mode === 'back') return undefined;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);
}
