// הקשר בין מסך הטעינה לטעינה האמיתית של האתר:
// held: האם האתר עוד נטען (ואז האנימציה ממשיכה בלולאה).
// progress: המספר שמוצג, לפי העקומה של האנימציה אבל אף פעם לא לפני הטעינה האמיתית.
// whenReady: מחכה שהתמונות והגופן של מסך הטעינה יהיו מוכנים, ולא יותר מ startWait.
import { loader as settings } from '../../data/animations.js';
import { startPreload, preloadProgress, creep, loadImage } from '../../animation/preloader.js';

export function createLoading(pathname) {
  const state = startPreload(pathname);
  let ready = false;
  state.ready.then(() => {
    ready = true;
  });
  const start = performance.now();
  let shown = 0;
  let last = null;

  // הזמן המקסימלי נספר מהרגע שהדף התחיל להיפתח (performance.now הוא הזמן מאז)
  const held = () => !ready && performance.now() < settings.maxWait;

  // t: זמן האנימציה בשניות. curve: המספר שהאנימציה הייתה מציגה לבד (0 עד בערך 92)
  const progress = (t, curve) => {
    const real = held() ? creep(preloadProgress(), performance.now() - start, settings.creepTime) : 1;
    const target = Math.min(curve, settings.ceiling * real);
    const dt = last === null ? 0 : Math.max(0, t - last);
    last = t;
    // עולה בהדרגה ולא קופץ, ואף פעם לא יורד
    shown = Math.max(shown, Math.min(target, shown + (dt * 100000) / settings.fastestFill));
    return shown;
  };

  return { held, progress };
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// fonts: רשימה של [גופן, טקסט] כמו ב document.fonts.load
export function whenReady(srcs, fonts = []) {
  const images = srcs.map((src) => loadImage(src, true));
  const faces = document.fonts ? fonts.map(([font, text]) => document.fonts.load(font, text).catch(() => {})) : [];
  return Promise.race([Promise.all([...images, ...faces]), wait(settings.startWait)]);
}
