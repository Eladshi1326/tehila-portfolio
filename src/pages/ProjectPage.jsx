// עמוד של פרויקט אחד: פתיח בצבע המותג, ההדגמה בגלילה (שמציגה את כל המסכים), ועל הפרויקט.
// ההדגמה מחכה למסכים הראשונים שלה (ראו show/ShowGate.jsx).
// הכותרות והטקסטים של "על הפרויקט" נכתבים כמו הקלדה כשהם נכנסים למסך.
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { owner } from '../data/site.js';
import { pageTransition as typing } from '../data/animations.js';
import ProjectIntro from '../components/ProjectIntro.jsx';
import ProjectShow from '../components/show/ProjectShow.jsx';
import ShowGate from '../components/show/ShowGate.jsx';
import { prioritizeProject } from '../animation/preloader.js';
import Icon from '../components/Icon.jsx';
import TypeText from '../components/typing/TypeText.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);

  // המסכים של הפרויקט הזה עוברים לראש התור של הטעינה ברקע
  useEffect(() => {
    if (project) prioritizeProject(project.id);
  }, [project]);

  useEffect(() => {
    if (project) document.title = `${project.title || project.name} | ${owner.name}`;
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
          <TypeText as="h2" className="section-title" text="על הפרויקט" speed={typing.typeTitleSpeed} onView />
          <div className={styles.boxes}>
            <div className={styles.box}>
              <TypeText as="h3" className={styles.boxTitle} text="המטרה" speed={typing.typeTitleSpeed} onView />
              <TypeText className={styles.boxText} text={project.goal} onView />
            </div>
            <div className={styles.box}>
              <TypeText as="h3" className={styles.boxTitle} text="מה יש בפרויקט" speed={typing.typeTitleSpeed} onView />
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span className={styles.check}>
                      <Icon name="check" size={18} color="var(--color-primary)" strokeWidth={2.4} />
                    </span>
                    <TypeText as="span" text={feature} onView />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
