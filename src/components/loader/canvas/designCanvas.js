// קנבס העיצוב: מסך הטעינה במחשב.
// קנבס חי בסגנון פיגמה שבו כל חלק בדף הבית של תהילה נוצר ביד של סמן: המסגרת, הפס העליון והבלוק הסגול
// נמשכים בכלי המלבן, הטקסטים מוקלדים, הקו מתחת לכותרת נמתח, ותהילה גוררת פנימה את התמונה.
// כל עוד האתר נטען, בכל פעם סמן אחד נכנס, מתקן משהו קטן ויוצא. כשהאתר מוכן העיצוב מתקרב,
// הופך לעותק של הדף האמיתי וממלא את המסך, ואז מסך הטעינה נעלם והדף האמיתי פשוט שם.
import { loader as settings } from '../../../data/animations.js';
import { lerp, segFor, smooth, ease } from '../timeline.js';
import { buildCanvas } from './canvasDom.js';
import { layout } from './canvasLayout.js';
import { render } from './canvasRender.js';

// המספר של הטעינה כפי שהעיצוב המקורי מציג אותו: זוחל לכיוון 92
function creepCurve(t) {
  const b = [[0.12, 0.9, 18], [1.2, 1.0, 41], [2.4, 1.1, 64], [3.7, 1.2, 82]];
  let v = 0;
  let prev = 0;
  for (const [s, d, to] of b) {
    v += (to - prev) * smooth(segFor(t, s, d));
    prev = to;
  }
  return v + 10 * (1 - Math.exp(-Math.max(0, t - 4.9) / 3.75));
}

// hooks: held, progress, onFinale, makeShot, onEnd (ראו Loader.jsx)
export function createDesignCanvas(root, hooks) {
  const cs = settings.canvas;
  const READY_AT = settings.minDuration / 1000;
  const ctx = {
    ...buildCanvas(root),
    L: {},
    EV: {},
    DOCKUSE: [],
    LEV: {},
    LDOCK: [],
    LOOP_START: 7.6,
    P: cs.loopPeriod / 1000,
    FIN: null,
    UFIN: null,
    END: Infinity,
    T: { uiOut: Infinity, zoom: Infinity, zoomDur: cs.zoomDuration / 1000 },
  };
  // מעבר בין פיקסלים של המסגרת לפיקסלים של המסך (בגודל של הבנייה)
  ctx.S = (x, y) => ({ x: ctx.L.fx + x * ctx.L.s0, y: ctx.L.fy + y * ctx.L.s0 });
  ctx.toF = (sx, sy) => ({ x: (sx - ctx.L.fx) / ctx.L.s0, y: (sy - ctx.L.fy) / ctx.L.s0 });
  // הזמן בתוך הלולאה (null לפני שהיא מתחילה)
  ctx.uAt = (t) => (t < ctx.LOOP_START ? null : (t - ctx.LOOP_START) % ctx.P);
  ctx.handAt = (c, t) => (t < ctx.LOOP_START ? c.intro.pos(t) : c.loop.pos(ctx.uAt(t)));
  ctx.pressOf = (c, t) => (t < ctx.LOOP_START ? c.intro.press(t) : c.loop.press(ctx.uAt(t)));

  // המספר: עד שהאתר מוכן לפי הטעינה האמיתית (ולא יותר מ 92), ואז רץ עד 100
  let lastLoop = 0;
  ctx.progressAt = (t) => {
    if (ctx.FIN === null || t < ctx.FIN) {
      lastLoop = hooks.progress(t, creepCurve(t));
      return lastLoop;
    }
    return lerp(lastLoop, 100, ease.outCubic(segFor(t, ctx.FIN, cs.finishCount / 1000)));
  };

  const { el } = ctx;
  const size = () => [root.clientWidth, root.clientHeight];
  let shot = null;
  const makeShot = () => {
    const [vw, vh] = size();
    shot = hooks.makeShot(vw, vh);
    el.fShot.replaceChildren(shot.box);
  };

  // כשהאתר מוכן (ועברו לפחות 3.2 שניות): הבנייה אף פעם לא נקטעת, שחרור באמצע הבנייה מחכה לסופה
  const decide = (t) => {
    if (ctx.FIN !== null || t < READY_AT || hooks.held()) return;
    if (t < ctx.LOOP_START) {
      ctx.FIN = ctx.LOOP_START;
      ctx.UFIN = null;
    } else {
      ctx.FIN = t;
      ctx.UFIN = ctx.uAt(t);
    }
    ctx.T.uiOut = ctx.FIN + cs.uiOut / 1000;
    ctx.T.zoom = ctx.T.uiOut + 0.2;
    ctx.END = ctx.T.zoom + ctx.T.zoomDur + 0.05;
    hooks.onFinale();
    makeShot();
  };

  let t0 = null;
  let raf = 0;
  let done = false;
  let now = 0;
  const frame = (time) => {
    if (t0 === null) t0 = time;
    now = (time - t0) / 1000;
    decide(now);
    render(ctx, Math.min(now, ctx.END));
    if (now >= ctx.END) {
      // התמונה האחרונה כבר צוירה: בפריים הבא מסך הטעינה מפנה את המקום לדף האמיתי
      done = true;
      raf = requestAnimationFrame(() => hooks.onEnd());
      return;
    }
    raf = requestAnimationFrame(frame);
  };

  let builtW = 0;
  const onResize = () => {
    if (done) return;
    // רק הגובה השתנה (בטלפון שורת הכתובת נעלמת או מופיעה): לא בונים מחדש. אחרת, בכל פעם, כל הקנבס
    // והעותק של הדף נבנים מההתחלה באמצע התנועה, וזה נראה כמו הבהוב
    if (Math.abs(root.clientWidth - builtW) < 2) return;
    builtW = root.clientWidth;
    layout(ctx, ...size());
    if (shot) makeShot();
    render(ctx, Math.min(now, ctx.END));
  };

  layout(ctx, ...size());
  render(ctx, 0);
  window.addEventListener('resize', onResize);

  return {
    // הגופנים שמסך הטעינה מחכה להם לפני שהוא מתחיל
    fonts: [['900 20px "Heebo Loader"', 'הדמיון'], ['600 11px "Heebo Loader"', '1440']],
    start() {
      builtW = root.clientWidth;
      layout(ctx, ...size());
      render(ctx, 0);
      t0 = null;
      raf = requestAnimationFrame(frame);
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      root.replaceChildren();
    },
  };
}
