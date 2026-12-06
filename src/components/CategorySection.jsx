// סקשן של קטגוריה בדף הבית: אייקון, כותרת, מספר הפרויקטים וכל הריבועים
import Icon from './Icon.jsx';
import ProjectTile from './ProjectTile.jsx';
import styles from './CategorySection.module.css';

export default function CategorySection({ category, projects }) {
  const count = projects.length === 1 ? 'פרויקט אחד' : `${projects.length} פרויקטים`;

  return (
    <section className={styles.section} id={category.id}>
      <div className="container">
        <div className={styles.head}>
          <div className={styles.titleRow}>
            <span className={styles.icon}>
              <Icon name={category.icon} size={30} color="var(--color-primary)" />
            </span>
            <div>
              <h2 className={styles.title}>{category.title}</h2>
              <p className={styles.subtitle}>{category.subtitle}</p>
            </div>
          </div>
          <span className={styles.count}>{count}</span>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectTile key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
