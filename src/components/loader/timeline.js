// כלים קטנים לאנימציות של מסך הטעינה: כל תמונה במסך הטעינה מחושבת מהזמן בלבד,
// ולכן אותו זמן תמיד נותן בדיוק אותה תמונה.

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, p) => a + (b - a) * p;

// כמה התקדמנו בקטע זמן שמתחיל ב a ונמשך d (0 לפניו, 1 אחריו)
export const segFor = (t, a, d) => clamp((t - a) / d);

// כמה התקדמנו בקטע זמן מ a עד b
export const segTo = (t, a, b) => clamp((t - a) / (b - a));

// מתחיל לאט ונגמר לאט
export const smooth = (p) => p * p * (3 - 2 * p);

export const ease = {
  outCubic: (p) => 1 - Math.pow(1 - p, 3),
  outQuart: (p) => 1 - Math.pow(1 - p, 4),
  inCubic: (p) => p * p * p,
  lin: (p) => p,
};

// תנועה לפי עקומה, כמו cubic-bezier ב CSS
export function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t;
  const Y = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let t = p;
    for (let i = 0; i < 8; i++) {
      const d = dX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= (X(t) - p) / d;
    }
    return Y(clamp(t));
  };
}

// קפיץ: עובר קצת את היעד וחוזר אליו (t בשניות)
export function spring(t, k = 420, c = 30) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(k);
  const z = c / (2 * w0);
  const wd = w0 * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
}

// מיקום וגודל של אלמנט בפיקסלים שלמים
export const px = (v) => `${Math.round(v)}px`;

export function place(n, x, y, w, h) {
  n.style.left = px(x);
  n.style.top = px(y);
  if (w !== undefined) {
    n.style.width = px(w);
    n.style.height = px(h);
  }
}

// שקיפות, ואלמנט שקוף לגמרי גם מוסתר
export function show(n, o) {
  n.style.opacity = o;
  n.style.visibility = o > 0.001 ? 'visible' : 'hidden';
}
