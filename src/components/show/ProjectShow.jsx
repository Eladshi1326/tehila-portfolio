// ההדגמה של הפרויקט בגלילה: במה שנשארת במקום בזמן שגוללים, ועליה מכשיר שמתנהג כמו אמיתי.
// לפטופ שגולל את האתר, הופך לטלפון, אצבע שלוחצת ומעבירה למסך הבא, ובסוף כל המסכים ביחד.
// הכל נבנה לבד מהשדה show של הפרויקט (ראו getShow.js), והזמנים נמצאים ב src/data/animations.js
import { useLayoutEffect, useMemo, useRef } from 'react';
import { show as settings } from '../../data/animations.js';
import { clamp, ease, lerp, seg as part } from '../../animation/math.js';
import { bandColor, mixColor, softOpacity, textColorsFor } from '../../animation/color.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import { focusElement } from '../../animation/focus.js';
import { getShow } from './getShow.js';
import { deviceGeometry, finaleLayout, pairLayout } from './geometry.js';
import { PRESS, cursorSize, devOfSeg, isComputer, planPointer, pointerAt } from './pointer.js';
import { buildTimeline, fitOf, locate } from './timeline.js';
import { skipGlide } from './skipGlide.js';
import { phoneStageColor } from './stageColor.js';
import styles from './ProjectShow.module.css';

// מסך קצר יושב למעלה, ומתחתיו ממשיך הצבע של השורה התחתונה שלו (ולא לבן)
function fillBelow(img) {
  if (img.dataset.fit !== 'top' || img.dataset.filled || !img.complete || !img.naturalWidth) return;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, img.naturalHeight - 2, img.naturalWidth, 2, 0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    img.style.backgroundColor = `rgb(${r},${g},${b})`;
    img.dataset.filled = 'true';
  } catch {
    // אם אי אפשר לקרוא את התמונה, נשאר הרקע הלבן
  }
}

// הכותרת שמופיעה כשכל המסכים נפתחים בסוף
const FINALE_NAME = 'כל המסכים';
// הכותרת בסוף של דף נחיתה, כשהמחשב והטלפון עומדים אחד ליד השני
const PAIR_NAME = 'במחשב ובטלפון';

export default function ProjectShow({ project }) {
  const data = useMemo(() => getShow(project), [project]);
  if (!data) return null;
  return <Stage key={project.id} project={project} data={data} />;
}

function Stage({ project, data }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const areaRef = useRef(null);
  const nameRef = useRef(null);
  const deviceRef = useRef(null);
  const baseRef = useRef(null);
  const standRef = useRef(null);
  const fingerRef = useRef(null);
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const barRef = useRef(null);
  const barNumRef = useRef(null);
  const imgRefs = useRef({ a: [], b: [] });
  const cardRefs = useRef([]);
  // דף נחיתה: הלפטופ שמופיע בסוף ליד הטלפון, והבסיס שלו
  const pairRef = useRef(null);
  const pairBaseRef = useRef(null);
  // כל המידות שנמדדו, כדי לא למדוד בכל פריים
  const L = useRef({});

  // הצבע שהרקע משתלט בו: צבע המותג. מותג בהיר מאוד נשאר בקרם, כמו הפתיח, בלי מעבר ללבן
  const brand = bandColor(project.logoBackground || '#13233F', settings.stageStart);
  const last = data.b || data.a;
  const lastKey = data.b ? 'b' : 'a';

  // הגודל של כל תמונה (גובה חלקי רוחב): מהנתונים, או אחרי שהתמונה נטענה
  const ratios = useRef(new Map());
  useMemo(() => {
    [data.a, data.b].forEach((dev) => dev?.screens.forEach((s) => {
      if (s.w && s.h) ratios.current.set(s.src, s.h / s.w);
    }));
  }, [data]);

  useLayoutEffect(() => {
    const reduce = prefersReducedMotion();
    const section = sectionRef.current;
    const stage = stageRef.current;
    const area = areaRef.current;
    const device = deviceRef.current;
    // כשהמחשב הופך לטלפון הבמה מחשיכה לסגול עמוק (ראו stageColor.js). בכל מקרה אחר היא עוברת לצבע המותג
    const toPhone = data.b?.mode === 'phone';
    const endColor = toPhone ? phoneStageColor(brand) : brand;
    const startColors = textColorsFor(settings.stageStart);
    const brandColors = textColorsFor(endColor);
    // כמה אפשר להחליש את שם הפרויקט מעל המכשיר ועדיין לקרוא אותו טוב (על הרקע של ההתחלה ועל הצבע של הסוף)
    const capDim = {
      start: softOpacity(startColors.strong, settings.stageStart, 0.75),
      brand: softOpacity(brandColors.strong, endColor, 0.75),
    };
    // הצבעים של הפס על הבמה הבהירה ועל הבמה הכהה של הטלפון
    const barFrom = { track: settings.barTrack, line: settings.barLine, fill: settings.progress };
    const barTo = toPhone
      ? { track: settings.phoneStage.barTrack, line: settings.phoneStage.barLine, fill: settings.phoneStage.progress }
      : barFrom;
    let lastBg = -1;
    let lastName = null;
    let lastBox = '';
    let raf = 0;

    const ratioOf = (src) => ratios.current.get(src);
    const screenOf = (g) => (g ? { sw: g.w - 2 * g.border, sh: g.h - 2 * g.border } : null);

    // מדידה מחדש: בהתחלה, כשמשנים גודל חלון, וכשתמונה נטענה
    const layout = () => {
      const header = document.querySelector('header');
      const vh = window.innerHeight;
      const W = area.clientWidth;
      const H = area.clientHeight;
      // מסך מחשב: אם לכל המסכים אותו יחס, המסך מקבל בדיוק את היחס הזה (בלי חיתוך ובלי שוליים)
      const known = data.a.screens.map((sc) => ratioOf(sc.src));
      const same = known.every(Boolean) && Math.max(...known) / Math.min(...known) < 1.01;
      const geomA = deviceGeometry(data.a.mode, W, H, same ? known[0] : 0);
      const geomB = data.b ? deviceGeometry(data.b.mode, W, H) : null;
      const screens = { a: screenOf(geomA), b: screenOf(geomB) };

      // הכרטיסים של הסוף: כל המסכים של המכשיר האחרון
      const lastGeom = geomB || geomA;
      const finale = data.finale ? finaleLayout(data.cards.length, lastGeom.w / lastGeom.h, W, H) : null;
      const panWeight = finale?.pan ? (finale.pan / vh) * settings.panPerScreen : 0;

      const timeline = buildTimeline(data, ratioOf, screens, panWeight);

      // דף נחיתה: הגודל של הלפטופ שמופיע בסוף ליד הטלפון
      const pair = data.pair ? pairLayout(W, H) : null;
      if (pair && pairRef.current) {
        const el = pairRef.current;
        el.style.width = `${pair.laptop.w}px`;
        el.style.height = `${pair.laptop.h}px`;
        el.style.borderWidth = `${pair.laptop.border}px`;
        el.style.borderRadius = `${pair.laptop.radius}px`;
        pairBaseRef.current.style.width = `${pair.laptop.w * 1.14}px`;
        pairBaseRef.current.style.height = `${Math.max(8, pair.laptop.w * 0.016)}px`;
      }
      const idx = (type) => timeline.segs.findIndex((s) => s.type === type);

      // איך כל תמונה יושבת במסך שלה
      const fits = { a: [], b: [] };
      ['a', 'b'].forEach((key) => {
        const dev = data[key];
        if (!dev) return;
        dev.screens.forEach((s, i) => {
          const fit = fitOf(ratioOf(s.src), screens[key].sw, screens[key].sh, dev.mode !== 'phone');
          fits[key][i] = fit;
          const img = imgRefs.current[key][i];
          if (img) {
            img.dataset.fit = fit;
            fillBelow(img);
          }
        });
      });

      // הגובה של כל האזור לפי אורך ההדגמה
      const stageH = stage.offsetHeight;
      section.style.height = reduce ? '' : `${timeline.total * vh + stageH}px`;

      // הבסיס של הלפטופ והרגל של מסך המחשב או של העמדה
      if (baseRef.current) baseRef.current.style.width = `${geomA.w * 1.14}px`;
      if (standRef.current) {
        standRef.current.style.width = `${geomA.w * (data.a.mode === 'kiosk' ? 0.62 : 0.34)}px`;
        standRef.current.style.height = `${geomA.stand}px`;
      }

      if (finale) {
        const k = finale.cardW / lastGeom.w;
        cardRefs.current.forEach((card) => {
          if (!card) return;
          card.style.width = `${finale.cardW}px`;
          card.style.height = `${finale.cardH}px`;
          card.style.borderWidth = `${Math.max(2, lastGeom.border * k)}px`;
          card.style.borderRadius = `${Math.max(6, lastGeom.radius * k)}px`;
        });
      }

      // איפה העכבר או האצבע בכל שלב, ואיפה הם לוחצים (ראו pointer.js)
      planPointer({ timeline, data, screens, fits, ratioOf, lastKey });
      const cursor = cursorRef.current;
      const computerKey = ['a', 'b'].find((key) => isComputer(data[key]));
      if (computerKey) {
        const size = cursorSize(screens[computerKey].sw);
        cursor.style.width = `${(size * 16) / 24}px`;
        cursor.style.height = `${size}px`;
      }
      // מכשיר מחשב עם לחיצות: העכבר נשאר על המסך כל הזמן
      const cursorOn = { a: false, b: false };
      ['a', 'b'].forEach((key) => {
        cursorOn[key] = isComputer(data[key]) && !!data[key].taps?.some(Boolean);
      });

      // בשביל בדיקות אוטומטיות בלבד (לא נראה): איפה בעמוד כל לחיצה קורית
      const top = section.getBoundingClientRect().top + window.scrollY;
      const headerH = header ? header.getBoundingClientRect().height : 0;
      const clicks = timeline.segs
        .filter((seg) => seg.type === 'change' && seg.tap && seg.pt)
        .map((seg) => ({
          scroll: Math.round(top + (seg.start + seg.w * ((PRESS[0] + PRESS[1]) / 2)) * vh - headerH),
          dev: seg.dev,
          i: seg.i,
          mode: data[seg.dev].mode,
          x: seg.tap.x,
          y: seg.tap.y,
        }));
      section.dataset.clicks = JSON.stringify(clicks);

      L.current = {
        vh, W, H, geomA, geomB, fits, timeline, finale, pair, cursorOn,
        headerH,
        idx: { morph: idx('morph'), finale: idx('finale'), pan: idx('pan'), pair: idx('pair') },
      };
      lastBox = '';
    };

    const frame = () => {
      const S = L.current;
      const T = S.timeline;
      if (!T) return;
      const rect = section.getBoundingClientRect();
      const pos = reduce ? T.total : clamp((S.headerH - rect.top) / S.vh, 0, T.total);
      const { k, seg, s } = locate(T, pos);
      const prog = (i) => (i < 0 ? 0 : k > i ? 1 : k < i ? 0 : s);

      const morphT = data.b ? ease(prog(S.idx.morph)) : 0;
      const finT = data.finale ? prog(S.idx.finale) : 0;
      const panT = ease(prog(S.idx.pan));
      const pairT = S.pair ? prog(S.idx.pair) : 0;
      const pe = ease(pairT);
      const fe = ease(finT);

      // הרקע משתלט בצבע של הסוף: עם המעבר לטלפון (סגול כהה), או בהתחלה בצבע המותג אם יש רק מכשיר אחד.
      // גוללים בחזרה: הכל חוזר באותה דרך
      const bgT = data.b ? morphT : ease(clamp(pos / (settings.lead * (settings.length ?? 1) * 2)));
      const bgKey = Math.round(bgT * 1000);
      if (bgKey !== lastBg) {
        lastBg = bgKey;
        stage.style.background = mixColor(settings.stageStart, endColor, bgT);
        // הטקסט, המספר של הפס והחץ מתחלפים בהדרגה באמצע המעבר, כדי שיישארו קריאים
        const textT = ease(part(bgT, settings.textSwap[0], settings.textSwap[1]));
        stage.style.color = mixColor(startColors.strong, brandColors.strong, textT);
        stage.style.setProperty('--cap-dim', bgT > 0.5 ? capDim.brand : capDim.start);
        stage.style.setProperty('--bar-track', mixColor(barFrom.track, barTo.track, bgT));
        stage.style.setProperty('--bar-line', mixColor(barFrom.line, barTo.line, bgT));
        stage.style.setProperty('--show-progress', mixColor(barFrom.fill, barTo.fill, bgT));
      }

      // המכשיר: לפטופ או מסך שהופך לטלפון
      const gA = S.geomA;
      const gB = S.geomB || gA;
      const g = {
        w: lerp(gA.w, gB.w, morphT),
        h: lerp(gA.h, gB.h, morphT),
        border: lerp(gA.border, gB.border, morphT),
        radius: lerp(gA.radius, gB.radius, morphT),
        lift: lerp(gA.lift, gB.lift, morphT),
      };
      const box = `${g.w.toFixed(1)}|${g.h.toFixed(1)}|${g.border.toFixed(2)}`;
      if (box !== lastBox) {
        lastBox = box;
        device.style.width = `${g.w}px`;
        device.style.height = `${g.h}px`;
        device.style.borderWidth = `${g.border}px`;
        device.style.borderRadius = `${g.radius}px`;
      }
      // המכשיר כבר במקום מההתחלה, ורק בסוף מתכווץ ונעלם כשכל המסכים יוצאים ממנו
      const sc = lerp(1, 0.86, fe);
      const devOp = 1 - ease(part(finT, 0.05, 0.5));
      device.style.opacity = devOp;
      // דף נחיתה בסוף: הטלפון זז הצידה ומתכווץ למקום שלו ליד הלפטופ
      let dx = 0;
      let dy = -g.lift;
      let dsc = sc;
      if (S.pair) {
        dx = lerp(0, S.pair.phone.x, pe);
        dy = lerp(-g.lift, S.pair.phone.y, pe);
        dsc = lerp(sc, S.pair.phone.h / g.h, pe);
      }
      device.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(${dsc})`;
      const bottom = -g.lift + (g.h / 2) * sc;
      if (baseRef.current) {
        baseRef.current.style.opacity = devOp * (1 - clamp(morphT * 3));
        baseRef.current.style.transform = `translate(-50%, ${bottom}px) scale(${sc}, 1)`;
      }
      if (standRef.current) {
        standRef.current.style.opacity = devOp * (1 - clamp(morphT * 3));
        standRef.current.style.transform = `translate(-50%, ${bottom}px) scale(${sc})`;
      }

      // מה מוצג על המסך עכשיו
      const sw = g.w - 2 * g.border;
      const sh = g.h - 2 * g.border;
      const show = { a: new Map(), b: new Map() };
      const put = (key, i, st) => show[key].set(i, { tx: 0, scroll: 0, op: 1, z: 1, ...st });
      const isLong = (key, i) => S.fits[key][i] === 'long';
      const screensOf = (key) => data[key].screens;
      let name = '';

      if (seg.type === 'lead') {
        put('a', 0, {});
        name = screensOf('a')[0].name;
      } else if (seg.type === 'view') {
        // דף ארוך נגלל מלמעלה עד seg.to (במחשב עם לחיצה: רק עד שהלחיצה נראית)
        put(seg.dev, seg.i, { scroll: seg.long ? s * (seg.to ?? 1) : 0 });
        name = screensOf(seg.dev)[seg.i].name;
      } else if (seg.type === 'seek') {
        // גלילה חזרה בדף הארוך, עד שהמקום של הלחיצה הבאה בתוך המסך
        put(seg.dev, seg.i, { scroll: lerp(seg.from, seg.to, seg.linear ? s : ease(s)) });
        name = screensOf(seg.dev)[seg.i].name;
      } else if (seg.type === 'change') {
        // המסך הבא פשוט מופיע מיד אחרי הלחיצה, כמו באפליקציה אמיתית: בלי החלקה מהצד ובלי דהייה
        const switched = s >= (seg.tap ? PRESS[1] : 0.5);
        const trans = switched ? 1 : 0;
        const curScroll = isLong(seg.dev, seg.i) ? seg.scrollAt : 0;
        put(seg.dev, seg.i, { scroll: curScroll, z: 1 });
        put(seg.dev, seg.i + 1, { op: trans, z: 2 });
        name = screensOf(seg.dev)[trans < 0.5 ? seg.i : seg.i + 1].name;
      } else if (seg.type === 'morph') {
        const lastA = screensOf('a').length - 1;
        // הדף האחרון של המחשב נשאר בדיוק איפה שהגלילה שלו נעצרה (ראו ends ב timeline.js)
        put('a', lastA, { op: 1 - morphT, scroll: isLong('a', lastA) ? T.ends.a ?? 1 : 0, z: 1 });
        put('b', 0, { op: morphT, z: 2 });
        name = morphT < 0.5 ? screensOf('a')[lastA].name : screensOf('b')[0].name;
      } else {
        const li = last.screens.length - 1;
        const endScroll = isLong(lastKey, li) ? T.ends[lastKey] ?? 1 : 0;
        // דף נחיתה בסוף: הטלפון חוזר לראש הדף, כמו הלפטופ שמופיע לידו
        const back = S.pair ? ease(part(pairT, 0, 0.6)) : 0;
        put(lastKey, li, { scroll: lerp(endScroll, 0, back) });
        // ובטלפון מופיע הדף הראשון (הראש של דף הנחיתה), כמו במחשב שלידו
        const home = S.pair && li > 0 ? ease(part(pairT, 0.15, 0.55)) : 0;
        if (home > 0) put(lastKey, 0, { op: home, z: 2 });
        if (data.finale && (seg.type !== 'finale' || finT > 0.3)) name = FINALE_NAME;
        else if (S.pair && pairT > 0.3) name = PAIR_NAME;
        else name = last.screens[li].name;
      }

      // דף נחיתה בסוף: הלפטופ עולה ומופיע ליד הטלפון, עם הדף של המחשב מלמעלה
      if (S.pair && pairRef.current) {
        const t = ease(part(pairT, 0.15, 0.8));
        const lp = S.pair.laptop;
        const rise = (1 - t) * 40;
        const lsc = lerp(0.92, 1, t);
        const pairEl = pairRef.current;
        pairEl.style.opacity = t;
        pairEl.style.visibility = t > 0 ? 'visible' : 'hidden';
        pairEl.style.transform = `translate(-50%, -50%) translate(${lp.x}px, ${lp.y + rise}px) scale(${lsc})`;
        const pairBase = pairBaseRef.current;
        pairBase.style.opacity = t;
        pairBase.style.transform = `translate(calc(-50% + ${lp.x}px), ${lp.y + (lp.h / 2) * lsc + rise}px) scale(${lsc}, 1)`;
      }

      ['a', 'b'].forEach((key) => {
        const dev = data[key];
        if (!dev) return;
        dev.screens.forEach((screen, i) => {
          const img = imgRefs.current[key][i];
          if (!img) return;
          const st = show[key].get(i);
          if (!st || st.op <= 0) {
            if (img.style.visibility !== 'hidden') img.style.visibility = 'hidden';
            return;
          }
          const ratio = ratioOf(screen.src) || sh / sw;
          const extra = S.fits[key][i] === 'long' ? Math.max(0, sw * ratio - sh) : 0;
          img.style.visibility = 'visible';
          img.style.opacity = st.op;
          img.style.zIndex = st.z;
          img.style.transform = `translate3d(${st.tx}%, ${-st.scroll * extra}px, 0)`;
        });
      });

      // העכבר או האצבע: זזים אל המקום, לוחצים, ועיגול מתרחב מהלחיצה
      const finger = fingerRef.current;
      const cursor = cursorRef.current;
      const ring = ringRef.current;
      const key = devOfSeg(seg, lastKey);
      const p = pointerAt(seg, s);
      const useCursor = isComputer(data[key]);
      const el = useCursor ? cursor : finger;
      const other = useCursor ? finger : cursor;
      other.style.opacity = 0;
      if (p && (p.tapping || (useCursor && S.cursorOn[key]))) {
        // לא יוצאים מהמסך (גם כשהמסך משתנה בזמן שהמחשב הופך לטלפון)
        const x = clamp(p.x, 1, sw - 1);
        const y = clamp(p.y, 1, sh - 1);
        // העכבר נשאר כל הזמן ונעלם רק כשהמחשב הופך לטלפון. האצבע מופיעה רק בזמן הלחיצה
        let vis = useCursor ? 1 - clamp(morphT * 3) : part(s, 0, 0.08) * (1 - part(s, 0.62, 0.72));
        if (!p.tapping && !useCursor) vis = 0;
        el.style.opacity = vis;
        el.style.transform = `translate(${x}px, ${y}px) scale(${1 - (useCursor ? 0.18 : 0.3) * Math.sin(p.press * Math.PI)})`;
        const pressing = p.press > 0 && p.press < 1;
        el.dataset.press = pressing ? '1' : '';
        if (pressing) {
          ring.style.opacity = 1 - p.press;
          ring.style.transform = `translate(${p.at.x}px, ${p.at.y}px) scale(${0.4 + p.press * 1.6})`;
        } else {
          ring.style.opacity = 0;
        }
      } else {
        el.style.opacity = 0;
        ring.style.opacity = 0;
      }

      // בסוף: כל המסכים יוצאים מהמכשיר ונפתחים למניפה.
      // רשת שגבוהה מהמסך (בטלפון) מתחילה מהשורה העליונה ונגללת עד האחרונה
      if (S.finale) {
        const n = cardRefs.current.length;
        const shift = S.finale.pan / 2 - panT * S.finale.pan;
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const p = S.finale.positions[i];
          const start = 0.2 + (i / Math.max(1, n)) * 0.45;
          const t = ease(part(finT, start, start + 0.3));
          card.style.opacity = clamp(t * 3);
          card.style.visibility = t > 0 ? 'visible' : 'hidden';
          card.style.transform = `translate(-50%, -50%) translate(${p.x * t}px, ${(p.y + shift) * t}px) rotate(${p.rot * t}deg) scale(${lerp(0.4, 1, t)})`;
        });
      }

      // הכותרת: שם הפרויקט ושם המסך הנוכחי
      if (name !== lastName) {
        lastName = name;
        const el = nameRef.current;
        el.textContent = name;
        if (!reduce && el.animate) {
          el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
        }
      }

      if (barRef.current) {
        const p = pos / T.total;
        barRef.current.style.transform = `scaleY(${p})`;
        if (barNumRef.current) {
          barNumRef.current.style.setProperty('--p', p);
          barNumRef.current.textContent = `${Math.round(p * 100)}%`;
        }
      }
    };

    const request = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        frame();
      });
    };
    const relayout = () => {
      layout();
      request();
    };

    layout();
    frame();
    // אחרי שהגופן נטען הכותרת יכולה לשנות גובה, אז מודדים שוב
    document.fonts?.ready.then(relayout);
    L.current.relayout = relayout;

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', relayout);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', relayout);
    };
  }, [data, brand, last, lastKey]);

  // כשתמונה בלי גודל ידוע נטענת, מודדים אותה ובונים מחדש את ציר הזמן
  const onImgLoad = (event, src) => {
    const img = event.currentTarget;
    fillBelow(img);
    if (!img.naturalWidth) return;
    // הגודל האמיתי של התמונה קובע (אם הוא שונה ממה שכתוב בנתונים, הלחיצות זזות)
    const real = img.naturalHeight / img.naturalWidth;
    const known = ratios.current.get(src);
    if (known && Math.abs(known - real) / real < 0.003) return;
    ratios.current.set(src, real);
    L.current.relayout?.();
  };

  const cssVars = {
    '--show-start': settings.stageStart,
    '--device-body': settings.deviceBody,
    '--device-bezel': settings.deviceBezel,
    '--laptop-base': settings.laptopBase,
    '--tap-dot': settings.tapDot,
    '--tap-border': settings.tapBorder,
    '--tap-ring': settings.ring,
    '--show-progress': settings.progress,
    '--bar-track': settings.barTrack,
    '--bar-line': settings.barLine,
  };

  // דילוג לסוף ההדגמה: הבמה עולה ויוצאת כמו בגלילה, והחלק הבא בעמוד עולה מלמטה במקומה
  // (בלי להריץ את ההדגמה מהר). ראו skipGlide.js
  const skipShow = () => {
    const section = sectionRef.current;
    // גם הפוקוס של המקלדת ממשיך לחלק הבא בעמוד
    skipGlide(section, stageRef.current, () => focusElement(section?.nextElementSibling));
  };

  const renderScreens = (key) =>
    data[key]?.screens.map((screen, i) => (
      <img
        key={`${key}-${screen.src}-${i}`}
        ref={(el) => { imgRefs.current[key][i] = el; }}
        data-dev={key}
        data-i={i}
        src={screen.src}
        alt=""
        loading="eager"
        decoding="async"
        onLoad={(e) => onImgLoad(e, screen.src)}
      />
    ));

  return (
    <section ref={sectionRef} className={styles.show} style={cssVars} aria-label={`הדגמה של ${project.name}`}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.cap} aria-hidden="true">
          <span className={styles.capProject}>{project.name}</span>
          <h3 ref={nameRef} className={styles.capName} />
        </div>

        <div ref={areaRef} className={styles.area} aria-hidden="true">
          {data.a.mode === 'laptop' && <div ref={baseRef} className={styles.base} />}
          {(data.a.mode === 'monitor' || data.a.mode === 'kiosk') && (
            <div ref={standRef} className={styles.stand}>
              <i className={styles.neck} />
              <i className={styles.foot} />
            </div>
          )}

          {/* דף נחיתה: הלפטופ שמופיע בסוף ליד הטלפון, עם הראש של הדף במחשב */}
          {data.pair && (
            <>
              <div ref={pairBaseRef} className={styles.base} />
              <div ref={pairRef} className={styles.device} style={{ opacity: 0, visibility: 'hidden' }}>
                <div className={styles.screen}>
                  <img src={data.a.screens[0].src} alt="" data-fit="cover" style={{ visibility: 'visible' }} loading="eager" decoding="async" />
                </div>
              </div>
            </>
          )}

          <div ref={deviceRef} className={styles.device}>
            <div className={styles.screen} data-show-screen="">
              {renderScreens('a')}
              {renderScreens('b')}
              <div ref={ringRef} className={styles.ring} />
              <div ref={fingerRef} className={styles.finger} data-pointer="finger" />
              {/* העכבר: הקצה של החץ הוא הנקודה 0,0, כך שהמיקום שלו הוא בדיוק המקום של הלחיצה */}
              <svg ref={cursorRef} className={styles.cursor} viewBox="0 0 16 24" data-pointer="cursor" aria-hidden="true">
                <path d="M0 0 L0 18.2 L4.3 14.1 L7.2 20.8 L10.3 19.4 L7.4 12.9 L13 12.9 Z" />
              </svg>
            </div>
          </div>

          {data.finale &&
            data.cards.map((screen, i) => (
              <div
                key={`card-${screen.src}-${i}`}
                ref={(el) => { cardRefs.current[i] = el; }}
                className={styles.card}
              >
                {/* במחשב: כל הרוחב של המסך נראה בכרטיס, ומתחת ממשיך הצבע שלו */}
                <img
                  src={screen.src}
                  alt=""
                  loading="eager"
                  decoding="async"
                  data-fit={last.mode === 'phone' ? undefined : 'top'}
                  onLoad={(e) => fillBelow(e.currentTarget)}
                />
              </div>
            ))}
        </div>

        {/* חץ שקט: מדלג על שאר ההדגמה וממשיך בעמוד */}
        <button type="button" className={styles.skip} onClick={skipShow} aria-label="דילוג על ההדגמה, להמשך העמוד">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <span ref={barNumRef} className={styles.barNum} aria-hidden="true">0%</span>
        <div className={styles.bar}>
          <i ref={barRef} />
        </div>
      </div>
    </section>
  );
}
