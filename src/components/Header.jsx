// התפריט העליון: השם מימין, הקישורים באמצע. נשאר קבוע למעלה בזמן הגלילה.
// בטלפון הקישורים נפתחים מכפתור תפריט (אסקייפ סוגר ומחזיר את הפוקוס לכפתור).
// בסוף מסך הטעינה השם והקישורים מופיעים ביחד עם הפתיח (המחלקה boom).
// הדבר הראשון שמגיעים אליו במקלדת הוא קישור "דלג לתוכן הראשי", שמופיע רק כשמגיעים אליו.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks, owner } from '../data/site.js';
import useActiveSection from '../hooks/useActiveSection.js';
import { transitionStore } from '../animation/transitionStore.js';
import { scrollBehavior } from '../animation/reducedMotion.js';
import { focusMain, focusSection } from '../animation/focus.js';
import Icon from './Icon.jsx';
import styles from './Header.module.css';

const SECTION_IDS = navLinks.map((link) => link.target);
const NAV_ID = 'main-nav';

export default function Header({ inert = false }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const onHome = pathname === '/';
  const active = useActiveSection(SECTION_IDS, onHome);

  // אסקייפ סוגר את התפריט הפתוח ומחזיר את הפוקוס לכפתור התפריט
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // באמצע מעבר בין ריבוע לעמוד פרויקט מתעלמים מלחיצות בתפריט
  const busy = () => Boolean(transitionStore.get().mode);

  // לחיצה על קישור: בדף הבית גוללים לסקשן (והפוקוס עובר אליו), בעמוד אחר עוברים לדף הבית ולסקשן
  // (מעמוד פרויקט זה מפעיל את החזרה לריבוע, ראו useRouteHold)
  const goTo = (event, target) => {
    event.preventDefault();
    if (busy()) return;
    setMenuOpen(false);
    if (onHome) {
      if (target === 'top') window.scrollTo({ top: 0, behavior: scrollBehavior() });
      else document.getElementById(target)?.scrollIntoView({ behavior: scrollBehavior() });
      focusSection(target);
    } else {
      navigate(target === 'top' ? '/' : `/#${target}`);
    }
  };

  // דילוג לתוכן הראשי: הפוקוס עובר לאזור הראשי, בלי לשנות את הכתובת
  const skipToMain = (event) => {
    event.preventDefault();
    focusMain({ scroll: true });
  };

  return (
    <header className={styles.header} inert={inert}>
      <a href="#main" className={styles.skipLink} onClick={skipToMain}>
        דלג לתוכן הראשי
      </a>
      <div className={`container ${styles.inner}`}>
        <div className={styles.side}>
          <Link to="/" className={`${styles.logo} boom`} onClick={(e) => goTo(e, 'top')}>
            {owner.name}
          </Link>
        </div>

        {/* כפתור התפריט לפני הקישורים בסדר של המקלדת (במסך הוא נשאר בצד), כדי שאחרי הפתיחה טאב יגיע ישר לקישורים */}
        <div className={`${styles.side} ${styles.sideEnd}`}>
          <button
            ref={menuButtonRef}
            type="button"
            className={`${styles.menuButton} boom`}
            onClick={() => !busy() && setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls={NAV_ID}
            aria-label={menuOpen ? 'סגירת התפריט' : 'פתיחת התפריט'}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={26} strokeWidth={2} />
          </button>
        </div>

        <nav id={NAV_ID} className={`${styles.nav} ${menuOpen ? styles.open : ''} boom`} aria-label="תפריט ראשי">
          <ul className={styles.list}>
            {navLinks.map((link) => (
              <li key={link.target}>
                <a
                  href={link.target === 'top' ? '/' : `/#${link.target}`}
                  className={`${styles.link} ${active === link.target ? styles.active : ''}`}
                  aria-current={active === link.target ? 'location' : undefined}
                  onClick={(e) => goTo(e, link.target)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
