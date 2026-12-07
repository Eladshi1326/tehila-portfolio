// חזרה מעמוד פרויקט לדף הבית (כפתור החזרה של הדפדפן, השם או כל קישור בתפריט), בדיוק הפוך מהכניסה:
// 1. עמוד הפרויקט עוד מוצג, והשכבה מופיעה מעליו בהדרגה: הפס עם הלוגו במקום, ומתחתיו רקע העמוד.
// 2. דף הבית מוצג מתחתיה, גלול כך שהריבוע של הפרויקט נראה (במקום שבו לחצו עליו, אם אפשר).
// 3. הפס מתכווץ לריבוע הצבעוני, הרקע לחלק הלבן, והלוגו חוזר למקום ולגודל שלו בריבוע.
//    בסוף השם, התיאור והחץ מופיעים בחזרה, ואז מוצג הריבוע האמיתי.
// 4. אם הגיעו מקישור בתפריט, גוללים בעדינות לסקשן שביקשו (בית: לראש הדף).
import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { animate } from 'motion/react';
import { pageTransition as settings } from '../../data/animations.js';
import { transitionStore } from '../../animation/transitionStore.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { showNow } from '../../animation/reveal.js';
import { jumpScroll } from '../../animation/jumpScroll.js';
import { focusElement, focusSection } from '../../animation/focus.js';
import { scrollToSection as scrollToHomeSection } from '../../animation/sectionScroll.js';
import { cloneInfo, lockPage, tileParts, unlockPage, whenLoaded } from '../../animation/cardMorph.js';
import { animateState, applyState, pageState, placeLogo, tileState } from './morphStates.js';
import { measureIntro } from './measureIntro.js';
import MorphLayer from './MorphLayer.jsx';

// אחרי החזרה לריבוע: אם הגיעו מקישור בתפריט, גוללים בעדינות לסקשן (בית: לראש הדף), והפוקוס של המקלדת עובר אליו.
// אחרת (כפתור החזרה בדפדפן) נשארים בריבוע, ואם הפוקוס אבד בדרך הוא חוזר לריבוע של הפרויקט שממנו יצאו
function scrollToSection(projectId, section) {
  // מחכים פריים, עד שהריבוע האמיתי שוב גלוי (אי אפשר לשים פוקוס על משהו מוסתר)
  requestAnimationFrame(() => {
    if (section) {
      scrollToHomeSection(section);
      focusSection(section);
      return;
    }
    const current = document.activeElement;
    if (!current || current === document.body || current.tagName === 'MAIN') {
      focusElement(document.querySelector(`main [data-tile="${projectId}"] a`));
    }
  });
}

// סוף החזרה: אפשר שוב לגלול וללחוץ, ואז אם צריך גוללים לסקשן
function finish(projectId) {
  const { section } = transitionStore.get();
  unlockPage();
  transitionStore.end();
  scrollToSection(projectId, section);
}

// הגלילה בדף הבית: לאותו מקום שבו לחצו על הריבוע, או כך שהריבוע יהיה באמצע המסך
function scrollToTile(wrap, top) {
  const rect = wrap.getBoundingClientRect();
  const docTop = rect.top + window.scrollY;
  const saved = transitionStore.getHomeScroll();
  const fits = (y) => docTop - y >= top && docTop + rect.height - y <= window.innerHeight;
  const target = saved != null && fits(saved)
    ? saved
    : Math.max(0, docTop - (window.innerHeight + top - rect.height) / 2);
  jumpScroll(target);
}

export default function BackLayer({ project, released }) {
  const { pathname } = useLocation();
  const nodes = useRef({});
  // המדידה של הפתיח בשלב 1, והריבוע האמיתי שמוסתר בשלב 2
  const page = useRef(null);
  const shown = useRef(null);
  const info = useRef(null);

  // שלב 1: השכבה מופיעה מעל עמוד הפרויקט
  useLayoutEffect(() => {
    lockPage();
    if (prefersReducedMotion()) {
      transitionStore.release();
      return undefined;
    }
    const n = nodes.current;
    let fadeIn = null;
    let cancelled = false;
    whenLoaded(n.measure.querySelector('img'), () => {
      if (cancelled) return;
      const intro = measureIntro(n);
      page.current = { intro, base: intro.logo };
      placeLogo(n, intro.logo);
      applyState(n, pageState(intro), intro.logo);
      n.root.style.opacity = '0';
      n.root.dataset.ready = '';
      fadeIn = animate(n.root, { opacity: [0, 1] }, { duration: settings.fadeOut / 1000, ease: 'linear' });
      fadeIn.finished.then(() => {
        if (!cancelled) transitionStore.release();
      });
    });
    return () => {
      cancelled = true;
      fadeIn?.stop();
    };
    // השלב רץ פעם אחת
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // שלב 2: דף הבית מוצג מתחת, והשכבה מתכווצת לריבוע
  useLayoutEffect(() => {
    if (!released) return undefined;
    const wrap = document.querySelector(`main [data-tile="${project.id}"]`);
    const card = wrap?.querySelector('a');
    if (!wrap || !card) {
      finish(project.id);
      return undefined;
    }
    // הריבוע מופיע מיד, בלי לעלות
    showNow(wrap);
    shown.current = { wrap, card };
    scrollToTile(wrap, document.querySelector('header')?.offsetHeight || 0);

    // מי שביקש פחות תנועה: רק חוזרים למקום של הריבוע, בלי אנימציה
    if (!page.current) {
      finish(project.id);
      return undefined;
    }
    const n = nodes.current;
    const tile = tileParts(card);
    card.style.visibility = 'hidden';
    info.current = cloneInfo(tile.info);
    info.current.style.opacity = '0';
    n.texts.appendChild(info.current);

    const { intro, base } = page.current;
    const total = settings.backDuration / 1000;
    const running = animateState(n, pageState(intro, tile), tileState(tile), base, { duration: total, ease: settings.ease });
    // השם, התיאור והחץ מופיעים בחלק האחרון של ההתכווצות
    running.push(animate(
      info.current,
      { opacity: [0, 1] },
      { duration: total * settings.textFade, delay: total * (1 - settings.textFade), ease: 'linear' },
    ));
    let cancelled = false;
    Promise.all(running.map((a) => a.finished)).then(() => {
      if (!cancelled) finish(project.id);
    });
    return () => {
      cancelled = true;
      running.forEach((a) => a.stop());
    };
  }, [released, project.id]);

  // עברו באמצע לעמוד אחר (למשל קדימה בדפדפן): מסיימים נקי
  useLayoutEffect(() => {
    if (pathname !== '/') transitionStore.end();
  }, [pathname]);

  // בכל סיום (רגיל או באמצע): בלי שכבה, בלי נעילה, והריבוע האמיתי גלוי
  useLayoutEffect(() => () => {
    info.current?.remove();
    unlockPage();
    const tile = shown.current;
    if (!tile) return;
    tile.card.style.visibility = '';
  }, []);

  return <MorphLayer project={project} nodes={nodes} measure={!released} />;
}
