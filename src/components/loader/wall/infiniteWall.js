// קיר המסכים: מסך הטעינה בטלפון ובטאבלט לאורך.
// קיר תלת ממדי ונטוי של מסכים אמיתיים, כולל האתר של תהילה, גולל בלי סוף כל עוד האתר נטען.
// כשהאתר מוכן הקיר מתיישר ומאט עד שהמסך של תהילה נעצר במרכז, והמצלמה צוללת לתוכו
// עד שהאתר שלה ממלא את כל המסך. בתוך המסך שלה מופיע עותק של הדף האמיתי, ולכן אין קפיצה בסוף.
import { loader as settings } from '../../../data/animations.js';
import { owner } from '../../../data/site.js';
import { WALL } from '../concept.js';
import { buildWall } from './wallBuild.js';
import { computeFin, unplant } from './wallMotion.js';
import { render, pLoop } from './wallRender.js';
import s from './InfiniteWall.module.css';

// ההתרחקות בהתחלה: כמה מהר היא רודפת אחרי הטעינה, והכי מהר שהיא יכולה לזוז (חלק מהדרך בשנייה)
const ZOOM_EASE = 1.4;
const ZOOM_MAX = 0.55;

const template = () => `
<div class="${s.stage}" data-k="stage">
  <div class="${s.cam}" data-k="cam"><div class="${s.wall}" data-k="wall"></div></div>
  <div class="${s.final}" data-k="final"><img alt="" data-k="finalImg"></div>
  <div class="${s.dof}" data-k="dof"><i></i><i></i></div>
  <div class="${s.fog}" data-k="fog"></div>
  <div class="${s.vig}" data-k="vig"></div>
</div>
<div class="${s.ui}" data-k="ui">
  <div class="${s.top}">
    <div class="${s.brand}"><span data-k="brand"></span></div>
    <div class="${s.meta}"><span data-k="meta">UI / UX DESIGN</span></div>
  </div>
  <div class="${s.bar}">
    <div class="${s.rail}" data-k="rail"></div>
    <div class="${s.fill}" data-k="fill"></div>
    <div class="${s.num}" data-k="num">0<small>%</small></div>
    <div class="${s.lbl}" data-k="lbl">טוען את העבודות</div>
  </div>
</div>`;

// hooks: held, progress, onFinale, makeShot, onEnd (ראו Loader.jsx)
export function createInfiniteWall(root, hooks) {
  const host = document.createElement('div');
  host.className = s.root;
  host.innerHTML = template();
  root.appendChild(host);
  // באנדרואיד בלי הטשטוש הכבד בקצוות (ראו InfiniteWall.module.css)
  const android = /Android/i.test(navigator.userAgent);
  if (android) host.classList.add(s.android);
  const el = {};
  host.querySelectorAll('[data-k]').forEach((n) => {
    el[n.dataset.k] = n;
  });
  el.brand.textContent = owner.name;

  const READY_T = settings.minDuration / 1000;
  const w = {
    el,
    wall: el.wall,
    finalImg: el.finalImg,
    readyAt: null,
    fin: null,
    D_FIN: 1.25,
    DIVE_A: 1.0,
    DIVE_B: 2.95,
    FIN_END: 2.95,
    lastPct: -1,
    shot: null,
    finishCount: settings.wall.finishCount / 1000,
    lastLoop: 0,
    pR: 0,
    // ההתרחקות בהתחלה: 0 מקרוב על המסך של תהילה, 1 במרחק הרגיל. closeScale: כמה קרוב מתחילים
    zoom: 0,
    tiltX: android ? 42 : 54,
    android,
    closeScale: 2.6,
    // זמן התנועה של הקיר (ראו wallMotion.js), והזמן הזה ברגע שהאתר מוכן
    tau: 0,
    tauR: 0,
    // התמונות שכבר מוכנות להצגה (לפי השם שלהן בקיר)
    readyNames: new Set(),
  };

  // כל תמונה בקיר: נטענת ומפוענחת מראש פעם אחת. כשהיא מוכנה, כל המסכים שלה בקיר מופיעים בפייד
  const names = [...new Set([WALL.ownPortrait, WALL.ownLandscape, ...WALL.desk, ...WALL.phone])];
  const markReady = (n) => {
    if (w.readyNames.has(n)) return;
    w.readyNames.add(n);
    for (const c of w.cols || []) for (const k of c.cards) if (k.n === n) k.el.classList.add(s.ready);
  };
  names.forEach((n) => {
    const img = new Image();
    img.src = WALL.src(n);
    const done = () => markReady(n);
    (img.decode ? img.decode() : new Promise((resolve) => { img.onload = resolve; img.onerror = resolve; })).then(done, done);
  });
  // כמה מהתמונות מוכנות (מתוך אלה שיש בקיר), זה היעד של ההתרחקות
  const readyShare = () => {
    const used = names.filter((n) => n !== (w.portrait ? WALL.ownLandscape : WALL.ownPortrait));
    return used.filter((n) => w.readyNames.has(n)).length / used.length;
  };
  // המספר: לפי הטעינה האמיתית ולא יותר מ 92, עד שהאתר מוכן
  w.loopP = (t) => {
    w.lastLoop = hooks.progress(t, pLoop(t));
    return w.lastLoop;
  };

  const size = () => [root.clientWidth, root.clientHeight];
  // העותק של הדף האמיתי שמופיע בקיר במקום המסך של האתר שלה (ראו wallBuild.js)
  w.ownCopy = (vw, vh) => {
    try {
      return hooks.makeShot(vw, vh);
    } catch {
      return null;
    }
  };

  // העותק במסך שלה בקיר מתחדש כל שנייה, ופעם אחרונה כשהצלילה מתחילה. בטלפון אמיתי הדף מתחת
  // ממשיך להסתדר אחרי שמסך הטעינה כבר התחיל (גובה המסך, גופנים, אנימציות), ועותק ישן היה נשאר
  // עם הסידור הקודם, ואז בצלילה הדף נראה קופץ
  let lastCopy = 0;
  const refreshOwnCopies = () => {
    for (const c of w.cols || []) {
      for (const k of c.cards) {
        if (!k.own) continue;
        const old = k.el.querySelector('[data-own-copy]');
        const copy = w.ownCopy(w.vw, w.vh);
        if (!copy) continue;
        copy.box.dataset.ownCopy = '';
        copy.box.style.transform = old ? old.style.transform : `scale(${(k.el.offsetWidth / w.vw).toFixed(5)})`;
        k.el.appendChild(copy.box);
        old?.remove();
      }
    }
  };

  const makeShot = () => {
    w.shot = hooks.makeShot(w.vw, w.vh);
    w.shot.box.style.opacity = '0';
    el.final.appendChild(w.shot.box);
  };
  const dropShot = () => {
    if (w.shot) w.shot.box.remove();
    w.shot = null;
  };

  let t0 = 0;
  let raf = 0;
  let now = 0;
  let ended = false;
  const frame = (time) => {
    const t = (time - t0) / 1000;
    const dt = Math.min(0.1, Math.max(0, t - now));
    now = t;
    if (w.readyAt === null && t - lastCopy > 1) {
      lastCopy = t;
      if (t > 0.5) refreshOwnCopies();
    }
    if (w.readyAt === null) {
      // מתרחקים בהדרגה לכיוון החלק של התמונות שכבר מוכנות (אחרי הזמן המקסימלי: עד הסוף בכל מקרה),
      // בקצב רך ולא יותר מהר מ ZOOM_MAX בשנייה, והקיר מאיץ יחד עם ההתרחקות
      const goal = performance.now() > settings.maxWait ? 1 : readyShare();
      const step = (goal - w.zoom) * (1 - Math.exp(-dt * ZOOM_EASE));
      w.zoom = Math.min(1, w.zoom + Math.min(step, ZOOM_MAX * dt));
      w.tau += dt * (0.15 + 0.85 * w.zoom);
    }
    // נכנסים לאתר רק אחרי שהמצלמה סיימה להתרחק
    if (w.readyAt === null && t >= READY_T && !hooks.held() && w.zoom > 0.985) {
      w.zoom = 1;
      render(w, t);
      w.pR = w.lastLoop;
      w.tauR = w.tau;
      w.readyAt = t;
      // קודם הטקסטים של הפתיח מופיעים בדף האמיתי, ורק אז נוצרים כל העותקים שלו (גם זה שהקיר נוחת עליו),
      // כך שכולם נוצרים באותו רגע ומאותו מצב של הדף
      hooks.onFinale();
      computeFin(w);
      refreshOwnCopies();
      makeShot();
    }
    if (w.readyAt === null || t - w.readyAt < w.FIN_END) {
      render(w, t);
      raf = requestAnimationFrame(frame);
      return;
    }
    // התמונה האחרונה: המסך שלה ממלא את המסך. העותק של הדף עובר לשכבה חדשה מחוץ לקיר,
    // כדי שהדפדפן יצייר אותו מחדש בגודל המדויק (ולא ישאיר ציור ישן מזמן הצלילה).
    // בפריים הבא מסך הטעינה מפנה את המקום לדף האמיתי
    render(w, w.readyAt + w.FIN_END);
    if (w.shot) {
      w.shot.box.style.transform = 'none';
      w.shot.box.style.opacity = '1';
      host.appendChild(w.shot.box);
      el.stage.style.visibility = 'hidden';
    }
    ended = true;
    raf = requestAnimationFrame(() => hooks.onEnd());
  };

  let resizeT = 0;
  const onResize = () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      if (ended) return;
      // רק הגובה השתנה (למשל שורת הכתובת בטלפון נעלמת או מופיעה): לא בונים את הקיר מחדש, אחרת הוא קופץ.
      // בונים מחדש רק כשהרוחב משתנה, למשל כשמסובבים את הטלפון
      if (Math.abs(root.clientWidth - w.vw) < 2) return;
      const had = Boolean(w.shot);
      dropShot();
      buildWall(w, ...size());
      if (w.readyAt !== null) {
        const r = w.readyAt;
        w.readyAt = null;
        w.fin = null;
        render(w, r);
        w.readyAt = r;
        computeFin(w);
      }
      if (had) makeShot();
      render(w, w.readyAt !== null ? Math.min(now, w.readyAt + w.FIN_END) : now);
    }, 120);
  };

  buildWall(w, ...size());
  render(w, 0);
  window.addEventListener('resize', onResize);

  return {
    fonts: [['800 15px "Heebo Loader"', 'תהילה'], ['500 12px "Heebo Loader"', '0123456789%']],
    start() {
      unplant(w);
      w.readyAt = null;
      w.fin = null;
      render(w, 0);
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    },
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(resizeT);
      window.removeEventListener('resize', onResize);
      root.replaceChildren();
    },
  };
}
