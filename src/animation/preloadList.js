// אילו תמונות נטענות ומתי:
// 1. מסך הטעינה מחכה רק למה שרואים במסך הראשון:
//    התמונות של מסך הטעינה עצמו (הן נטענות ראשונות, לפני כל דבר אחר) ותמונת הפתיח,
//    ואחריהם הלוגואים של הפרויקטים והתמונה של "קצת עליי".
//    וגם למסך הראשון של כל מכשיר בכל הדגמה, כדי שכל פרויקט שלוחצים עליו ייפתח מיד, בלי פס המתנה.
//    אם נכנסו ישר לעמוד פרויקט, גם שלושת המסכים הראשונים של כל מכשיר בהדגמה שלו.
// 2. כל שאר המסכים נטענים ברקע מיד אחרי זה, גם בזמן שמסך הטעינה עוד רץ (ראו preloader.js):
//    פרויקט שלם אחרי פרויקט שלם, מהפרויקט העליון בדף הבית ועד התחתון,
//    ובתוך כל פרויקט לפי הסדר שבו המסכים מופיעים בהדגמה.
// כל תמונה מופיעה ברשימות פעם אחת בלבד.
import { projects } from '../data/projects.js';
import { categories } from '../data/categories.js';
import * as site from '../data/site.js';
import { HERO_IMAGE } from '../components/Hero.jsx';
import { loaderImages } from '../components/loader/concept.js';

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

const srcs = (list) => (list || []).map((s) => s && (s.src || s.image)).filter(Boolean);

// המסכים של כל מכשיר בהדגמה, באותו סדר כמו בהדגמה עצמה (ראו show/getShow.js):
// רשימה של מכשירים, ולכל מכשיר רשימת תמונות
export function showDevices(project) {
  const show = project.show || {};
  const desktop = srcs(show.desktop || project.siteScreens || project.wideScreens);
  const phone = srcs(show.phone || project.appScreens);
  const kind = show.kind || { apps: 'app', systems: 'system' }[project.category] || 'site';
  let devices;
  if (kind === 'app') devices = [phone.length ? phone : desktop];
  else if (kind === 'system') devices = [desktop.length ? desktop : phone];
  else if (kind === 'kiosk') devices = [desktop.length ? desktop : phone];
  else devices = [desktop, phone];
  return devices.filter((list) => list.length);
}

// המסך הראשון של כל מכשיר: בלעדיהם ההדגמה נראית ריקה
export function firstScreens(project) {
  return showDevices(project).map((list) => list[0]);
}

// הפרויקטים לפי הסדר שבו הם מופיעים בדף הבית
export function projectsInHomeOrder() {
  const order = categories.map((c) => c.id);
  const rank = (p) => {
    const i = order.indexOf(p.category);
    return i < 0 ? order.length : i;
  };
  return projects.map((p, i) => [p, i]).sort((x, y) => rank(x[0]) - rank(y[0]) || x[1] - y[1]).map(([p]) => p);
}

// הפרויקט שהכתובת מצביעה עליו (למשל /projects/store), אם יש
export function projectFromPath(pathname) {
  const match = /^\/projects\/([^/]+)/.exec(pathname || '');
  return match ? decodeURIComponent(match[1]) : null;
}

// כמה מסכים מכל מכשיר מסך הטעינה מחכה להם כשנכנסים ישר לעמוד פרויקט
const PROJECT_SCREENS_AWAITED = 3;

// first: התמונות של מסך הטעינה (רק של המסך שנבחר לגודל המסך הזה) ותמונת הפתיח. home: כל מה שרואים בדף הבית (ומסכי הפרויקט שנכנסו אליו).
// background: כל השאר, לפי הסדר, עם הפרויקט שכל תמונה שייכת לו.
export function buildPreloadList(pathname = '/') {
  const seen = new Set();
  const unique = (list) => list.filter((src) => src && !seen.has(src) && seen.add(src));

  const first = unique([...loaderImages(), HERO_IMAGE]);

  const current = projects.find((p) => p.id === projectFromPath(pathname));
  const currentScreens = current
    ? showDevices(current).flatMap((list) => list.slice(0, PROJECT_SCREENS_AWAITED))
    : [];
  // המסך הראשון של כל מכשיר בכל הדגמה, לפי הסדר בדף הבית
  const showStarts = projectsInHomeOrder().flatMap((p) => firstScreens(p));
  const home = unique([...projects.map((p) => p.logo), ...collect(site), ...currentScreens, ...showStarts]);

  const ordered = projectsInHomeOrder();
  const background = [];
  const add = (project, list) => unique(list).forEach((src) => background.push({ src, project: project.id }));
  // מלמעלה למטה: כל המסכים של הפרויקט העליון, אחר כך של הבא אחריו, וכן הלאה
  ordered.forEach((p) => add(p, [...showDevices(p).flat(), ...collect(p)]));

  // heavy: מסכים מתוך home שלא כדאי לפענח מראש (הם יכולים להיות ארוכים מאוד)
  // המסכים הראשונים של ההדגמות לא יורדים כולם בבת אחת: הם עומדים בראש התור של הטעינה ברקע (כמה במקביל),
  // כך שפרויקט שנכנסים אליו יכול לעקוף אותם (ראו preloader.js)
  const startItems = projectsInHomeOrder().flatMap((p) => firstScreens(p).map((src) => ({ src, project: p.id })))
    .filter((item) => !currentScreens.includes(item.src));
  const startSet = new Set(startItems.map((item) => item.src));
  return {
    first,
    home: home.filter((src) => !startSet.has(src)),
    starts: startItems,
    background,
    heavy: new Set(currentScreens),
  };
}
