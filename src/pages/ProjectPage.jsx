// עמוד של פרויקט אחד: פתיח עם הלוגו, על הפרויקט, והמסכים
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import { owner } from '../data/site.js';
import Button from '../components/Button.jsx';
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
      {/* פתיח: שם, תיאור, והלוגו על רקע בצבע המותג */}
      <section className={styles.intro}>
        <div className={`container ${styles.introInner}`}>
          <div className={styles.introText}>
            <h1 className={styles.title}>{project.title || project.name}</h1>
            <p className={styles.subtitle}>{project.subtitle}</p>
            <p className={styles.about}>{project.about}</p>
            {project.note && <p className={styles.note}>{project.note}</p>}
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                לאתר החי
              </Button>
            )}
          </div>
          <div className={styles.logoCard} style={{ background: project.logoBackground }}>
            <img src={project.logo} alt={`הלוגו של ${project.name}`} />
          </div>
        </div>
      </section>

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
