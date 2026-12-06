// עבודה עם צבעים: ערבוב בין שני צבעים, ובחירת צבע טקסט שנקרא טוב על רקע
import { projectIntro } from '../data/animations.js';
import { lerp } from './math.js';

// הופך צבע כמו #13233F לשלושה מספרים
export function toRgb(hex) {
  let h = String(hex).replace('#', '').trim();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return [255, 255, 255];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// ערבוב בין שני צבעים לפי t (0 הצבע הראשון, 1 השני)
export function mixColor(c1, c2, t) {
  const a = toRgb(c1);
  const b = toRgb(c2);
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
}

// כמה הצבע בהיר, בין 0 (שחור) ל 1 (לבן), לפי איך שהעין רואה
export function lightness(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// האם הרקע בהיר (ואז צריך טקסט כהה)
export function isLight(hex) {
  // גבול לפי ניגודיות: לבן מול שחור, מה נקרא טוב יותר על הרקע
  const l = lightness(toRgb(hex));
  const contrastWithWhite = 1.05 / (l + 0.05);
  const contrastWithDark = (l + 0.05) / 0.05;
  return contrastWithDark > contrastWithWhite || l > projectIntro.lightLimit;
}

// צבעי הטקסט שמתאימים לרקע: חזק לכותרת ורך לפסקה
export function textColorsFor(bg) {
  return isLight(bg)
    ? { strong: projectIntro.darkText, soft: projectIntro.darkTextSoft, light: true }
    : { strong: projectIntro.lightText, soft: projectIntro.lightTextSoft, light: false };
}
