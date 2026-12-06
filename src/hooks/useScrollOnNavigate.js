// בכל מעבר בין עמודים: אם בכתובת יש שם של סקשן (למשל /#apps) גוללים אליו,
// ואם אין, חוזרים לראש העמוד
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // מחכים רגע קצר שהעמוד יוצג, ואז גוללים לסקשן
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
}
