// חזרה מעמוד פרויקט לדף הבית (כפתור החזרה, השם בתפריט או כל קישור בתפריט), בדיוק הפוך מהכניסה:
// 1. עמוד הפרויקט עוד מוצג, והשכבה מופיעה מעליו בהדרגה: הפס עם הלוגו במקום, ומתחתיו רקע העמוד.
// 2. דף הבית מוצג מתחתיה, גלול כך שהריבוע של הפרויקט נראה (במקום שבו לחצו עליו, אם אפשר).
// 3. הפס מתכווץ לריבוע הצבעוני, הרקע לחלק הלבן, והלוגו חוזר למקום ולגודל שלו בריבוע.
//    בסוף השם, התיאור והחץ מופיעים בחזרה, ואז מוצג הריבוע האמיתי.
// 4. אם הקישור היה לסקשן בדף הבית (למשל "צור קשר"), גוללים אליו בעדינות.
import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { animate } from 'motion/react';
import { pageTransition as settings } from '../../data/animations.js';
import { transitionStore } from '../../animation/transitionStore.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { markRevealed } from '../../animation/revealMemory.js';
import { jumpScroll } from '../../animation/jumpScroll.js';
import { focusElement, focusSection } from '../../animation/focus.js';
import { cloneInfo, lockPage, tileParts, unlockPage, whenLoaded } from '../../animation/cardMorph.js';
import { animateState, applyState, pageState, placeLogo, tileState } from './morphStates.js';
import { measureIntro } from './measureIntro.js';
import MorphLayer from './MorphLayer.jsx';

// אחרי החזרה: אם ביקשו סקשן בדף הבית, גוללים אליו והפוקוס של המקלדת עובר אליו.
// אם לא, והפוקוס אבד בדרך, הוא חוזר לריבוע של הפרויקט שממנו יצאו
function scrollToSection(projectId) {
  const id = window.location.hash.replace('#', '');
  if (!id) {
    // מחכים פריים, עד שהריבוע האמיתי שוב גלוי (אי אפשר לשים פוקוס על משהו מוסתר)
    requestAnimationFrame(() => {
      const current = document.activeElement;
      if (!current || current === document.body || current.tagName === 'MAIN') {
        focusElement(document.querySelector(`main [data-tile="${projectId}"] a`));
      }
    });
    return;
  }
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    focusSection(id);
  });
}

// סוף החזרה: אפשר שוב לגלול וללחוץ, ואז אם צריך גוללים לסקשן
function finish(projectId) {
  unlockPage();
  transitionStore.end();
  scrollToSection(projectId);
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
  // המצב "עמוד" שנמדד בשלב 1, והריבוע האמיתי שמוסתר בשלב 2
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
      page.current = { state: pageState(intro), base: intro.logo };
      placeLogo(n, intro.logo);
      applyState(n, page.current.state, intro.logo);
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
    const logo = card.querySelector('img');
    wrap.style.transition = 'none';
    logo.style.transition = 'none';
    wrap.dataset.in = 'true';
    markRevealed(project.id);
    shown.current = { wrap, card, logo };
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

    const { state, base } = page.current;
    const total = settings.backDuration / 1000;
    const running = animateState(n, state, tileState(tile), base, { duration: total, ease: settings.ease });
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
    // את המעברים של הריבוע מחזירים רק אחרי שהוא כבר מוצג, כדי שלא יעלה שוב
    requestAnimationFrame(() => {
      tile.wrap.style.transition = '';
      tile.logo.style.transition = '';
    });
  }, []);

  return <MorphLayer project={project} nodes={nodes} measure={!released} />;
}
