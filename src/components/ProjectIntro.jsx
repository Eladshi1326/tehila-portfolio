// הפתיח של עמוד פרויקט: פס בגובה המסך בצבע של המותג, והלוגו עצמו הוא הכותרת.
// צבע הטקסט נבחר לבד לפי הרקע (כהה על רקע בהיר, בהיר על רקע כהה).
// אותו רכיב משמש גם בעמוד וגם בשכבת המעבר מהריבוע, כדי שהמעבר ינחת בדיוק במקום.
// variant: 'page' בעמוד עצמו, 'overlay' בשכבת המעבר.
// textsShown: האם הכותרת המשנית והטקסט גלויים (בעמוד הם מופיעים לבד אחרי רגע).
import { forwardRef, useEffect, useState } from 'react';
import { textColorsFor } from '../animation/color.js';
import Button from './Button.jsx';
import styles from './ProjectIntro.module.css';

const ProjectIntro = forwardRef(function ProjectIntro({ project, variant = 'page', textsShown, logoRef, textsRef }, ref) {
  const colors = textColorsFor(project.logoBackground || '#FFFFFF');
  const [shown, setShown] = useState(variant !== 'page' ? Boolean(textsShown) : false);

  // בעמוד: הטקסטים מופיעים אחרי שהפתיח כבר במקום
  useEffect(() => {
    if (variant !== 'page') return undefined;
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(raf);
  }, [variant]);

  const style = {
    '--brand': project.logoBackground,
    '--text': colors.strong,
    '--text-soft': colors.soft,
  };
  const title = project.title || project.name;
  const Title = variant === 'page' ? 'h1' : 'div';
  let i = 0;
  const pin = () => ({ 'data-pin': '', style: { '--i': i++ } });

  return (
    <section ref={ref} className={styles.band} style={style} data-shown={shown ? 'true' : undefined}>
      <div className={`container ${styles.inner}`}>
        <Title className={styles.title}>
          <img ref={logoRef} className={styles.logo} src={project.logo} alt={title} />
        </Title>
        <div ref={textsRef} className={styles.texts}>
          <p className={styles.subtitle} {...pin()}>{project.subtitle}</p>
          <p className={styles.about} {...pin()}>{project.about}</p>
          {project.note && <p className={styles.note} {...pin()}>{project.note}</p>}
          {project.liveUrl && (
            <div className={styles.live} {...pin()}>
              <Button href={project.liveUrl} external>
                לאתר החי
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

export default ProjectIntro;
