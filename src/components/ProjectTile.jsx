// ריבוע של פרויקט בדף הבית: הלוגו על רקע בצבע המותג, שם, תיאור קצר וחץ.
// לחיצה פותחת את עמוד הפרויקט: ריבוע הלוגו גדל למסך מלא ונהיה הפתיח של העמוד.
// הריבוע עולה למקום כשהוא נכנס למסך (ראו CategorySection).
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { prefersReducedMotion } from '../animation/reducedMotion.js';
import Icon from './Icon.jsx';
import styles from './ProjectTile.module.css';

// מיקום של אלמנט על המסך, כמספרים פשוטים
const boxOf = (el) => {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
};

export default function ProjectTile({ project }) {
  const logoAreaRef = useRef(null);
  const logoRef = useRef(null);

  const onClick = (event) => {
    // לחיצה עם מקש (פתיחה בלשונית חדשה) עובדת כרגיל
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    transitionStore.rememberHomeScroll();
    if (prefersReducedMotion()) return;
    event.preventDefault();
    if (transitionStore.get().mode) return;
    transitionStore.startForward(project, {
      box: boxOf(logoAreaRef.current),
      logo: boxOf(logoRef.current),
      radius: parseFloat(getComputedStyle(event.currentTarget).borderTopLeftRadius) || 0,
    });
  };

  return (
    <div className={styles.reveal} data-tile={project.id}>
      <Link to={`/projects/${project.id}`} className={styles.tile} onClick={onClick}>
        <div ref={logoAreaRef} className={styles.logoArea} style={{ background: project.logoBackground }}>
          <img ref={logoRef} src={project.logo} alt={`הלוגו של ${project.name}`} />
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
    </div>
  );
}
