// צור קשר: כרטיס רגוע עם טלפון, מייל ווואטסאפ. לחיצה מחייגת, פותחת מייל או פותחת שיחת וואטסאפ.
import { contact, owner, whatsappLink } from '../data/site.js';
import Icon from './Icon.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import styles from './Contact.module.css';

export default function Contact() {
  const items = [
    { icon: 'tel', label: 'טלפון', value: owner.phone, href: `tel:${owner.phone}` },
    { icon: 'mail', label: 'מייל', value: owner.email, href: `mailto:${owner.email}` },
    { icon: 'whatsapp', label: 'וואטסאפ', value: 'שליחת הודעה', href: whatsappLink, external: true },
  ];

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <h2 className="section-title">צור קשר</h2>
        <div className={styles.card}>
          <p className={styles.text}>{contact.text}</p>
          <div className={styles.items}>
            {items.map((item) => (
              <a
                key={item.icon}
                href={item.href}
                className={styles.item}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className={`${styles.icon} ${item.icon === 'whatsapp' ? styles.whatsapp : ''}`}>
                  {item.icon === 'whatsapp' ? (
                    <WhatsAppIcon size={30} />
                  ) : (
                    <Icon name={item.icon} size={28} color="var(--color-primary)" />
                  )}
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
