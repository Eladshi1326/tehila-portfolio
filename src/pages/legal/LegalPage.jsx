// עמוד משפטי אחד: תנאי שימוש, מדיניות פרטיות או הצהרת נגישות.
// הטקסטים עצמם נמצאים ב data/legal.js
import { useEffect } from 'react';
import { legalPages } from '../../data/legal.js';
import { owner } from '../../data/site.js';
import styles from './LegalPage.module.css';

export default function LegalPage({ doc }) {
  const page = legalPages[doc];

  useEffect(() => {
    document.title = `${page.title} | ${owner.name}`;
  }, [page]);

  return (
    <article className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{page.title}</h1>
        <p className={styles.updated}>עודכן לאחרונה: {page.updated}</p>
        <p className={styles.intro}>{page.intro}</p>

        {page.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
            {section.items && (
              <ul className={styles.list}>
                {section.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
