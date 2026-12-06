// הפתיח: תמונה גדולה של מחשב נייד, הכותרת, פסקה וכפתור לפרויקטים.
// בגלילה התמונה מתקרבת לאט והטקסט עולה ונעלם.
// בסוף מסך הטעינה כל הטקסטים מופיעים ביחד (המחלקה boom).
import { useRef } from 'react';
import { hero } from '../data/site.js';
import { heroScroll } from '../data/animations.js';
import { clamp } from '../animation/math.js';
import { prefersReducedMotion, scrollBehavior } from '../animation/reducedMotion.js';
import { focusSection } from '../animation/focus.js';
import useScrollFrame from '../animation/useScrollFrame.js';
import Button from './Button.jsx';
import styles from './Hero.module.css';

// תמונת הפתיח. מסך הטעינה משתמש באותה תמונה ובאותו מיקום בדיוק
export const HERO_IMAGE = '/images/hero.webp';
// התיאור של התמונה לקוראי מסך
const HERO_ALT = 'מחשב נייד על שולחן סגול ועל המסך עיצובים של אפליקציה, לידו עציץ ומחברת עם עט';

export default function Hero() {
  const imageRef = useRef(null);
  const textRef = useRef(null);

  // התמונה מתקרבת והטקסט עולה, לפי כמה גללנו
  useScrollFrame(() => {
    const image = imageRef.current;
    const text = textRef.current;
    if (!image || !text) return;
    const p = prefersReducedMotion() ? 0 : clamp(window.scrollY / (window.innerHeight * heroScroll.distance));
    image.style.transform = p ? `translateY(${p * heroScroll.imageDrop}px) scale(${1 + p * heroScroll.zoom})` : '';
    text.style.transform = p ? `translateY(${-p * heroScroll.textLift}px)` : '';
    text.style.opacity = p ? String(clamp(1 - p * heroScroll.textFade)) : '';
  });

  const scrollToProjects = (event) => {
    event.preventDefault();
    document.getElementById('sites')?.scrollIntoView({ behavior: scrollBehavior() });
    // גם הפוקוס של המקלדת עובר לפרויקטים
    focusSection('sites');
  };

  return (
    <section className={styles.hero} id="top">
      <img ref={imageRef} className={styles.image} src={HERO_IMAGE} alt={HERO_ALT} fetchPriority="high" />
      <div className={styles.fade} />

      <div className={`container ${styles.inner}`}>
        <div ref={textRef} className={styles.content}>
          <h1 className={`${styles.title} boom`}>
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          {/* הקו המעוגל מתחת לכותרת */}
          <svg className={`${styles.underline} boom`} viewBox="0 0 300 26" fill="none" aria-hidden="true">
            <path d="M6 16 C 80 6, 190 6, 294 12" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          </svg>

          <p className={`${styles.lead} boom`}>{hero.lead}</p>

          {/* הכפתור ברוחב הכותרת */}
          <div className="boom">
            <Button href="#sites" onClick={scrollToProjects} fullWidth>
              {hero.button}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
