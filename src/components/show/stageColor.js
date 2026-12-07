// הצבע של הבמה כשהמחשב הופך לטלפון: סגול כהה ועמוק (קרוב לסגול של הפתיח באתר),
// עם נגיעה קטנה של צבע המותג של הפרויקט. ההגדרות ב src/data/animations.js (show.phoneStage)
import { show as settings } from '../../data/animations.js';
import { contrast, mixColor } from '../../animation/color.js';

// הופך rgb(1,2,3) ל #010203 (צבע שכבר כתוב כ # נשאר כמו שהוא)
export function toHex(color) {
  const m = /rgb\(([^)]+)\)/.exec(String(color));
  if (!m) return color;
  return `#${m[1].split(',').map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`;
}

// הצבע הכהה של הבמה בחלק של הטלפון. אם הנגיעה של המותג מבהירה אותו יותר מדי
// (הטקסט הלבן כבר לא נקרא מצוין), משתמשים בסגול הכהה בלי נגיעה
export function phoneStageColor(brand) {
  const p = settings.phoneStage;
  const tinted = toHex(mixColor(p.color, brand, p.tint));
  return contrast(tinted, '#ffffff') >= p.minContrast ? tinted : p.color;
}
