// שני המצבים של שכבת המעבר: "ריבוע" (כמו הריבוע בדף הבית) ו"עמוד" (כמו הפריים הראשון של עמוד הפרויקט),
// ואיך מציבים או מזיזים את החלקים ממצב למצב.
import { animate } from 'motion/react';
import { clipTo, logoAt } from '../../animation/cardMorph.js';

// הצבע של הפס עובר בהדרגה מצבע הריבוע לצבע הפתיח (למותג בהיר מאוד: מלבן לקרם), בלי קפיצה בסוף.
// מצב ריבוע: הצבע בריבוע הצבעוני, הרקע בגבולות הריבוע כולו, עם הפינות העגולות שלו
export const tileState = (tile) => ({
  band: tile.color,
  bandColor: tile.brand,
  bandRadii: tile.colorRadii,
  page: tile.card,
  pageRadii: [tile.radius, tile.radius, tile.radius, tile.radius],
  color: tile.surface,
  logo: tile.logo,
});

// מצב עמוד: הפס בגובה הפתיח לכל הרוחב, ומתחתיו רקע העמוד עד סוף המסך.
// בכרטיס שוכב (במחשב) הריבוע הצבעוני בצד של החלק הלבן, ולכן הרקע מתחיל כבר בראש הפס (מוסתר מאחוריו):
// כך הקצה העליון של הרקע זז יחד עם הפס, והכרטיס גדל כמלבן אחד שהצבע ממלא את החלק העליון שלו
const pageArea = (intro, tile) => {
  if (!tile?.colorBeside) return intro.page;
  const bottom = intro.page.top + intro.page.height;
  return { ...intro.page, top: intro.band.top, height: bottom - intro.band.top };
};

export const pageState = (intro, tile) => ({
  band: intro.band,
  bandColor: intro.bandColor,
  bandRadii: [0, 0, 0, 0],
  page: pageArea(intro, tile),
  pageRadii: [0, 0, 0, 0],
  color: intro.background,
  logo: intro.logo,
});

// הלוגו יושב תמיד במקום ובגודל הסופיים שלו (בכותרת), ורק מוזז משם
export function placeLogo(nodes, base) {
  Object.assign(nodes.logo.style, {
    left: `${base.left}px`,
    top: `${base.top}px`,
    width: `${base.width}px`,
    height: `${base.height}px`,
  });
}

const values = (nodes, s, base) => {
  const { clientWidth: w, clientHeight: h } = nodes.root;
  return {
    band: clipTo(s.band, w, h, s.bandRadii),
    bandColor: s.bandColor,
    page: clipTo(s.page, w, h, s.pageRadii),
    color: s.color,
    logo: logoAt(s.logo, base),
  };
};

// מציבים את כל החלקים במצב מסוים, בלי אנימציה
export function applyState(nodes, s, base) {
  const v = values(nodes, s, base);
  nodes.band.style.clipPath = v.band;
  nodes.band.style.backgroundColor = v.bandColor;
  nodes.page.style.clipPath = v.page;
  nodes.page.style.backgroundColor = v.color;
  nodes.logo.style.transform = v.logo;
}

// מזיזים את כל החלקים ממצב למצב. מחזיר את האנימציות
export function animateState(nodes, from, to, base, options) {
  const a = values(nodes, from, base);
  const b = values(nodes, to, base);
  return [
    animate(nodes.band, { clipPath: [a.band, b.band], backgroundColor: [a.bandColor, b.bandColor] }, options),
    animate(nodes.page, { clipPath: [a.page, b.page], backgroundColor: [a.color, b.color] }, options),
    animate(nodes.logo, { transform: [a.logo, b.logo] }, options),
  ];
}
