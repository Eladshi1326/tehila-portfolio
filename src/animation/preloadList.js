// הרשימה של כל התמונות באתר, לפי סדר החשיבות שבו מסך הטעינה טוען אותן:
// 1. החלקים של מסך הטעינה עצמו ותמונת הפתיח (בלעדיהם האנימציה של הטעינה ריקה)
// 2. הלוגואים של הפרויקטים, התמונה של "קצת עליי" וכל תמונה אחרת בפרטי האתר
// 3. כל המסכים של כל הפרויקטים (קודם הפרויקט שנכנסו אליו, אם נכנסו ישר לעמוד פרויקט)
// כל תמונה מופיעה ברשימה פעם אחת בלבד.
import { projects } from '../data/projects.js';
import * as site from '../data/site.js';
import { HERO_IMAGE } from '../components/Hero.jsx';
import { DESK, LAYERS } from '../components/loader/loaderScene.js';

// כל מחרוזת שנראית כמו נתיב לתמונה
const IMAGE = /^\/.*\.(webp|png|jpe?g|gif|svg|avif)$/i;

// אוסף את כל נתיבי התמונות מתוך אובייקט, בכל עומק
function collect(value, out = []) {
  if (typeof value === 'string') {
    if (IMAGE.test(value)) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collect(item, out));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collect(item, out));
  }
  return out;
}

// הפרויקט שהכתובת מצביעה עליו (למשל /projects/store), אם יש
function projectFromPath(pathname) {
  const match = /^\/projects\/([^/]+)/.exec(pathname || '');
  return match ? decodeURIComponent(match[1]) : null;
}

export function buildPreloadList(pathname = '/') {
  const first = [DESK, ...LAYERS.map((layer) => layer.src), HERO_IMAGE];

  const logos = [...projects.map((p) => p.logo), ...collect(site)];

  // הפרויקט שנכנסו אליו ישר עובר לראש התור של המסכים
  const currentId = projectFromPath(pathname);
  const ordered = [
    ...projects.filter((p) => p.id === currentId),
    ...projects.filter((p) => p.id !== currentId),
  ];
  const screens = ordered.flatMap((p) => collect(p));

  // מורידים כפילויות: תמונה נשארת בקבוצה הראשונה שבה היא הופיעה
  const seen = new Set();
  const unique = (list) => list.filter((src) => src && !seen.has(src) && seen.add(src));
  return [unique(first), unique(logos), unique(screens)];
}
