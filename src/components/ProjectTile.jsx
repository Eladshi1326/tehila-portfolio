// ריבוע של פרויקט בדף הבית: הלוגו על רקע בצבע המותג, שם, תיאור קצר וחץ.
// לחיצה פותחת את עמוד הפרויקט.
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import styles from './ProjectTile.module.css';

export default function ProjectTile({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className={styles.tile}>
      <div className={styles.logoArea} style={{ background: project.logoBackground }}>
        <img src={project.logo} alt={`הלוגו של ${project.name}`} loading="lazy" />
      </div>
      <div className={styles.info}>
        <div className={styles.text}>
          <h3 className={styles.name}>{project.name}</h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </div>
        <span className={styles.arrow}>
          <Icon name="arrow" size={18} color="var(--color-primary)" strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}
