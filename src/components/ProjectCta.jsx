// בסוף כל עמוד פרויקט: הזמנה לדבר עם תהילה על פרויקט דומה.
// הכפתור פותח וואטסאפ עם הודעה מוכנה שכבר כוללת את שם הפרויקט שראו.
import { owner } from '../data/site.js';
import FadeIn from './FadeIn.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import styles from './ProjectCta.module.css';

// ההודעה שמחכה בוואטסאפ, עם שם הפרויקט
const messageFor = (name) => `היי תהילה, ראיתי את הפרויקט ${name} בתיק העבודות שלך, ואשמח לדבר איתך על הפרויקט שלי.`;

export default function ProjectCta({ project }) {
  const link = `https://wa.me/${owner.whatsapp}?text=${encodeURIComponent(messageFor(project.name))}`;
  return (
    <section className={styles.section} aria-labelledby="project-cta-title">
      <div className="container">
        <FadeIn className={styles.card}>
          <div className={styles.text}>
            <h2 id="project-cta-title" className={styles.title}>רוצים פרויקט כמו {project.name}?</h2>
            <p className={styles.lead}>אשמח לשמוע על הרעיון שלכם ולחזור אליכם בהקדם, בשיחה קצרה בוואטסאפ</p>
          </div>
          <a className={styles.button} href={link} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={26} />
            <span>לשיחה בוואטסאפ</span>
            <span className="visually-hidden">(נפתח בחלון חדש)</span>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
