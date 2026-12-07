// כלים למעבר שבו המסגרת של ריבוע הפרויקט גדלה והופכת לעמוד הפרויקט (ובחזרה מתכווצת לריבוע).
// הריבוע הצבעוני גדל לפס הפתיח, החלק הלבן גדל לרקע של העמוד מתחת לפס,
// והלוגו זז ומשנה גודל למקום ולגודל המדויקים שלו בכותרת. התוכן עצמו לא מוגדל.
// כל חלק הוא שכבה בגודל המסך שרואים ממנה רק מלבן אחד (clip-path), והמלבן הזה זז.

// מלבן על המסך כמספרים פשוטים
export const rectOf = (el) => {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height };
};

// המקום שבו הלוגו באמת מצויר בתוך התמונה (התמונה מוקטנת כדי להיכנס, ויכולה לשבת בצד)
export function drawnLogo(img) {
  const box = rectOf(img);
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const style = getComputedStyle(img);
  if (!nw || !nh || style.objectFit !== 'contain') return box;
  const s = Math.min(box.width / nw, box.height / nh);
  const width = nw * s;
  const height = nh * s;
  const [x, y] = style.objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
  return {
    left: box.left + (box.width - width) * x,
    top: box.top + (box.height - height) * y,
    width,
    height,
  };
}

// הפינות העגולות של מלבן פנימי: עגולה רק פינה שנוגעת בפינה של המלבן החיצוני
// (שמאל למעלה, ימין למעלה, ימין למטה, שמאל למטה).
// בטלפון הריבוע הצבעוני למעלה (שתי הפינות העליונות), במחשב הוא בצד ימין (שתי הפינות הימניות)
function cornerRadii(inner, outer, radius) {
  const near = (a, b) => Math.abs(a - b) < 3;
  const left = near(inner.left, outer.left);
  const right = near(inner.left + inner.width, outer.left + outer.width);
  const top = near(inner.top, outer.top);
  const bottom = near(inner.top + inner.height, outer.top + outer.height);
  const at = (a, b) => (a && b ? radius : 0);
  return [at(top, left), at(top, right), at(bottom, right), at(bottom, left)];
}

// החלקים של ריבוע בדף הבית: הריבוע כולו, הריבוע הצבעוני, הטקסטים והלוגו
export function tileParts(card) {
  const style = getComputedStyle(card);
  const color = card.querySelector('[data-part="color"]');
  const cardRect = rectOf(card);
  const colorRect = rectOf(color);
  const radius = parseFloat(style.borderTopLeftRadius) || 0;
  return {
    card: cardRect,
    color: colorRect,
    colorRadii: cornerRadii(colorRect, cardRect, radius),
    // הריבוע הצבעוני בצד של החלק הלבן ובכל הגובה של הכרטיס (כרטיס שוכב במחשב), ולא מעליו (טלפון)
    colorBeside: colorRect.height >= cardRect.height - 4,
    // הצבע של הריבוע הצבעוני (צבע המותג)
    brand: getComputedStyle(color).backgroundColor,
    info: card.querySelector('[data-part="info"]'),
    logo: drawnLogo(card.querySelector('img')),
    radius,
    surface: style.backgroundColor,
  };
}

// המקומות הסופיים, מתוך פתיח אמיתי ומוסתר של עמוד הפרויקט (כאילו העמוד בראש הגלילה)
export function introParts(section, width, height) {
  const band = rectOf(section);
  const bandBottom = band.top + band.height;
  return {
    band: { left: 0, top: band.top, width, height: band.height },
    page: { left: 0, top: bandBottom, width, height: Math.max(0, height - bandBottom) },
    logo: drawnLogo(section.querySelector('img')),
    // הצבע של הפס עצמו: צבע המותג, או הקרם של האתר למותג בהיר מאוד
    bandColor: getComputedStyle(section).backgroundColor,
    background: getComputedStyle(document.body).backgroundColor,
  };
}

// חיתוך שכבה בגודל המסך כך שרואים רק את המלבן, עם פינות עגולות (שמאל למעלה, ימין למעלה, ימין למטה, שמאל למטה)
export const clipTo = (r, width, height, [tl, tr, br, bl]) =>
  `inset(${r.top}px ${width - r.left - r.width}px ${height - r.top - r.height}px ${r.left}px ` +
  `round ${tl}px ${tr}px ${br}px ${bl}px)`;

// הלוגו יושב במקום ובגודל הסופיים שלו, ומוזז ומוקטן משם אל מלבן אחר
export const logoAt = (r, base) =>
  `translate(${r.left - base.left}px, ${r.top - base.top}px) scale(${r.width / base.width})`;

// עותק של החלק הלבן של הריבוע (שם, תיאור וחץ) בדיוק במקום שלו, בגודל הרגיל
export function cloneInfo(info) {
  const r = rectOf(info);
  const clone = info.cloneNode(true);
  Object.assign(clone.style, {
    position: 'absolute',
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    margin: '0px',
    boxSizing: 'border-box',
    transition: 'none',
  });
  return clone;
}

// הלוגו של הפתיח המוסתר צריך להיטען כדי שנדע את הרוחב שלו
export function whenLoaded(img, fn) {
  if (img.complete && img.naturalWidth) {
    fn();
    return;
  }
  img.decode().then(fn, fn);
}

// נעילת הגלילה וחסימת לחיצות בזמן המעבר
export function lockPage() {
  const root = document.documentElement;
  root.dataset.loading = 'true';
  root.dataset.transition = 'true';
}

export function unlockPage() {
  const root = document.documentElement;
  delete root.dataset.loading;
  delete root.dataset.transition;
}
