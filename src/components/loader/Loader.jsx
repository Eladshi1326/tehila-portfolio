// מסך הטעינה: מוצג רק בכניסה הראשונה לאתר בכל ביקור.
// במחשב "קנבס העיצוב" ובטלפון "קיר המסכים" (ראו concept.js ו data/animations.js).
// כל עוד התמונות של המסך הראשון נטענות (לכל היותר 10 שניות), האנימציה ממשיכה בלולאה.
// כשהן מוכנות היא נכנסת לאתר ומסתיימת על עותק מדויק של העמוד האמיתי, ואז מסך הטעינה פשוט נעלם.
// בסוף, כל שאר המסכים של הפרויקטים מתחילים להיטען ברקע.
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { startBackground } from '../../animation/preloader.js';
import { releaseIntroTexts } from '../../animation/introState.js';
import { loaderConcept, loaderImages } from './concept.js';
import { createLoading, whenReady } from './loading.js';
import { cloneFirstScreen } from './firstScreen.js';
import { createDesignCanvas } from './canvas/designCanvas.js';
import { createInfiniteWall } from './wall/infiniteWall.js';
import { createSimpleScene } from './simpleScene.js';
import styles from './Loader.module.css';

export default function Loader({ onDone }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const concept = loaderConcept();
    // צבע הרקע של כל המסך בזמן מסך הטעינה (ראו styles/animations.css)
    document.documentElement.style.setProperty('--loader-bg', concept === 'canvas' ? '#f1edf6' : '#120b1d');
    document.documentElement.dataset.loader = '';
    const loading = createLoading(window.location.pathname);
    let finished = false;
    const hooks = {
      held: loading.held,
      progress: loading.progress,
      // האתר מוכן והכניסה מתחילה: הטקסטים של הפתיח מופיעים כבר עכשיו מתחת למסך הטעינה,
      // כדי שבסוף הדף האמיתי ייראה בדיוק כמו העותק
      onFinale: releaseIntroTexts,
      makeShot: cloneFirstScreen,
      onEnd: () => {
        if (finished) return;
        finished = true;
        startBackground();
        // הדף האמיתי חוזר להיות גלוי עוד לפני שמסך הטעינה יורד, כך שאין אף פריים ריק ביניהם
        delete document.documentElement.dataset.loader;
        onDone();
      },
    };
    const reduce = prefersReducedMotion();
    const create = reduce ? createSimpleScene : concept === 'canvas' ? createDesignCanvas : createInfiniteWall;
    const scene = create(stageRef.current, hooks, concept);
    performance.mark('loader-shown');
    let alive = true;
    // האנימציה מתחילה ברגע שהתמונות והגופן שלה מוכנים (ולא מחכה להם יותר מ 1.5 שניות)
    whenReady(reduce ? [] : loaderImages(), scene.fonts).then(() => {
      if (!alive) return;
      performance.mark('loader-start');
      scene.start();
      // מסך הטעינה כבר מצייר. מעכשיו הרקע הראשון של הדף (ב index.html), שגם מסתיר את האתר שמאחוריו, כבר לא צריך
      delete document.documentElement.dataset.boot;
    });
    return () => {
      alive = false;
      document.documentElement.style.removeProperty('--loader-bg');
      delete document.documentElement.dataset.loader;
      delete document.documentElement.dataset.boot;
      scene.destroy();
    };
  }, [onDone]);

  return (
    <div className={styles.loader} role="status" data-concept={loaderConcept()}>
      {/* לקוראי מסך: הודעה אחת שקטה. כל מה שזז מוסתר מהם */}
      <span className="visually-hidden">טוען את האתר</span>
      <div ref={stageRef} className={styles.stage} aria-hidden="true" />
    </div>
  );
}
