// הפתיח: תמונה גדולה של מחשב נייד, הכותרת, פסקה וכפתור לפרויקטים.
// בגלילה הפתיח לא זז: התמונה לא גדלה והטקסט לא נעלם.
// הפתיח עצמו כולו סגול, והתמונה ממשיכה מתחת לתחתית שלו לאזור נוסף,
// ושם היא נעלמת לאט לתוך הקרם של האתר, כך שאין שום קו בין הפתיח לסקשן הבא.
// בסוף מסך הטעינה כל הטקסטים מופיעים ביחד (המחלקה boom).
import { hero } from '../data/site.js';
import { scrollBehavior } from '../animation/reducedMotion.js';
import { focusSection } from '../animation/focus.js';
import Button from './Button.jsx';
import styles from './Hero.module.css';

// תמונת הפתיח. מסך הטעינה משתמש באותה תמונה ובאותו מיקום בדיוק
export const HERO_IMAGE = '/images/hero.webp';
// התיאור של התמונה לקוראי מסך
const HERO_ALT = 'מחשב נייד על שולחן סגול ועל המסך עיצובים של אפליקציה, לידו עציץ ומחברת עם עט';

export default function Hero() {
  const scrollToProjects = (event) => {
    event.preventDefault();
    document.getElementById('sites')?.scrollIntoView({ behavior: scrollBehavior() });
    // גם הפוקוס של המקלדת עובר לפרויקטים
    focusSection('sites');
  };

  return (
    <section className={styles.hero} id="top">
      {/* התמונה וההצללה, על רקע סגול, ארוכות מהפתיח ונעלמות למטה לתוך הקרם */}
      <div className={styles.media}>
        <img
          className={styles.image}
          src={HERO_IMAGE}
          alt={HERO_ALT}
          fetchPriority="high"
        />
        <div className={styles.fade} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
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
