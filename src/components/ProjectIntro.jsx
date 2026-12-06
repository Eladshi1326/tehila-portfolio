// הפתיח של עמוד פרויקט: פס בצבע של המותג בגובה התוכן, והלוגו עצמו הוא הכותרת.
// צבע הטקסט נבחר לבד לפי הרקע (כהה על רקע בהיר, בהיר על רקע כהה).
// אחרי שהמעבר לעמוד נגמר, רק הכותרת נכתבת כמו הקלדה. הטקסט, ההערה והכפתור לאתר החי מופיעים בפייד אין.
import { textColorsFor } from '../animation/color.js';
import { pageTransition as settings } from '../data/animations.js';
import Button from './Button.jsx';
import TypeText from './typing/TypeText.jsx';
import useUnlocked from '../hooks/useUnlocked.js';
import styles from './ProjectIntro.module.css';

export default function ProjectIntro({ project }) {
  const colors = textColorsFor(project.logoBackground || '#FFFFFF');
  // הדף פתוח: אין מסך טעינה ואין מעבר באמצע
  const unlocked = useUnlocked();

  const style = {
    '--brand': project.logoBackground,
    '--text': colors.strong,
    '--text-soft': colors.soft,
  };
  const title = project.title || project.name;
  return (
    <section className={styles.band} style={style} data-shown={unlocked ? 'true' : undefined}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>
          <img className={styles.logo} src={project.logo} alt={title} />
        </h1>
        <div className={styles.texts}>
          <TypeText text={project.subtitle} className={styles.subtitle} speed={settings.typeTitleSpeed} linger />
          <p className={styles.about} data-pin="">{project.about}</p>
          {project.note && (
            <p className={styles.note} data-pin="">{project.note}</p>
          )}
          {project.liveUrl && (
            <div className={styles.live} data-pin="">
              <Button href={project.liveUrl} external>
                לאתר החי
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
