// מסך הטעינה: האתר נבנה מול העיניים.
// דף לבן עם איקס, השולחן מופיע, אחריו העציץ, המחברת והלפטופ, הסגול מתפשט
// ובזמן הזה התמונות קופצות למסך של הלפטופ אחת אחת. בסוף צוללים פנימה לפתיח האמיתי.
// מוצג רק בכניסה הראשונה לאתר בכל ביקור.
// מסך הטעינה מחכה רק לתמונות של המסך הראשון (ראו animation/preloadList.js), לכל היותר 10 שניות.
// כשהוא נגמר, כל שאר המסכים של הפרויקטים מתחילים להיטען ברקע.
import { useEffect, useLayoutEffect, useRef } from 'react';
import { loader as settings } from '../../data/animations.js';
import { clamp } from '../../animation/math.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { HERO_IMAGE } from '../Hero.jsx';
import { startPreload, preloadProgress, creep, startBackground } from '../../animation/preloader.js';
import { SCENE, LAYERS, DESK, SCREENS, X_BOX, OBJECT_POSITION } from './loaderScene.js';
import styles from './Loader.module.css';

export default function Loader({ landsOnHero, onDone }) {
  const rootRef = useRef(null);
  const frameRef = useRef(null);
  const heroRef = useRef(null);
  const artRef = useRef(null);
  const artXRef = useRef(null);
  const fillRef = useRef(null);
  const numRef = useRef(null);
  const barRef = useRef(null);
  const xRef = useRef(null);
  const deskRef = useRef(null);
  const layerRefs = useRef([]);
  const screenRefs = useRef([]);

  // השכבות יושבות בדיוק כמו התמונה של הפתיח (ממלאת, 20% משמאל)
  useLayoutEffect(() => {
    const fit = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const k = Math.max(W / SCENE.width, H / SCENE.height);
      const w = SCENE.width * k;
      const h = SCENE.height * k;
      const box = {
        width: `${w}px`,
        height: `${h}px`,
        left: `${(W - w) * OBJECT_POSITION.x}px`,
        top: `${(H - h) * OBJECT_POSITION.y}px`,
      };
      Object.assign(artRef.current.style, box);
      Object.assign(artXRef.current.style, box);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const root = rootRef.current;
    const frame = frameRef.current;
    const on = (el, name = 'in') => el && el.setAttribute(`data-${name}`, 'true');

    // מתחילים לטעון את התמונות של המסך הראשון (פעם אחת בלבד)
    startPreload(window.location.pathname);

    // השלבים לפי ההתקדמות של הטעינה
    const s = settings.steps;
    const steps = [
      [s.xBox, () => on(xRef.current)],
      [s.desk, () => on(deskRef.current)],
      [s.plant, () => on(layerRefs.current[0])],
      [s.book, () => on(layerRefs.current[1])],
      [s.laptop, () => { on(layerRefs.current[2]); on(xRef.current, 'off'); }],
      [s.color, () => { on(frame, 'color'); on(root, 'color'); }],
      ...SCREENS.map((_, i) => [s.screensStart + i * s.screensGap, () => {
        on(screenRefs.current[i]);
        on(root, 'imgs');
      }]),
    ];

    let next = 0;
    let raf = 0;
    const timers = [];
    const minTime = reduce ? 300 : settings.minDuration;
    const start = performance.now();
    let last = start;
    let shown = 0;

    const finish = () => {
      // צוללים פנימה עד למסך מלא
      on(frame, 'dive');
      const diveTime = reduce ? 0 : settings.diveDuration;
      // בסוף מסך הטעינה: כל שאר המסכים מתחילים להיטען ברקע
      const done = () => {
        startBackground();
        onDone();
      };
      timers.push(setTimeout(() => {
        if (landsOnHero) {
          done();
        } else {
          // לא בדף הבית: הדף נעלם בעדינות ומגלה את העמוד
          on(root, 'out');
          timers.push(setTimeout(done, reduce ? 0 : 450));
        }
      }, diveTime + 50));
    };

    const tick = (now) => {
      // ההתקדמות: הכי פחות מבין הזמן המינימלי לבין הטעינה.
      // כשהטעינה איטית הפס זוחל לאט קדימה (ולא נעצר). הזמן המקסימלי נספר מהרגע שהדף התחיל להיפתח
      // (now הוא הזמן מאז), ואחריו ממשיכים בכל זאת
      const elapsed = now - start;
      const timeP = clamp(elapsed / minTime);
      const loadP = now >= settings.maxWait ? 1 : creep(preloadProgress(), elapsed, settings.creepTime);
      const target = Math.min(timeP, loadP);
      // הפס עולה בהדרגה ולא קופץ, גם כשהרבה תמונות נטענות ביחד
      const step = reduce ? 1 : (now - last) / settings.fastestFill;
      last = now;
      shown = Math.max(shown, Math.min(target, shown + step));
      const p = shown;
      const pct = p * 100;
      if (numRef.current) numRef.current.textContent = String(Math.round(pct));
      if (fillRef.current) fillRef.current.style.width = `${pct}%`;
      if (barRef.current) barRef.current.style.setProperty('--p', `${pct}%`);
      while (next < steps.length && p >= steps[next][0]) steps[next++][1]();
      if (p < 1) raf = requestAnimationFrame(tick);
      else timers.push(setTimeout(finish, reduce ? 0 : settings.pauseBeforeDive));
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [landsOnHero, onDone]);

  const pct = (v) => `${v}%`;

  return (
    <div ref={rootRef} className={styles.loader} role="status">
      {/* לקוראי מסך: הודעה אחת שקטה. המספר שרץ מוסתר מהם, כדי שלא יוקרא שוב ושוב */}
      <span className="visually-hidden">טוען את האתר</span>
      {/* פס הטעינה: לבן עם איקס, נהיה סגול כשהסגול נכנס */}
      <div ref={barRef} className={styles.bar} aria-hidden="true">
        <div className={styles.track}>
          <i ref={fillRef} className={styles.fill} />
          <svg className={styles.trackX} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            <line x1="0" y1="0" x2="100" y2="10" />
            <line x1="100" y1="0" x2="0" y2="10" />
          </svg>
        </div>
        <b className={styles.number}>
          <span ref={numRef}>0</span>%
        </b>
      </div>

      {/* הדף הלבן: תפריט ריק ומתחתיו הפתיח שנבנה */}
      <div ref={frameRef} className={styles.frame} aria-hidden="true">
        <div className={styles.head} />
        <div ref={heroRef} className={styles.hero}>
          <div ref={artRef} className={styles.art}>
            <img ref={deskRef} className={styles.desk} src={DESK} alt="" />
            {LAYERS.map((layer, i) => (
              <img
                key={layer.key}
                ref={(el) => { layerRefs.current[i] = el; }}
                className={styles.layer}
                src={layer.src}
                alt=""
                style={{
                  left: pct(layer.left),
                  top: pct(layer.top),
                  width: pct(layer.width),
                  height: pct(layer.height),
                  transformOrigin: layer.origin,
                }}
              />
            ))}
            {SCREENS.map((clip, i) => (
              <img
                key={clip}
                ref={(el) => { screenRefs.current[i] = el; }}
                className={styles.screen}
                src={HERO_IMAGE}
                alt=""
                style={{ clipPath: clip }}
              />
            ))}
          </div>
          <div className={styles.fade} />
          <div ref={artXRef} className={styles.art}>
            <svg className={styles.xSvg} viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} preserveAspectRatio="none">
              <g ref={xRef} className={styles.xBox}>
                <polygon points={`${X_BOX.x1},${X_BOX.y1} ${X_BOX.x2},${X_BOX.y1} ${X_BOX.x2},${X_BOX.y2} ${X_BOX.x1},${X_BOX.y2}`} />
                <line x1={X_BOX.x1} y1={X_BOX.y1} x2={X_BOX.x2} y2={X_BOX.y2} />
                <line x1={X_BOX.x2} y1={X_BOX.y1} x2={X_BOX.x1} y2={X_BOX.y2} />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
