// הכפתור הראשי של האתר: סגול עם צל מתחת וחץ.
// href: כתובת חיצונית או קישור בתוך העמוד. onClick: פעולה בלחיצה.
import Icon from './Icon.jsx';
import styles from './Button.module.css';

export default function Button({ children, href, onClick, external = false, fullWidth = false }) {
  const className = `${styles.button} ${fullWidth ? styles.full : ''}`;
  const content = (
    <>
      <span>{children}</span>
      {/* לקוראי מסך: הקישור נפתח בלשונית חדשה */}
      {external && <span className="visually-hidden">(נפתח בחלון חדש)</span>}
      <Icon name="arrow" size={22} strokeWidth={2.2} />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
}
