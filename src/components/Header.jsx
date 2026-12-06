// התפריט העליון: השם מימין, הקישורים באמצע. נשאר קבוע למעלה בזמן הגלילה.
// בטלפון הקישורים נפתחים מכפתור תפריט.
// בסוף מסך הטעינה השם והקישורים מופיעים ביחד עם הפתיח (המחלקה boom).
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks, owner } from '../data/site.js';
import useActiveSection from '../hooks/useActiveSection.js';
import { transitionStore } from '../animation/transitionStore.js';
import Icon from './Icon.jsx';
import styles from './Header.module.css';

const SECTION_IDS = navLinks.map((link) => link.target);

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const onHome = pathname === '/';
  const active = useActiveSection(SECTION_IDS, onHome);

  // באמצע מעבר בין ריבוע לעמוד פרויקט מתעלמים מלחיצות בתפריט
  const busy = () => Boolean(transitionStore.get().mode);

  // לחיצה על קישור: בדף הבית גוללים לסקשן, בעמוד אחר עוברים לדף הבית ולסקשן
  // (מעמוד פרויקט זה מפעיל את החזרה לריבוע, ראו useRouteHold)
  const goTo = (event, target) => {
    event.preventDefault();
    if (busy()) return;
    setMenuOpen(false);
    if (onHome) {
      if (target === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(target === 'top' ? '/' : `/#${target}`);
    }
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.side}>
          <Link to="/" className={`${styles.logo} boom`} onClick={(e) => goTo(e, 'top')}>
            {owner.name}
          </Link>
        </div>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''} boom`} aria-label="תפריט ראשי">
          {navLinks.map((link) => (
            <a
              key={link.target}
              href={link.target === 'top' ? '/' : `/#${link.target}`}
              className={`${styles.link} ${active === link.target ? styles.active : ''}`}
              onClick={(e) => goTo(e, link.target)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={`${styles.side} ${styles.sideEnd}`}>
          <button
            type="button"
            className={`${styles.menuButton} boom`}
            onClick={() => !busy() && setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'סגירת התפריט' : 'פתיחת התפריט'}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={26} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
