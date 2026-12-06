// כפתור וואטסאפ צף: עגול, ירוק, בפינה השמאלית התחתונה (בימין יושב כפתור הנגישות)
import { whatsappLink } from '../data/site.js';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import styles from './WhatsAppFloat.module.css';

export default function WhatsAppFloat() {
  return (
    // אזור משלו, כדי שקוראי מסך ימצאו אותו
    <aside aria-label="וואטסאפ">
    <a
      className={styles.float}
      data-float=""
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="שליחת הודעה בוואטסאפ (נפתח בחלון חדש)"
    >
      <WhatsAppIcon size={32} />
    </a>
    </aside>
  );
}
