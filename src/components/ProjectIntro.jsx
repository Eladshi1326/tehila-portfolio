// הפתיח של עמוד פרויקט: פס בצבע של המותג בגובה התוכן, והלוגו עצמו הוא הכותרת.
// צבע הטקסט נבחר לבד לפי הרקע (כהה על רקע בהיר, בהיר על רקע כהה).
// אחרי שהמעבר לעמוד נגמר, הכותרת המשנית, הטקסט וההערה נכתבים אחד אחרי השני כמו הקלדה,
// ובסוף מופיע הכפתור לאתר החי.
import { useState } from 'react';
import { textColorsFor } from '../animation/color.js';
import { pageTransition as settings } from '../data/animations.js';
import Button from './Button.jsx';
import TypeText from './typing/TypeText.jsx';
import styles from './ProjectIntro.module.css';

export default function ProjectIntro({ project }) {
  const colors = textColorsFor(project.logoBackground || '#FFFFFF');
  // כמה טקסטים כבר נכתבו עד הסוף
  const [typed, setTyped] = useState(0);

  const style = {
    '--brand': project.logoBackground,
    '--text': colors.strong,
    '--text-soft': colors.soft,
  };
  const title = project.title || project.name;
  const lines = [
    { text: project.subtitle, className: styles.subtitle, speed: settings.typeTitleSpeed },
    { text: project.about, className: styles.about, speed: settings.typeSpeed },
    project.note && { text: project.note, className: styles.note, speed: settings.typeSpeed },
  ].filter(Boolean);
  const allTyped = typed >= lines.length;

  return (
    <section className={styles.band} style={style} data-shown={allTyped ? 'true' : undefined}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>
          <img className={styles.logo} src={project.logo} alt={title} />
        </h1>
        <div className={styles.texts}>
          {lines.map((line, i) => (
            <TypeText
              key={line.className}
              text={line.text}
              className={line.className}
              speed={line.speed}
              go={typed >= i}
              linger={i === lines.length - 1}
              onDone={() => setTyped((n) => Math.max(n, i + 1))}
            />
          ))}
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
