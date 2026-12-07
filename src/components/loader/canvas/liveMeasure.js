// מודד את דף הבית האמיתי שמתחת למסך הטעינה: איפה כל חלק בפתיח ובתפריט, ובאיזה גודל כתב.
// קנבס העיצוב בונה את הדף בדיוק במקומות האלה, כך שבכל גודל מסך הוא נראה כמו הדף האמיתי.
// בזמן הטעינה הטקסטים של הפתיח מוקטנים קצת (ה"בום"), ולכן בזמן המדידה ההקטנה מבוטלת (data-measure).

const box = (n) => {
  const r = n.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
};
const shown = (n) => n && getComputedStyle(n).display !== 'none';
const font = (n) => {
  const cs = getComputedStyle(n);
  return { fontSize: cs.fontSize, lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing };
};

// מחזיר null אם הפתיח לא בעמוד (למשל כשנכנסים ישר לעמוד פרויקט)
export function measureLive() {
  const header = document.querySelector('#root > header');
  const heroEl = document.querySelector('#root > main #top');
  const title = heroEl && heroEl.querySelector('h1');
  const lead = heroEl && heroEl.querySelector('p');
  const button = heroEl && heroEl.querySelector('a');
  const underline = title && title.nextElementSibling;
  const photo = heroEl && heroEl.querySelector('img');
  if (!header || !title || !lead || !button || !underline || !photo) return null;

  const html = document.documentElement;
  html.setAttribute('data-measure', '');
  const heroTop = heroEl.getBoundingClientRect().top;
  const inHero = (n) => {
    const r = box(n);
    return { ...r, y: r.y - heroTop };
  };
  const logo = header.querySelector('a[href="/"]');
  const list = header.querySelector('nav ul');
  const menu = header.querySelector('button');
  const live = {
    H: heroTop - 1,
    title: { r: inHero(title), ...font(title) },
    ul: inHero(underline),
    lead: { r: inHero(lead), ...font(lead) },
    // התמונה ארוכה מהפתיח (היא ממשיכה לאזור שמתחתיו), ונחתכת לרוחב לפי המיקום שלה
    photo: { h: photo.offsetHeight, x: parseFloat(getComputedStyle(photo).objectPosition) || 0 },
    btn: { r: inHero(button), fontSize: getComputedStyle(button).fontSize, radius: parseFloat(getComputedStyle(button).borderTopLeftRadius) },
    logo: logo && { r: box(logo), ...font(logo) },
    nav: shown(list) && list.offsetParent ? { fontSize: font(list.querySelector('a')).fontSize, gap: getComputedStyle(list).columnGap } : null,
    burger: shown(menu) ? { r: box(menu), radius: parseFloat(getComputedStyle(menu).borderTopLeftRadius) } : null,
  };
  html.removeAttribute('data-measure');
  return live;
}
