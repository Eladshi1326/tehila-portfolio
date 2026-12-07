// צור קשר: כרטיס רגוע עם טלפון, מייל ווואטסאפ. לחיצה מחייגת, פותחת מייל או פותחת שיחת וואטסאפ.
// הכותרת, שורת הטקסט ושלושת הפריטים מופיעים כשהם נכנסים למסך, הפריטים אחד אחרי השני (ראו FadeIn).
import { contact, owner, whatsappLink } from '../data/site.js';
import FadeIn from './FadeIn.jsx';
import Icon from './Icon.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import styles from './Contact.module.css';

// מייל ארוך במסך צר מאוד נשבר לשורה נוספת אחרי ה @ (ולא באמצע מילה)
function breakAfterAt(email) {
  const [name, domain] = email.split('@');
  return (
    <>
      {name}@<wbr />
      {domain}
    </>
  );
}

export default function Contact() {
  const items = [
    { icon: 'tel', label: 'טלפון', value: owner.phone, href: `tel:${owner.phone}` },
    { icon: 'mail', label: 'מייל', value: breakAfterAt(owner.email), href: `mailto:${owner.email}` },
    { icon: 'whatsapp', label: 'וואטסאפ', value: 'שליחת הודעה', href: whatsappLink, external: true },
  ];

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <FadeIn as="h2" className="section-title">צור קשר</FadeIn>
        <div className={styles.card}>
          <FadeIn as="p" className={styles.text}>{contact.text}</FadeIn>
          <ul className={styles.items}>
            {items.map((item) => (
              <FadeIn as="li" key={item.icon} group="contact">
                <a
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
                    {/* לקוראי מסך: הקישור נפתח בלשונית חדשה */}
                    {item.external && <span className="visually-hidden">(נפתח בחלון חדש)</span>}
                  </span>
                </a>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
