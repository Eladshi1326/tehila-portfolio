// חזרה מעמוד פרויקט לדף הבית עם כיווץ לריבוע: בכפתור החזרה של הדפדפן, או בקישור בתפריט (שם, בית או סקשן).
// מהתפריט: אחרי הכיווץ גוללים בעדינות לסקשן שביקשו (בית: לראש הדף). בכפתור החזרה: נשארים בריבוע.
// הכתובת כבר מתחלפת, אבל עמוד הפרויקט נשאר מוצג עוד רגע, עד שהריבוע הגדול מכסה אותו.
// רק אז מוצג דף הבית (ראו BackLayer). מחזיר את הכתובת שצריך להציג כרגע.
import { useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { transitionStore } from '../animation/transitionStore.js';
import { getProject } from '../data/projects.js';

const PROJECT_PATH = /^\/projects\/([^/]+)/;

// הפרויקט שממנו חוזרים לדף הבית, אם זו חזרה כזאת
const projectLeft = (from, to) => {
  const match = from.pathname.match(PROJECT_PATH);
  if (!match || to.pathname !== '/') return null;
  return getProject(match[1]) || null;
};

export default function useRouteHold() {
  const location = useLocation();
  const navType = useNavigationType();
  const { released } = useSyncExternalStore(transitionStore.subscribe, transitionStore.get);
  const [prev, setPrev] = useState(location);
  const [held, setHeld] = useState(null);
  // לאיזה סקשן גוללים אחרי הכיווץ: רק מקישור בתפריט. בחזרה בדפדפן (POP) הסקשן בכתובת ישן, ונשארים בריבוע
  const [section, setSection] = useState(null);

  // הכתובת השתנתה: בודקים מיד (עוד לפני שהעמוד מתחלף) אם זו חזרה מפרויקט
  if (location !== prev) {
    setPrev(location);
    const leaving = projectLeft(prev, location);
    setHeld(leaving ? prev : null);
    setSection(leaving && navType !== 'POP' ? location.hash.replace('#', '') || null : null);
  }

  // מתחילים את החזרה (לפני שמשהו אחר גולל את הדף)
  useLayoutEffect(() => {
    if (held) transitionStore.startBack(projectLeft(held, { pathname: '/' }), section);
    // הסקשן נקבע יחד עם held, באותו רגע
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held]);

  // דף הבית כבר מוצג: אין יותר מה להחזיק
  useLayoutEffect(() => {
    if (held && released) setHeld(null);
  }, [held, released]);

  return held && !released ? held : location;
}
