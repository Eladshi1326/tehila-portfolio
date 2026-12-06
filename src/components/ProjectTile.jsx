// ריבוע של פרויקט בדף הבית: הלוגו על רקע בצבע המותג, שם, תיאור קצר וחץ.
// לחיצה פותחת את עמוד הפרויקט: המסגרת של הריבוע גדלה והופכת לעמוד, והלוגו עובר למקום של הכותרת (ראו ForwardLayer).
// data-part מסמן את שני החלקים של הריבוע בשביל המעבר: הריבוע הצבעוני (color) והחלק הלבן (info).
// הריבוע עולה למקום כשהוא נכנס למסך (ראו CategorySection).
import { Link } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { prefersReducedMotion } from '../animation/reducedMotion.js';
import Icon from './Icon.jsx';
import styles from './ProjectTile.module.css';

export default function ProjectTile({ project }) {
  const onClick = (event) => {
    // לחיצה עם מקש (פתיחה בלשונית חדשה) עובדת כרגיל
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    // באמצע מעבר לא מתחילים מעבר נוסף
    if (transitionStore.get().mode) {
      event.preventDefault();
      return;
    }
    transitionStore.rememberHomeScroll();
    if (prefersReducedMotion()) return;
    event.preventDefault();
    transitionStore.startForward(project);
  };

  return (
    <div className={styles.reveal} data-tile={project.id}>
      <Link to={`/projects/${project.id}`} className={styles.tile} onClick={onClick}>
        <div className={styles.logoArea} data-part="color" style={{ background: project.logoBackground }}>
          <img src={project.logo} alt={`הלוגו של ${project.name}`} />
        </div>
        <div className={styles.info} data-part="info">
          <div className={styles.text}>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.subtitle}>{project.subtitle}</p>
          </div>
          <span className={styles.arrow}>
            <Icon name="arrow" size={18} color="var(--color-primary)" strokeWidth={2} />
          </span>
        </div>
      </Link>
    </div>
  );
}
