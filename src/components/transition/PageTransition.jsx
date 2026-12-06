// המעבר בין ריבוע בדף הבית לבין עמוד הפרויקט, לשני הכיוונים.
// קדימה: ריבוע הלוגו גדל ומכסה את כל המסך מתחת לתפריט, והלוגו עובר למקום של הכותרת.
//        בסוף עוברים לעמוד הפרויקט, שנראה בדיוק אותו דבר, והטקסטים מופיעים.
// אחורה (כפתור החזרה של הדפדפן, או קישור לדף הבית): הפתיח מתכווץ חזרה לתוך הריבוע במקום שלו,
//        והדף נגלל למקום שבו הריבוע נמצא.
// עובד לבד לכל הפרויקטים, כי שכבת המעבר משתמשת באותו רכיב פתיח כמו העמוד.
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { animate } from 'motion/react';
import { pageTransition as settings } from '../../data/animations.js';
import { transitionStore } from '../../animation/transitionStore.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { markRevealed } from '../../animation/revealMemory.js';
import { getProject } from '../../data/projects.js';
import ProjectIntro from '../ProjectIntro.jsx';
import styles from './PageTransition.module.css';

const PROJECT_PATH = /^\/projects\/([^/]+)/;

export default function PageTransition() {
  const state = useSyncExternalStore(transitionStore.subscribe, transitionStore.get);
  const location = useLocation();
  const prevPath = useRef(location.pathname);

  // שומרים על המעבר: מעמוד פרויקט לדף הבית בלי סקשן בכתובת = חזרה לריבוע
  useLayoutEffect(() => {
    const was = prevPath.current;
    prevPath.current = location.pathname;
    if (was === location.pathname) return;
    const match = was.match(PROJECT_PATH);
    if (!match || location.pathname !== '/' || location.hash) return;
    if (transitionStore.get().mode) return;
    const project = getProject(match[1]);
    if (project) transitionStore.startBack(project);
  }, [location.pathname, location.hash]);

  if (!state.mode) return null;
  return <Layer key={state.key} state={state} />;
}

// מספרים של clip-path: כמה לחתוך מכל צד, ועיגול הפינות העליונות
const inset = (t, r, b, l, radius) =>
  `inset(${t}px ${r}px ${b}px ${l}px round ${radius}px ${radius}px 0px 0px)`;

function Layer({ state }) {
  const navigate = useNavigate();
  const layerRef = useRef(null);
  const bandRef = useRef(null);
  const logoRef = useRef(null);
  const textsRef = useRef(null);
  const { mode, project, from } = state;

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const band = bandRef.current;
    const logo = logoRef.current;
    const root = document.documentElement;
    const header = document.querySelector('header');
    const top = header ? header.getBoundingClientRect().bottom : 0;
    layer.style.top = `${top}px`;
    // מתחילים נקי, לפני שמודדים
    band.style.clipPath = '';
    logo.style.transform = '';
    const animations = [];
    const restore = [];
    let cancelled = false;

    // בזמן המעבר אי אפשר לגלול
    root.dataset.loading = 'true';
    const finish = () => {
      delete root.dataset.loading;
      transitionStore.end();
    };

    const opts = (duration) => ({ duration: duration / 1000, ease: settings.ease });
    const bandBox = band.getBoundingClientRect();
    const logoBox = logo.getBoundingClientRect();

    // החיתוך שמשאיר רק את המקום של ריבוע הלוגו
    const clipTo = (box, radius) =>
      inset(
        box.top - bandBox.top,
        bandBox.right - box.right,
        bandBox.bottom - box.bottom,
        box.left - bandBox.left,
        radius,
      );
    const full = inset(0, 0, 0, 0, 0);
    // הלוגו: מהמקום והגודל שלו בריבוע אל המקום שלו בפתיח
    const logoFrom = (box) =>
      `translate(${box.left - logoBox.left}px, ${box.top - logoBox.top}px) scale(${box.width / logoBox.width || 1})`;
    const logoHome = 'translate(0px, 0px) scale(1)';

    if (mode === 'forward') {
      const startClip = clipTo(from.box, from.radius);
      const startLogo = logoFrom(from.logo);
      band.style.clipPath = startClip;
      logo.style.transform = startLogo;
      animations.push(animate(band, { clipPath: [startClip, full] }, opts(settings.duration)));
      const main = animate(logo, { transform: [startLogo, logoHome] }, opts(settings.duration));
      animations.push(main);
      main.finished.then(() => {
        if (cancelled) return;
        // עוברים לעמוד הפרויקט. הוא נראה בדיוק כמו השכבה, ואז השכבה נעלמת
        delete root.dataset.loading;
        navigate(`/projects/${project.id}`);
        requestAnimationFrame(() => requestAnimationFrame(finish));
      });
    } else {
      runBack();
    }

    // חזרה: מוצאים את הריבוע בדף הבית, גוללים אליו ומכווצים אליו את הפתיח
    function runBack() {
      const wrap = document.querySelector(`[data-tile="${project.id}"]`);
      const tile = wrap?.querySelector('a');
      const tileLogo = tile?.querySelector('img');
      if (!wrap || !tile || !tileLogo) {
        finish();
        return;
      }
      // הריבוע מופיע מיד, בלי לעלות
      wrap.style.transition = 'none';
      tileLogo.style.transition = 'none';
      restore.push(() => {
        tileLogo.style.visibility = '';
        wrap.style.transition = '';
        tileLogo.style.transition = '';
      });
      wrap.dataset.in = 'true';
      markRevealed(project.id);
      const logoArea = tileLogo.parentElement;

      // גוללים כך שהריבוע ייראה: לאותו מקום שבו הוא היה, או לאמצע המסך
      const rect = wrap.getBoundingClientRect();
      const docTop = rect.top + window.scrollY;
      const saved = transitionStore.getHomeScroll();
      const fits = (y) => docTop - y >= top && docTop + rect.height - y <= window.innerHeight;
      const target = saved != null && fits(saved)
        ? saved
        : Math.max(0, docTop - (window.innerHeight + top - rect.height) / 2);
      window.scrollTo({ top: target, behavior: 'instant' });

      // מי שביקש פחות תנועה: רק חוזרים למקום של הריבוע, בלי אנימציה
      if (prefersReducedMotion()) {
        finish();
        return;
      }

      const box = logoArea.getBoundingClientRect();
      const logoBoxTile = tileLogo.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(tile).borderTopLeftRadius) || 0;
      const endClip = clipTo(box, radius);
      const endLogo = logoFrom(logoBoxTile);
      band.style.clipPath = full;
      tileLogo.style.visibility = 'hidden';

      animations.push(animate(textsRef.current, { opacity: [1, 0] }, opts(settings.backTextFade)));
      animations.push(animate(band, { clipPath: [full, endClip] }, opts(settings.backDuration)));
      const main = animate(logo, { transform: [logoHome, endLogo] }, opts(settings.backDuration));
      animations.push(main);
      main.finished.then(() => {
        if (cancelled) return;
        tileLogo.style.visibility = '';
        finish();
      });
    }

    return () => {
      cancelled = true;
      animations.forEach((a) => a.stop?.());
      // מחזירים את הריבוע למצב הרגיל אחרי שהשכבה נעלמה
      requestAnimationFrame(() => restore.forEach((fn) => fn()));
      delete root.dataset.loading;
    };
    // המעבר רץ פעם אחת לכל מצב חדש
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true">
      <ProjectIntro
        ref={bandRef}
        project={project}
        variant="overlay"
        textsShown={mode === 'back'}
        logoRef={logoRef}
        textsRef={textsRef}
      />
    </div>
  );
}
