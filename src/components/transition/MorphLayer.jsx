// השכבה של המעבר בין ריבוע לעמוד פרויקט: יושבת מתחת לתפריט העליון ומעל העמוד.
// page: החלק הלבן של הריבוע, שגדל לרקע של העמוד. band: הריבוע הצבעוני, שגדל לפס הפתיח.
// texts: מקום לעותק של השם, התיאור והחץ. logo: הלוגו שעובר בין הריבוע לכותרת.
// measure: פתיח אמיתי ומוסתר של עמוד הפרויקט, כדי למדוד את המקומות הסופיים בדיוק.
// השכבה מוסתרת עד שמציבים את החלקים (data-ready).
import ProjectIntro from '../ProjectIntro.jsx';
import styles from './PageTransition.module.css';

export default function MorphLayer({ project, nodes, measure }) {
  const keep = (key) => (el) => {
    nodes.current[key] = el;
  };
  return (
    <div ref={keep('root')} className={styles.layer} aria-hidden="true">
      <div ref={keep('page')} className={styles.part} />
      <div ref={keep('band')} className={styles.part} style={{ background: project.logoBackground }} />
      <div ref={keep('texts')} />
      <img ref={keep('logo')} className={styles.logo} src={project.logo} alt="" />
      {measure && (
        <div ref={keep('measure')} className={styles.measure}>
          <ProjectIntro project={project} />
        </div>
      )}
    </div>
  );
}
