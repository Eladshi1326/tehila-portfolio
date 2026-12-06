// עמוד של פרויקט אחד: פתיח בצבע המותג, ההדגמה בגלילה (שמציגה את כל המסכים), ועל הפרויקט.
// ההדגמה מחכה למסכים הראשונים שלה (ראו show/ShowGate.jsx).
// הכותרות והטקסטים של "על הפרויקט" נכתבים כמו הקלדה כשהם נכנסים למסך.
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { owner } from '../data/site.js';
import ProjectIntro from '../components/ProjectIntro.jsx';
import ProjectShow from '../components/show/ProjectShow.jsx';
import ShowGate from '../components/show/ShowGate.jsx';
import { prioritizeProject } from '../animation/preloader.js';
import FadeIn from '../components/FadeIn.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import usePageFocus from '../hooks/usePageFocus.js';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);
  usePageFocus();

  // המסכים של הפרויקט הזה עוברים לראש התור של הטעינה ברקע
  useEffect(() => {
    if (project) prioritizeProject(project.id);
  }, [project]);

  useEffect(() => {
    if (project) document.title = `${project.name} | ${owner.name}`;
  }, [project]);

  // כתובת של פרויקט שלא קיים
  if (!project) return <NotFoundPage />;

  return (
    <>
      {/* פתיח: פס בצבע המותג, הלוגו הוא הכותרת */}
      <ProjectIntro key={project.id} project={project} />

      {/* ההדגמה בגלילה: המחשב, הטלפון והלחיצות. עד שהמסכים הראשונים נטענו מוצג פס טעינה קטן במקומה */}
      <ShowGate key={project.id} project={project}>
        <ProjectShow project={project} />
      </ShowGate>

      {/* על הפרויקט: המטרה ומה יש בפרויקט, בשני כרטיסים באותו גובה */}
      <section className={`${styles.section} ${styles.last}`}>
        <div className="container">
          <FadeIn as="h2" className="section-title">על הפרויקט</FadeIn>
          <div className={styles.boxes}>
            <FadeIn className={styles.box}>
              <h3 className={styles.boxTitle}>המטרה</h3>
              <p className={styles.boxText}>{project.goal}</p>
            </FadeIn>
            <FadeIn className={styles.box} delay={120}>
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
    </>
  );
}
