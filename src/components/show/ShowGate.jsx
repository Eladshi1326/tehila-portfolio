// שומר על ההדגמה של עמוד פרויקט: עד שהמסך הראשון של כל מכשיר בהדגמה נטען,
// במקום ההדגמה מוצג משטח רגוע באותו גובה ובאותו צבע, עם פס טעינה קטן ומספר שרוכב על הקצה שלו.
// כשהתמונות כבר נטענו (או נמצאות בזיכרון של הדפדפן) ההדגמה מוצגת מיד, בלי ההמתנה בכלל.
// המסכים הבאים של ההדגמה ממשיכים להיטען ברקע ולא מעכבים אותה.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { loader, show } from '../../data/animations.js';
import { firstScreens } from '../../animation/preloadList.js';
import { isLoaded, loadImage, creep, holdBackground } from '../../animation/preloader.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import styles from './ShowGate.module.css';

export default function ShowGate({ project, children }) {
  const srcs = useMemo(() => firstScreens(project), [project]);
  const [ready, setReady] = useState(() => srcs.every(isLoaded));
  // המקום בעמוד ברגע ההחלפה: ההדגמה גבוהה הרבה יותר מההמתנה, והדפדפן לא צריך להזיז את העמוד בגללה
  const scrollAt = useRef(null);
  const onReady = useCallback(() => {
    scrollAt.current = window.scrollY;
    // כבר לפני ההחלפה: הדפדפן לא מזיז את העמוד לבד כשההדגמה נכנסת
    document.documentElement.style.overflowAnchor = 'none';
    setReady(true);
  }, []);
  useLayoutEffect(() => {
    if (!ready || scrollAt.current === null) return undefined;
    // אם העמוד בכל זאת זז, מחזירים אותו מיד (בלי גלילה רכה), ואחרי שני פריימים חוזרים להתנהגות הרגילה
    const root = document.documentElement;
    const at = scrollAt.current;
    const keep = () => {
      if (window.scrollY !== at) window.scrollTo({ top: at, behavior: 'instant' });
    };
    keep();
    let raf = requestAnimationFrame(() => {
      keep();
      raf = requestAnimationFrame(() => { root.style.overflowAnchor = ''; });
    });
    return () => {
      cancelAnimationFrame(raf);
      root.style.overflowAnchor = '';
    };
  }, [ready]);
  if (ready) return children;
  return <Wait srcs={srcs} onReady={onReady} />;
}

function Wait({ srcs, onReady }) {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const numRef = useRef(null);
  const barRef = useRef(null);
  const settings = loader.gate;

  useEffect(() => {
    const reduce = prefersReducedMotion();
    let done = 0;
    let alive = true;
    // בזמן ההמתנה הטעינה ברקע עוצרת, כדי שכל הרשת תלך למסכים האלה
    const release = holdBackground();
    srcs.forEach((src) => loadImage(src).then(() => { done += 1; }));

    const start = performance.now();
    let last = start;
    let shown = 0;
    let raf = 0;

    const tick = (now) => {
      if (!alive) return;
      const elapsed = now - start;
      const dt = now - last;
      last = now;
      const all = done >= srcs.length;
      // התמונות הגיעו לפני שהפס הופיע: מציגים את ההדגמה מיד
      if (all && (elapsed < settings.showAfter || reduce)) {
        onReady();
        return;
      }
      if (elapsed >= settings.showAfter) rootRef.current?.setAttribute('data-show', 'true');
      // ההתקדמות האמיתית, ובזמן שמחכים הפס זוחל לאט קדימה כדי שלא ייראה תקוע
      const target = all ? 1 : creep(done / srcs.length, elapsed, settings.creepTime, 0.95);
      const speed = all ? dt / settings.finish : dt / loader.fastestFill;
      shown = Math.max(shown, Math.min(target, shown + speed));
      const pct = shown * 100;
      if (numRef.current) numRef.current.textContent = String(Math.round(pct));
      if (fillRef.current) fillRef.current.style.width = `${pct}%`;
      if (barRef.current) barRef.current.style.setProperty('--p', `${pct}%`);
      if (shown >= 1) {
        onReady();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      release();
    };
  }, [srcs, onReady, settings]);

  return (
    <section
      ref={rootRef}
      className={styles.gate}
      role="status"
      style={{
        background: show.stageStart,
        '--gate-color': loader.barFillColor,
        '--gate-track': loader.barFill,
      }}
    >
      {/* לקוראי מסך: הודעה אחת שקטה, בלי המספר שרץ */}
      <span className="visually-hidden">טוען את ההדגמה</span>
      <div ref={barRef} className={styles.bar} aria-hidden="true">
        <div className={styles.track}>
          <i ref={fillRef} className={styles.fill} />
        </div>
        <b className={styles.number}>
          <span ref={numRef}>0</span>%
        </b>
      </div>
    </section>
  );
}
