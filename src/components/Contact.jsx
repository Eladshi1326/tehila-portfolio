// צור קשר: כרטיס רגוע עם טלפון ומייל. לחיצה מחייגת או פותחת הודעת מייל.
import { contact, owner } from '../data/site.js';
import Icon from './Icon.jsx';
import styles from './Contact.module.css';

export default function Contact() {
  const items = [
    { icon: 'tel', label: 'טלפון', value: owner.phone, href: `tel:${owner.phone}` },
    { icon: 'mail', label: 'מייל', value: owner.email, href: `mailto:${owner.email}` },
  ];

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <h2 className="section-title">צור קשר</h2>
        <div className={styles.card}>
          <p className={styles.text}>{contact.text}</p>
          <div className={styles.items}>
            {items.map((item) => (
              <a key={item.icon} href={item.href} className={styles.item}>
                <span className={styles.icon}>
                  <Icon name={item.icon} size={28} color="var(--color-primary)" />
                </span>
                <span className={styles.details}>
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.value}>{item.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
