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

// מותג בהיר מאוד וכמעט בלי צבע (לבן או אפור בהיר): על הקרם של האתר הוא נראה כמו בלוק לבן מקרי,
// אז במקומו משתמשים בקרם. מותג בהיר שיש בו צבע (למשל התכלת של Happy Tails) נשאר בצבע שלו
export function isPale(hex) {
  const rgb = toRgb(hex);
  const tint = Math.max(...rgb) - Math.min(...rgb);
  return lightness(rgb) > projectIntro.paleLimit && tint < projectIntro.paleTint;
}

// צבע הפס של הפתיח והצבע שההדגמה משתלטת בו: צבע המותג, או הקרם של האתר למותג בהיר מאוד
export function bandColor(brand, cream) {
  return isPale(brand) ? cream : brand;
}

// הניגודיות בין שני צבעים (1 עד 21). טקסט רגיל צריך לפחות 4.5
export function contrast(c1, c2) {
  const [a, b] = [lightness(toRgb(c1)), lightness(toRgb(c2))].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

// צבע כמו rgba(255, 255, 255, 0.8) על רקע מסוים: איזה צבע רואים בפועל
function onBackground(color, bg) {
  const m = /rgba?\(([^)]+)\)/.exec(String(color));
  if (!m) return color;
  const [r, g, b, a = 1] = m[1].split(',').map(Number);
  return mixColor(bg, `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`, a);
}

// הניגודיות המינימלית לטקסט רגיל
const MIN_CONTRAST = 4.5;

// האם הצבע הרך עדיין נקרא טוב על הרקע. אם לא, משתמשים בצבע החזק
function readableSoft(soft, strong, bg) {
  return contrast(rgbToHex(onBackground(soft, bg)), bg) >= MIN_CONTRAST ? soft : strong;
}

// הופך rgb(1,2,3) ל #010203 (צבע שכבר כתוב כ # נשאר כמו שהוא)
function rgbToHex(color) {
  const m = /rgb\(([^)]+)\)/.exec(String(color));
  if (!m) return color;
  return `#${m[1].split(',').map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`;
}

// כמה אפשר להחליש טקסט (שקיפות) על הרקע הזה ועדיין לשמור על ניגודיות טובה.
// alpha: השקיפות הרצויה. אם היא פוגעת בקריאות, הטקסט נשאר מלא (1)
export function softOpacity(text, bg, alpha) {
  return contrast(rgbToHex(mixColor(bg, text, alpha)), bg) >= MIN_CONTRAST ? alpha : 1;
}

// צבעי הטקסט שמתאימים לרקע: חזק לכותרת ורך לפסקה (הרך רק אם הוא עדיין נקרא טוב)
export function textColorsFor(bg) {
  const light = isLight(bg);
  const strong = light ? projectIntro.darkText : projectIntro.lightText;
  const soft = light ? projectIntro.darkTextSoft : projectIntro.lightTextSoft;
  return { strong, soft: readableSoft(soft, strong, bg), light };
}
