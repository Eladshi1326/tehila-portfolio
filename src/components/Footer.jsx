// הפוטר בתחתית כל עמוד: זכויות ופרטי קשר
import { owner } from '../data/site.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>© {new Date().getFullYear()} {owner.name}</span>
        <span className={styles.contacts}>
          <a href={`tel:${owner.phone}`}>{owner.phone}</a>
          <a href={`mailto:${owner.email}`}>{owner.email}</a>
        </span>
      </div>
    </footer>
  );
}
