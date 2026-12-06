// הפתיח: תמונה גדולה של מחשב נייד, הכותרת, פסקה וכפתור לפרויקטים
import { hero } from '../data/site.js';
import Button from './Button.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  const scrollToProjects = (event) => {
    event.preventDefault();
    document.getElementById('sites')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="top">
      <img className={styles.image} src="/images/hero.webp" alt="" fetchPriority="high" />
      <div className={styles.fade} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            {hero.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          {/* הקו המעוגל מתחת לכותרת */}
          <svg className={styles.underline} viewBox="0 0 300 26" fill="none" aria-hidden="true">
            <path d="M6 16 C 80 6, 190 6, 294 12" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          </svg>

          <p className={styles.lead}>{hero.lead}</p>

          {/* הכפתור ברוחב הכותרת */}
          <Button href="#sites" onClick={scrollToProjects} fullWidth>
            {hero.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
