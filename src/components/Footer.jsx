// הפוטר בתחתית כל עמוד: שם, טלפון ומייל בשורה אחת, ומתחת זכויות וקישורים לעמודים המשפטיים.
// כשהפוטר נכנס למסך, כפתורי הוואטסאפ והנגישות הצפים עולים מעליו כדי לא להסתיר אותו.
import { Link } from 'react-router-dom';
import { owner } from '../data/site.js';
import { legalLinks } from '../data/legal.js';
import useLiftFloats from '../hooks/useLiftFloats.js';
import styles from './Footer.module.css';

export default function Footer({ inert = false }) {
  const ref = useLiftFloats();

  return (
    <footer ref={ref} className={styles.footer} inert={inert}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.contacts}>
          <span className={styles.name}>{owner.name}</span>
          <a href={`tel:${owner.phone}`} className={styles.ltr}>
            {owner.phone}
          </a>
          <a href={`mailto:${owner.email}`} className={styles.ltr}>
            {owner.email}
          </a>
        </div>

        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} כל הזכויות שמורות</span>
          <nav aria-label="מידע משפטי" className={styles.links}>
            {legalLinks.map((page) => (
              <Link key={page.path} to={page.path}>
                {page.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
