// הפתיח של עמוד פרויקט: פס בצבע של המותג בגובה התוכן, והלוגו עצמו הוא הכותרת.
// מותג בהיר מאוד (לבן, תכלת חיוור וכו'): הפס בקרם של האתר, כך שהעמוד נראה כמשטח קרם אחד.
// צבע הטקסט נבחר לבד לפי הרקע (כהה על רקע בהיר, בהיר על רקע כהה).
// אחרי שהמעבר לעמוד נגמר, רק הכותרת נכתבת כמו הקלדה. כשהיא נגמרת, הטקסט, ההערה והכפתור לאתר החי מופיעים בפייד אין,
// ומופיעים שוב בכל פעם שגוללים חזרה אליהם (ראו FadeIn). הלוגו וכותרת המשנה לא זזים, הם חלק מהמעבר לעמוד.
import { useState } from 'react';
import { isPale, textColorsFor } from '../animation/color.js';
import { pageTransition as settings, show } from '../data/animations.js';
import Button from './Button.jsx';
import FadeIn from './FadeIn.jsx';
import TypeText from './typing/TypeText.jsx';
import useUnlocked from '../hooks/useUnlocked.js';
import styles from './ProjectIntro.module.css';

export default function ProjectIntro({ project }) {
  const brand = project.logoBackground || '#FFFFFF';
  const pale = isPale(brand);
  // הטקסט נבחר לפי הרקע שרואים בפועל (הקרם, או צבע המותג)
  const colors = textColorsFor(pale ? show.stageStart : brand);
  // הדף פתוח: אין מסך טעינה ואין מעבר באמצע
  const unlocked = useUnlocked();
  // קודם כותרת המשנה נכתבת עד הסוף, ורק אז שאר הטקסט מופיע
  const [typed, setTyped] = useState(false);
  const open = unlocked && typed;

  const style = {
    '--brand': pale ? 'var(--color-bg)' : brand,
    '--text': colors.strong,
    '--text-soft': colors.soft,
  };
  return (
    <section className={styles.band} style={style}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>
          <img className={styles.logo} src={project.logo} alt={project.name} />
        </h1>
        <div className={styles.texts}>
          <TypeText text={project.subtitle} className={styles.subtitle} speed={settings.typeTitleSpeed} linger onDone={() => setTyped(true)} />
          <FadeIn as="p" className={styles.about} gate={open}>{project.about}</FadeIn>
          {project.note && (
            <FadeIn as="p" className={styles.note} gate={open} delay={80}>{project.note}</FadeIn>
          )}
          {project.liveUrl && (
            <FadeIn className={styles.live} gate={open} delay={160}>
              <Button href={project.liveUrl} external>
                לאתר החי
              </Button>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
