// עמוד של פרויקט אחד: פתיח בצבע המותג, ההדגמה בגלילה (שמציגה את כל המסכים), ועל הפרויקט.
// ההדגמה מחכה למסכים הראשונים שלה (ראו show/ShowGate.jsx).
// הכותרת והכרטיסים של "על הפרויקט" מופיעים כשהם נכנסים למסך, בכל גלילה (ראו FadeIn).
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { goalImages } from '../data/goalImages.js';
import { owner } from '../data/site.js';
import ProjectIntro from '../components/ProjectIntro.jsx';
import ProjectShow from '../components/show/ProjectShow.jsx';
import ShowGate from '../components/show/ShowGate.jsx';
import { prioritizeProject } from '../animation/preloader.js';
import FadeIn from '../components/FadeIn.jsx';
import ProjectCta from '../components/ProjectCta.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import usePageFocus from '../hooks/usePageFocus.js';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);
  usePageFocus();

  // המסכים של הפרויקט הזה עוברים לראש התור של הטעינה ברקע
  useEffect(() => {
    if (project) prioritizeProject(project.id, true);
  }, [project]);

  useEffect(() => {
    if (project) document.title = `${project.name} | ${owner.name}`;
  }, [project]);

  // כתובת של פרויקט שלא קיים
  if (!project) return <NotFoundPage />;

  // התמונה שליד המטרה (ראו data/goalImages.js)
  const shot = goalImages[project.id];

  return (
    <>
      {/* פתיח: פס בצבע המותג, הלוגו הוא הכותרת */}
      <ProjectIntro key={project.id} project={project} />

      {/* ההדגמה בגלילה: המחשב, הטלפון והלחיצות. עד שהמסכים הראשונים נטענו מוצג פס טעינה קטן במקומה */}
      <ShowGate key={project.id} project={project}>
        <ProjectShow project={project} />
      </ShowGate>

      {/* על הפרויקט: המטרה ומה יש בפרויקט, בשני כרטיסים באותו גובה */}
      <section className={styles.section}>
        <div className="container">
          <FadeIn as="h2" className="section-title">על הפרויקט</FadeIn>
          {/* רשימה ארוכה (8 שורות ומעלה): הכרטיסים אחד מעל השני, והרשימה בשני טורים לכל הרוחב */}
          <div className={`${styles.boxes} ${project.features.length >= 8 ? styles.long : ''}`}>
            {/* המטרה: הטקסט, ולידו תמונה של מסך מהפרויקט.
                במחשב, כשהכרטיס לכל הרוחב: הטקסט מימין והתמונה משמאל. בטאבלט ובטלפון התמונה מתחת לטקסט
                (טלפון ועמדה בטאבלט: לצד הטקסט). כשהכרטיסים זה לצד זה במחשב אין תמונה */}
            <FadeIn className={`${styles.box} ${shot ? `${styles.goal} ${styles[shot.kind]}` : ''}`} group="boxes">
              <div className={styles.goalText}>
                <h3 className={styles.boxTitle}>המטרה</h3>
                {/* המטרה יכולה להיות פסקה אחת או רשימה של כמה פסקאות */}
                <div className={styles.paragraphs}>
                  {[].concat(project.goal).map((paragraph) => (
                    <p key={paragraph} className={styles.boxText}>{paragraph}</p>
                  ))}
                </div>
              </div>
              {shot && (
                <FadeIn as="figure" className={styles.shot} delay={140}>
                  {/* מסך של אתר: פס עליון של דפדפן עם שלוש נקודות */}
                  {shot.kind === 'desktop' && (
                    <span className={styles.browserBar} aria-hidden="true">
                      <i /><i /><i />
                    </span>
                  )}
                  <img
                    className={styles.shotImage}
                    src={shot.src}
                    alt={shot.alt}
                    style={{ objectPosition: shot.focus }}
                    loading="lazy"
                    decoding="async"
                  />
                </FadeIn>
              )}
            </FadeIn>
            <FadeIn className={styles.box} group="boxes">
              <h3 className={styles.boxTitle}>מה יש בפרויקט</h3>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* בסוף: רוצים פרויקט כזה? כפתור לוואטסאפ עם הודעה מוכנה */}
      <ProjectCta project={project} />
    </>
  );
}
