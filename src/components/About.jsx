// קצת עליי: הטקסט והכלים בכרטיס, ולידו התמונה של תהילה.
// הכותרת, הכרטיס והתמונה מופיעים כשהם נכנסים למסך, בכל גלילה (ראו FadeIn).
import { about, owner } from '../data/site.js';
import FadeIn from './FadeIn.jsx';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className="container">
        <FadeIn as="h2" className="section-title">קצת עליי</FadeIn>
        <div className={styles.layout}>
          <FadeIn className={styles.card} group="about">
            {about.paragraphs.map((text) => (
              <p key={text} className={styles.paragraph}>{text}</p>
            ))}
            <h3 className={styles.toolsTitle}>הכלים שלי</h3>
            <ul className={styles.tools}>
              {about.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn className={styles.photo} group="about">
            <img src={about.photo} alt={owner.name} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
