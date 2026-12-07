// איזה מסך טעינה מוצג, ואילו תמונות הוא צריך.
// הבחירה נעשית פעם אחת בלבד, כשהאתר מתחיל להיטען (ראו loader.desktopQuery ב data/animations.js).
import { loader as settings } from '../../data/animations.js';
import { HERO_IMAGE } from '../Hero.jsx';

let chosen = null;

// 'canvas': קנבס העיצוב (מחשב, וגם כל מכשיר אנדרואיד). 'wall': קיר המסכים (אייפון וטאבלט לאורך)
export function loaderConcept() {
  if (!chosen) {
    const wide = typeof window !== 'undefined' && window.matchMedia && window.matchMedia(settings.desktopQuery).matches;
    // באנדרואיד קיר המסכים התלת ממדי כבד מדי לכרטיס הגרפי ומהבהב, אז שם תמיד מוצג קנבס העיצוב
    const android = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
    chosen = wide || android ? 'canvas' : 'wall';
  }
  return chosen;
}

// המסכים על הקיר: גרסאות קטנות במיוחד, בגודל שבו הן מוצגות בקיר
const tile = (name) => `/images/loader/w-${name}.webp`;

export const WALL = {
  desk: ['site2', 'site3', 'site4', 'resp', 'system', 'landing'],
  phone: ['app', 'app2', 'app3', 'app4', 'resp-m'],
  // האתר של תהילה: בטלפון לאורך המסך של הטלפון, אחרת המסך של המחשב
  ownPortrait: 'tehila-m',
  ownLandscape: 'tehila-d',
  // המסך שהמצלמה מתחילה עליו מקרוב (מסך של פרויקט, ולא האתר של תהילה)
  startPortrait: 'app',
  startLandscape: 'site2',
  src: tile,
};

// האם המסך לאורך (קובע אילו מסכים בקיר)
export const isPortrait = () => window.matchMedia('(orientation: portrait)').matches;

// התמונות של מסך הטעינה עצמו. הן נטענות לפני כל דבר אחר באתר
export function loaderImages() {
  if (typeof window === 'undefined') return [];
  if (loaderConcept() === 'canvas') return [HERO_IMAGE];
  // קיר המסכים מתחיל מקרוב על מסך אחד, אז מספיק לחכות לו. שאר המסכים מופיעים בזמן שהמצלמה מתרחקת
  return [tile(isPortrait() ? WALL.startPortrait : WALL.startLandscape)];
}
