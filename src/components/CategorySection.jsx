// סקשן של קטגוריה בדף הבית: אייקון, כותרת, מספר הפרויקטים וכל הריבועים.
// הריבועים עולים למקום אחד אחרי השני כשהם נכנסים למסך.
import { useLayoutEffect, useRef } from 'react';
import { tiles as settings } from '../data/animations.js';
import { prefersReducedMotion } from '../animation/reducedMotion.js';
import { markRevealed, wasRevealed } from '../animation/revealMemory.js';
import Icon from './Icon.jsx';
import ProjectTile from './ProjectTile.jsx';
import styles from './CategorySection.module.css';

// מגלה ריבוע ומסמן שכבר נגלה
const reveal = (el) => {
  el.dataset.in = 'true';
  markRevealed(el.dataset.tile);
};

export default function CategorySection({ category, projects }) {
  const count = projects.length === 1 ? 'פרויקט אחד' : `${projects.length} פרויקטים`;
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const items = [...gridRef.current.querySelectorAll('[data-tile]')];
    const reduce = prefersReducedMotion();
    const timers = [];
    const waiting = [];

    // ריבועים שכבר עלו פעם אחת בביקור הזה מופיעים מיד
    items.forEach((el) => {
      if (reduce || wasRevealed(el.dataset.tile)) reveal(el);
      else waiting.push(el);
    });
    if (!waiting.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        visible.sort((a, b) => items.indexOf(a) - items.indexOf(b));
        visible.forEach((el, i) => {
          observer.unobserve(el);
          timers.push(setTimeout(() => reveal(el), i * settings.stagger));
        });
      },
      { threshold: settings.threshold },
    );
    waiting.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [projects]);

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

        <div ref={gridRef} className={styles.grid}>
          {projects.map((project) => (
            <ProjectTile key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
