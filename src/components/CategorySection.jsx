// סקשן של קטגוריה בדף הבית: האייקון של הקטגוריה, כותרת, שורת תיאור וכל הריבועים.
// כשהסקשן נכנס למסך האייקון והכותרת מגיעים מהצד, שורת התיאור מעט אחריהם,
// והריבועים עולים למקום אחד אחרי השני (ראו ProjectTile). כל זה חוזר בכל גלילה.
import { reveal } from '../data/animations.js';
import CategoryIcon from './CategoryIcon.jsx';
import FadeIn from './FadeIn.jsx';
import ProjectTile from './ProjectTile.jsx';
import styles from './CategorySection.module.css';

export default function CategorySection({ category, projects }) {
  return (
    <section className={styles.section} id={category.id}>
      <div className="container">
        <div className={styles.head}>
          <div className={styles.titleRow}>
            <FadeIn as="span" variant="side" className={styles.icon}>
              <CategoryIcon id={category.id} />
            </FadeIn>
            <div>
              <FadeIn as="h2" variant="side" className={styles.title}>{category.title}</FadeIn>
              <FadeIn as="p" variant="side" delay={reveal.subtitleDelay} className={styles.subtitle}>
                {category.subtitle}
              </FadeIn>
            </div>
          </div>
        </div>

        <ul className={styles.grid}>
          {projects.map((project) => (
            <ProjectTile key={project.id} project={project} group={category.id} />
          ))}
        </ul>
      </div>
    </section>
  );
}
