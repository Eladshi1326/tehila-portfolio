// הגדלים של המכשירים לפי גודל המסך, והסידור של כל המסכים בסוף ההדגמה
import { show as settings } from '../../data/animations.js';

// הגודל של כל מכשיר בתוך האזור (W רוחב, H גובה)
// w, h: הגודל החיצוני. border: עובי המסגרת. radius: עיגול הפינות.
// lift: כמה להרים את המכשיר כדי שיהיה מקום לבסיס שלו מתחת
export function deviceGeometry(mode, W, H) {
  if (mode === 'phone') {
    let w = Math.min(settings.phoneMaxWidth, W * 0.52);
    let h = w * 2.05;
    if (h > H * 0.92) { h = H * 0.92; w = h / 2.05; }
    const border = Math.max(6, Math.round(w * 0.035));
    return { w, h, border, radius: w * 0.15, lift: 0, stand: 0 };
  }
  if (mode === 'monitor') {
    let w = Math.min(settings.monitorMaxWidth, W * 0.9);
    let h = w * 0.62;
    if (h > H * 0.74) { h = H * 0.74; w = h / 0.62; }
    const stand = Math.min(H * 0.12, 70);
    return { w, h, border: Math.max(8, Math.round(w * 0.014)), radius: 14, lift: stand / 2, stand };
  }
  if (mode === 'kiosk') {
    let h = Math.min(settings.kioskMaxHeight, H * 0.8);
    let w = h * 0.6;
    if (w > W * 0.8) { w = W * 0.8; h = w / 0.6; }
    const stand = Math.min(H * 0.12, 64);
    return { w, h, border: Math.max(10, Math.round(w * 0.04)), radius: 22, lift: stand / 2, stand };
  }
  // laptop
  let w = Math.min(settings.laptopMaxWidth, W * 0.86);
  let h = w * 0.64;
  if (h > H * 0.78) { h = H * 0.78; w = h / 0.64; }
  return { w, h, border: Math.max(7, Math.round(w * 0.013)), radius: 16, lift: 7, stand: 0 };
}

// סידור כל המסכים בסוף: מחפשים את מספר העמודות שבו כל כרטיס הכי גדול,
// כך שכל המסכים נכנסים למסך ואף אחד לא נעלם
export function finaleLayout(count, aspect, W, H) {
  const gap = settings.fanGap;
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
  const { cols, rows, cardW } = best;
  const cardH = cardW / aspect;
  const positions = [];
  for (let k = 0; k < count; k += 1) {
    const row = Math.floor(k / cols);
    const inRow = row === rows - 1 ? count - row * cols : cols;
    // בעברית מסדרים מימין לשמאל
    const col = k - row * cols;
    const center = (inRow - 1) / 2;
    const x = -(col - center) * (cardW + gap);
    const y = (row - (rows - 1) / 2) * (cardH + gap);
    // מניפה: הכרטיסים בצדדים מסתובבים קצת ויורדים קצת
    const off = col - center;
    const tilt = rows === 1 ? settings.fanTilt : settings.fanTilt / 2;
    const rot = -off * tilt;
    const arc = rows === 1 ? Math.abs(off) * Math.abs(off) * cardH * 0.02 : 0;
    positions.push({ x, y: y + arc, rot });
  }
  return { cardW, cardH, positions };
}
