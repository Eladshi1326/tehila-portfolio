// קצת עליי: הטקסט והכלים בכרטיס, ולידו התמונה של תהילה
import { about, owner } from '../data/site.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className="container">
        <h2 className="section-title">קצת עליי</h2>
        <div className={styles.layout}>
          <div className={styles.card}>
            {about.paragraphs.map((text) => (
              <p key={text} className={styles.paragraph}>{text}</p>
            ))}
            <h3 className={styles.toolsTitle}>הכלים שלי</h3>
            <ul className={styles.tools}>
              {about.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div className={styles.photo}>
            <img src={about.photo} alt={owner.name} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
