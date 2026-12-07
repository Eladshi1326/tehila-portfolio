// בכל מעבר בין עמודים: אם בכתובת יש שם של סקשן (למשל /#apps) גוללים אליו,
// ואם אין, חוזרים לראש העמוד.
// בחזרה מעמוד פרויקט, המעבר עצמו גולל למקום של הריבוע (ואחר כך לסקשן שביקשו בתפריט, ראו BackLayer).
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { jumpScroll } from '../animation/jumpScroll.js';
import { animate } from 'motion/react';
import { prefersReducedMotion } from '../animation/reducedMotion.js';
import { scrollToSection } from '../animation/sectionScroll.js';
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
      // מגיעים מעמוד אחר לסקשן: קופצים אליו עוד לפני שהעמוד מוצג, והתוכן מופיע בפייד קצר,
      // כך שלא רואים את ראש הדף או מקום אחר בדרך
      const id = hash.replace('#', '');
      scrollToSection(id, { instant: true });
      const main = document.querySelector('main');
      const fade = main && !prefersReducedMotion()
        ? animate(main, { opacity: [0, 1] }, { duration: 0.28, ease: 'easeOut' })
        : null;
      // תמונות שנטענות עוד רגע יכולות להזיז את הדף: מתקנים את המקום שוב, אם עוד לא גללו לבד
      let moved = false;
      const onUser = () => { moved = true; };
      window.addEventListener('wheel', onUser, { passive: true });
      window.addEventListener('touchstart', onUser, { passive: true });
      window.addEventListener('keydown', onUser);
      const fix = () => { if (!moved) scrollToSection(id, { instant: true }); };
      const timers = [setTimeout(fix, 120), setTimeout(fix, 450)];
      // גם הפוקוס של המקלדת עובר לסקשן
      focusSection(id);
      return () => {
        timers.forEach(clearTimeout);
        fade?.stop();
        if (main) main.style.opacity = '';
        window.removeEventListener('wheel', onUser);
        window.removeEventListener('touchstart', onUser);
        window.removeEventListener('keydown', onUser);
      };
    }
    jumpScroll(0);
    return undefined;
  }, [pathname, hash]);
}
