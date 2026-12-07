// הגדלים של המכשירים לפי גודל המסך, והסידור של כל המסכים בסוף ההדגמה
import { show as settings } from '../../data/animations.js';

// מכשיר רחב במסך צר (לפטופ בטלפון) יוצא נמוך, אז מרימים אותו קצת אל הכותרת
// כדי שלא יישאר רווח ריק גדול בין הכותרת למכשיר
const raise = (H, h) => Math.max(0, H - h) * settings.wideRaise;

// הגודל של כל מכשיר בתוך האזור (W רוחב, H גובה)
// w, h: הגודל החיצוני. border: עובי המסגרת. radius: עיגול הפינות.
// lift: כמה להרים את המכשיר כדי שיהיה מקום לבסיס שלו מתחת
// aspect (לא חובה, רק למסך מחשב ולעמדה): גובה חלקי רוחב של המסך עצמו, כשלכל המסכים של הפרויקט אותו יחס
export function deviceGeometry(mode, W, H, aspect = 0) {
  if (mode === 'phone') {
    let w = Math.min(settings.phoneMaxWidth, W * 0.52);
    let h = w * 2.05;
    if (h > H * 0.92) { h = H * 0.92; w = h / 2.05; }
    const border = Math.max(6, Math.round(w * 0.035));
    return { w, h, border, radius: w * 0.15, lift: 0, stand: 0 };
  }
  if (mode === 'monitor') {
    // המסך מקבל את היחס של התמונות אם הוא סביר למסך מחשב, אחרת 0.62
    const k = aspect >= 0.5 && aspect <= 0.75 ? aspect : 0.62;
    let w = Math.min(settings.monitorMaxWidth, W * 0.9);
    const borderOf = (ww) => Math.max(8, Math.round(ww * 0.014));
    let h = (w - 2 * borderOf(w)) * k + 2 * borderOf(w);
    if (h > H * 0.74) { h = H * 0.74; w = h / k; h = (w - 2 * borderOf(w)) * k + 2 * borderOf(w); }
    const stand = Math.min(H * 0.12, 70);
    return { w, h, border: borderOf(w), radius: 14, lift: stand / 2 + raise(H, h + stand), stand };
  }
  if (mode === 'kiosk') {
    let h = Math.min(settings.kioskMaxHeight, H * 0.8);
    let w = h * 0.6;
    if (w > W * 0.8) { w = W * 0.8; h = w / 0.6; }
    const borderOf = (ww) => Math.max(10, Math.round(ww * 0.04));
    // אם לכל המסכים אותו יחס (למשל 9:16), המסך של העמדה מקבל בדיוק את היחס הזה,
    // כדי שהפס התחתון של המסכים (עם הכפתורים) לא ייחתך
    if (aspect >= 1.4 && aspect <= 2.1) {
      w = (h - 2 * borderOf(w)) / aspect + 2 * borderOf(w);
      w = (h - 2 * borderOf(w)) / aspect + 2 * borderOf(w);
    }
    const stand = Math.min(H * 0.12, 64);
    return { w, h, border: borderOf(w), radius: 22, lift: stand / 2, stand };
  }
  // laptop
  let w = Math.min(settings.laptopMaxWidth, W * 0.86);
  let h = w * 0.64;
  if (h > H * 0.78) { h = H * 0.78; w = h / 0.64; }
  return { w, h, border: Math.max(7, Math.round(w * 0.013)), radius: 16, lift: 7 + raise(H, h), stand: 0 };
}

// איפה נקודה בתמונה (באחוזים מכל התמונה) נמצאת על המסך, בפיקסלים.
// fit: איך התמונה יושבת במסך (ראו fitOf ב timeline.js). ratio: גובה חלקי רוחב של התמונה.
// sw, sh: הגודל של המסך. scroll: כמה פיקסלים דף ארוך כבר נגלל למעלה.
export function pointOnScreen(fit, ratio, sw, sh, xPct, yPct, scroll = 0) {
  const r = ratio || sh / sw;
  let w = sw;
  let h = sw * r;
  if (fit === 'cover' || fit === 'top') {
    // cover ממלא את המסך, top נכנס כולו. בשניהם התמונה במרכז לרוחב ולמעלה לגובה
    // (במחשב ובעמדה fitOf בוחר כך שהרוחב תמיד מלא, ואז left יוצא 0)
    w = fit === 'cover' ? Math.max(sw, sh / r) : Math.min(sw, sh / r);
    h = w * r;
  }
  const left = (sw - w) / 2;
  return { x: left + (xPct / 100) * w, y: (yPct / 100) * h - scroll };
}

// סידור כל המסכים בסוף: מחפשים את מספר העמודות שבו כל כרטיס הכי גדול,
// כך שכל המסכים נכנסים למסך ואף אחד לא נעלם.
// אם ככה הכרטיסים יוצאים קטנים מדי (בטלפון), עוברים לרשת עם כרטיסים בגודל קריא
// שגבוהה מהמסך, וההדגמה גוללת אותה מלמעלה למטה (pan: כמה פיקסלים צריך לגלול).
export function finaleLayout(count, aspect, W, H) {
  const narrow = W < 600;
  const gap = narrow ? settings.fanGapPhone : settings.fanGap;
  const availW = W * 0.94;
  const availH = H * 0.86;
  let best = null;
  for (let cols = 1; cols <= count; cols += 1) {
    const rows = Math.ceil(count / cols);
    const byW = (availW - gap * (cols - 1)) / cols;
    const byH = ((availH - gap * (rows - 1)) / rows) * aspect;
    const cardW = Math.min(byW, byH);
    if (!best || cardW > best.cardW) best = { cols, rows, cardW };
  }
  // הרוחב הכי קטן שכרטיס יכול להיות ועדיין רואים מה יש בו
  const minW = Math.min(availW, aspect >= 1 ? settings.fanMinCardWide : settings.fanMinCard);
  if (best.cardW < minW) {
    const cols = Math.max(1, Math.floor((availW + gap) / (minW + gap)));
    best = { cols, rows: Math.ceil(count / cols), cardW: (availW - gap * (cols - 1)) / cols };
  }
  const { cols, rows, cardW } = best;
  const cardH = cardW / aspect;
  const gridH = rows * cardH + (rows - 1) * gap;
  const pan = Math.max(0, gridH - availH);
  const positions = [];
  for (let k = 0; k < count; k += 1) {
    const row = Math.floor(k / cols);
    const inRow = row === rows - 1 ? count - row * cols : cols;
    // בעברית מסדרים מימין לשמאל
    const col = k - row * cols;
    const center = (inRow - 1) / 2;
    const x = -(col - center) * (cardW + gap);
    const y = (row - (rows - 1) / 2) * (cardH + gap);
    // מניפה: הכרטיסים בצדדים מסתובבים קצת ויורדים קצת (ברשת שנגללת: בלי סיבוב, שיהיה מסודר)
    const off = col - center;
    const tilt = pan > 0 ? 0 : rows === 1 ? settings.fanTilt : settings.fanTilt / 2;
    const rot = -off * tilt;
    const arc = rows === 1 ? Math.abs(off) * Math.abs(off) * cardH * 0.02 : 0;
    positions.push({ x, y: y + arc, rot });
  }
  return { cardW, cardH, positions, pan };
}

// דף נחיתה בסוף ההדגמה: הלפטופ והטלפון אחד ליד השני (במסך צר הטלפון עולה קצת על הפינה של הלפטופ).
// הלפטופ מימין, הטלפון משמאל. x ו y הם המרכז של כל מכשיר ביחס למרכז האזור, בפיקסלים.
// phoneH: הגובה של הטלפון, שלפיו המכשיר של ההדגמה מתכווץ אל המקום שלו
export function pairLayout(W, H) {
  const narrow = W < 600;
  // הטלפון בגובה המסך של הלפטופ (במסך צר קצת יותר גבוה), והרוחב שלו לפי הגובה
  const phoneOfLaptop = narrow ? 1.02 : 0.92;
  const pwPerLw = (0.64 * phoneOfLaptop) / 2.05;
  // במסך רחב יש רווח בין המכשירים, במסך צר הטלפון עולה על הלפטופ בחלק מהרוחב שלו
  const gap = narrow ? 0 : 56;
  const overlap = narrow ? 0.42 : 0;
  // הבסיס של הלפטופ רחב מהמסך שלו (1.14), אז גם הוא נכנס לחשבון כדי שלא ייחתך בצד
  const baseW = 1.14;
  let lw = Math.min(settings.laptopMaxWidth * 0.82, (W * 0.94 - gap) / (baseW + pwPerLw * (1 - overlap)));
  if (lw * 0.64 > H * 0.74) lw = (H * 0.74) / 0.64;
  const lh = lw * 0.64;
  const ph = lh * phoneOfLaptop;
  const pw = ph / 2.05;
  const groupW = lw * baseW + gap + pw * (1 - overlap);
  const laptop = {
    w: lw,
    h: lh,
    border: Math.max(6, Math.round(lw * 0.013)),
    radius: Math.max(8, lw * 0.018),
    x: groupW / 2 - (lw * baseW) / 2,
    y: -7,
  };
  // התחתית של הטלפון בקו התחתית של המסך של הלפטופ (במסך צר קצת מתחתיה)
  const phone = {
    h: ph,
    w: pw,
    x: -(groupW / 2 - pw / 2),
    y: laptop.y + lh / 2 - ph / 2 + (narrow ? lh * 0.08 : 0),
  };
  return { laptop, phone };
}
