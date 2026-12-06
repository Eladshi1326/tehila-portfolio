// עמוד של פרויקט אחד: פתיח בצבע המותג, ההדגמה בגלילה, על הפרויקט, והמסכים
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { owner } from '../data/site.js';
import ProjectIntro from '../components/ProjectIntro.jsx';
import ProjectShow from '../components/show/ProjectShow.jsx';
import Icon from '../components/Icon.jsx';
import ScreenGallery from '../components/ScreenGallery.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams();
  const project = getProject(id);

  useEffect(() => {
    if (project) document.title = `${project.title || project.name} | ${owner.name}`;
  }, [project]);

  // כתובת של פרויקט שלא קיים
  if (!project) return <NotFoundPage />;

  return (
    <>
      {/* פתיח: פס בצבע המותג, הלוגו הוא הכותרת */}
      <ProjectIntro project={project} />

      {/* ההדגמה בגלילה: המחשב, הטלפון והלחיצות */}
      <ProjectShow project={project} />

      {/* על הפרויקט: המטרה ומה יש בפרויקט, בשני כרטיסים באותו גובה */}
      <section className={styles.section}>
        <div className="container">
          <h2 className="section-title">על הפרויקט</h2>
          <div className={styles.boxes}>
            <div className={styles.box}>
              <h3 className={styles.boxTitle}>המטרה</h3>
              <p className={styles.boxText}>{project.goal}</p>
            </div>
            <div className={styles.box}>
              <h3 className={styles.boxTitle}>מה יש בפרויקט</h3>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span className={styles.check}>
                      <Icon name="check" size={18} color="var(--color-primary)" strokeWidth={2.4} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* המסכים */}
      <section className={`${styles.section} ${styles.last}`}>
        <div className="container">
          <h2 className="section-title">המסכים</h2>
          <ScreenGallery project={project} />
        </div>
      </section>
    </>
  );
}
