// כניסה לפרויקט: המסגרת של הריבוע גדלה והופכת לעמוד הפרויקט, בלי להגדיל את התוכן.
// הריבוע הצבעוני גדל לפס הפתיח, החלק הלבן גדל לרקע של העמוד, והלוגו עובר בדיוק למקום ולגודל של הכותרת.
// השם, התיאור והחץ נשארים בגודל הרגיל ונעלמים בהתחלה.
// בסוף השכבה נראית בדיוק כמו הפריים הראשון של העמוד: עוברים לעמוד (בראש הגלילה), והשכבה נעלמת בהדרגה.
import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { animate } from 'motion/react';
import { pageTransition as settings } from '../../data/animations.js';
import { transitionStore } from '../../animation/transitionStore.js';
import { jumpScroll } from '../../animation/jumpScroll.js';
import { showNow } from '../../animation/reveal.js';
import { cloneInfo, lockPage, tileParts, unlockPage, whenLoaded } from '../../animation/cardMorph.js';
import { animateState, applyState, pageState, placeLogo, tileState } from './morphStates.js';
import { measureIntro } from './measureIntro.js';
import MorphLayer from './MorphLayer.jsx';

export default function ForwardLayer({ project }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const nodes = useRef({});
  const startPath = useRef(pathname);
  const target = `/projects/${project.id}`;

  useLayoutEffect(() => {
    const card = document.querySelector(`main [data-tile="${project.id}"] a`);
    // אין ריבוע (לא אמור לקרות): פשוט עוברים לעמוד
    if (!card) {
      transitionStore.end();
      navigate(target);
      return undefined;
    }
    const n = nodes.current;
    const running = [];
    let info = null;
    let cancelled = false;
    lockPage();

    const start = () => {
      if (cancelled) return;
      // אם הריבוע עוד באמצע העלייה שלו, הוא קופץ למקום לפני שמודדים אותו
      showNow(card.parentElement);
      const tile = tileParts(card);
      const intro = measureIntro(n);
      const from = tileState(tile);
      const to = pageState(intro, tile);
      placeLogo(n, intro.logo);
      applyState(n, from, intro.logo);
      info = cloneInfo(tile.info);
      n.texts.appendChild(info);
      n.root.dataset.ready = '';
      card.style.visibility = 'hidden';

      const options = { duration: settings.duration / 1000, ease: settings.ease };
      running.push(...animateState(n, from, to, intro.logo, options));
      // השם, התיאור והחץ נעלמים בחלק הראשון של הגדילה
      running.push(animate(info, { opacity: [1, 0] }, { duration: (settings.duration * settings.textFade) / 1000, ease: 'linear' }));
      Promise.all(running.map((a) => a.finished)).then(() => {
        if (!cancelled) navigate(target);
      });
    };
    whenLoaded(n.measure.querySelector('img'), start);

    // בכל סיום (רגיל או באמצע): בלי שכבה, בלי נעילה, והריבוע האמיתי גלוי
    return () => {
      cancelled = true;
      running.forEach((a) => a.stop());
      info?.remove();
      card.style.visibility = '';
      unlockPage();
    };
    // המעבר רץ פעם אחת
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // עמוד הפרויקט הוצג מתחת לשכבה: בראש הגלילה, ואחרי שהוא צויר השכבה נעלמת בהדרגה
  useLayoutEffect(() => {
    if (pathname === startPath.current) return undefined;
    if (pathname !== target) {
      // מישהו עבר לעמוד אחר באמצע: מסיימים נקי
      transitionStore.end();
      return undefined;
    }
    jumpScroll(0);
    let fade = null;
    let cancelled = false;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        fade = animate(nodes.current.root, { opacity: [1, 0] }, { duration: settings.fadeOut / 1000, ease: 'linear' });
        fade.finished.then(() => {
          if (!cancelled) transitionStore.end();
        });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      fade?.stop();
    };
  }, [pathname, target]);

  return <MorphLayer project={project} nodes={nodes} measure />;
}
