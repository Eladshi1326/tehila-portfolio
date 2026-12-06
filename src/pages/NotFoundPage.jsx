// עמוד לכתובת שלא קיימת באתר
import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>העמוד לא נמצא</h1>
        <p className={styles.text}>ייתכן שהכתובת השתנתה, ואפשר לחזור לדף הבית ולמצוא שם את כל הפרויקטים.</p>
        <Link to="/" className={styles.link}>לדף הבית</Link>
      </div>
    </section>
  );
}
