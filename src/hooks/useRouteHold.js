// חזרה מעמוד פרויקט לדף הבית עם כיווץ לריבוע (כפתור החזרה בעמוד או של הדפדפן).
// קישור מהתפריט (שם, בית או סקשן) הולך ישר לסקשן, ראו useScrollOnNavigate.
// הכתובת כבר מתחלפת, אבל עמוד הפרויקט נשאר מוצג עוד רגע, עד שהריבוע הגדול מכסה אותו.
// רק אז מוצג דף הבית (ראו BackLayer). מחזיר את הכתובת שצריך להציג כרגע.
import { useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { getProject } from '../data/projects.js';

const PROJECT_PATH = /^\/projects\/([^/]+)/;

// הפרויקט שממנו חוזרים לדף הבית, אם זו חזרה כזאת
const projectLeft = (from, to) => {
  const match = from.pathname.match(PROJECT_PATH);
  if (!match || to.pathname !== '/') return null;
  // קישור מהתפריט לסקשן בדף הבית: הולכים ישר לסקשן, בלי לחזור קודם לריבוע של הפרויקט
  if (to.hash) return null;
  return getProject(match[1]) || null;
};

export default function useRouteHold() {
  const location = useLocation();
  const { released } = useSyncExternalStore(transitionStore.subscribe, transitionStore.get);
  const [prev, setPrev] = useState(location);
  const [held, setHeld] = useState(null);

  // הכתובת השתנתה: בודקים מיד (עוד לפני שהעמוד מתחלף) אם זו חזרה מפרויקט
  if (location !== prev) {
    setPrev(location);
    setHeld(projectLeft(prev, location) ? prev : null);
  }

  // מתחילים את החזרה (לפני שמשהו אחר גולל את הדף)
  useLayoutEffect(() => {
    if (held) transitionStore.startBack(projectLeft(held, { pathname: '/' }));
  }, [held]);

  // דף הבית כבר מוצג: אין יותר מה להחזיק
  useLayoutEffect(() => {
    if (held && released) setHeld(null);
  }, [held, released]);

  return held && !released ? held : location;
}
