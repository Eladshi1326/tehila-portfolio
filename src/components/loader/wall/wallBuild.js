// בונה את קיר המסכים: 15 עמודות של מסכים (מחשב וטלפון לסירוגין), כל עמודה חוזרת על עצמה בלי סוף.
// באמצע יש עמודה אחת שבה כל המסכים בצורה של המסך של תהילה, ופעם אחת בסיבוב גם האתר שלה עצמו.
import { WALL } from '../concept.js';
import s from './InfiniteWall.module.css';

const TYPES = 'PDPDDPDPDDPDPDP'.split(''); // 15 עמודות. 7 היא טלפון ו 6 היא מחשב
export const COVER = 2600;
// הגדלים של המסכים בקיר (לפני ההקטנה של המצלמה)
const DW = 260;
const DH = 162.5;
const LH = 441;
const PW = 150;
const PH = 325;
const GAP = 22;

export function buildWall(w, vw, vh) {
  // מספרים אקראיים קבועים, כך שהקיר תמיד נראה אותו דבר
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  w.vw = vw;
  w.vh = vh;
  w.portrait = vw <= vh;
  w.baseScale = w.portrait ? Math.max(0.5, Math.min(0.72, vw / 560)) : Math.max(0.7, Math.min(1.08, vw / 1380));
  w.wall.replaceChildren();
  w.cols = [];
  const tIndex = w.portrait ? 7 : 6;
  let x = 0;
  TYPES.forEach((type, i) => {
    const isD = type === 'D';
    const cw = isD ? DW : PW;
    const isT = i === tIndex;
    const own = isD ? WALL.ownLandscape : WALL.ownPortrait;
    // בעמודה שלה כל המסכים בצורה של המסך הזה בדיוק, כך שכל אחד מהם יכול להפוך לאתר שלה
    const ownH = (cw * vh) / vw;
    let seq;
    if (isT) {
      // עמודה ארוכה שבה האתר שלה מופיע פעם אחת, כך שהקיר הנטוי מראה אותו פעם או פעמיים לכל היותר
      const pool = isD ? WALL.desk.filter((n) => n !== 'landing') : WALL.phone;
      const len = isD ? 19 : 14;
      seq = [];
      while (seq.length < len) for (const n of shuffle(pool)) if (n !== seq[seq.length - 1] && seq.length < len) seq.push(n);
      seq.splice(Math.floor(seq.length / 2), 0, own);
    } else seq = isD ? shuffle(WALL.desk).slice(0, 5) : shuffle(WALL.phone);
    const items = seq.map((n) => ({ n, h: isT ? ownH : isD ? (n === 'landing' ? LH : DH) : PH }));
    let y = 0;
    items.forEach((it) => {
      it.y = y;
      y += it.h + GAP;
    });
    const period = y;
    const copies = Math.ceil((COVER * 2 + period) / period) + 1;
    const col = document.createElement('div');
    col.className = s.col;
    col.style.left = `${x}px`;
    col.style.width = `${cw}px`;
    const track = document.createElement('div');
    track.className = s.track;
    const cards = [];
    // עותק אחד נוסף למעלה, כדי שהעמודה תוכל לגלוש מעבר לחזרה בזמן שהיא נעצרת
    for (let c = -1; c < copies; c++) {
      items.forEach((it) => {
        const card = document.createElement('div');
        card.className = `${s.card} ${isD ? s.d : s.p}${w.readyNames?.has(it.n) ? ` ${s.ready}` : ''}`;
        const top = c * period + it.y;
        card.style.top = `${top}px`;
        card.style.width = `${cw}px`;
        card.style.height = `${it.h}px`;
        const img = document.createElement('img');
        img.src = WALL.src(it.n);
        img.alt = '';
        img.decoding = 'async';
        card.appendChild(img);
        // האתר שלה: במקום תמונה קבועה, עותק של הדף האמיתי בגודל המסך הזה בדיוק, כך שבצלילה לא רואים
        // שום שינוי כשהעותק בגודל מלא מחליף אותו (התמונה נשארת מתחת, למקרה שהעותק לא נוצר)
        if (it.n === own && w.ownCopy) {
          const copy = w.ownCopy(vw, vh);
          if (copy) {
            copy.box.dataset.ownCopy = '';
            copy.box.style.transform = `scale(${(cw / vw).toFixed(5)})`;
            card.appendChild(copy.box);
            card.classList.add(s.ready);
          }
        }
        track.appendChild(card);
        cards.push({ el: card, top, h: it.h, own: it.n === own, n: it.n });
      });
    }
    col.appendChild(track);
    w.wall.appendChild(col);
    // העמודה שלה תמיד נעה לכיוון הצופה, כך שהמסך שהיא נעצרת עליו מגיע מתוך הערפל הרחוק
    const dir = (i - tIndex) % 2 ? -1 : 1;
    const speed = isT ? 360 : 230 + rnd() * 340;
    let off0 = rnd() * period;
    if (isT) {
      // בהתחלה המצלמה קרובה ובמרכז, על מסך של פרויקט (לא על האתר של תהילה, שנשמר לסוף)
      const first = isD ? WALL.startLandscape : WALL.startPortrait;
      const mine = items.find((it) => it.n === first) || items.find((it) => it.n !== own);
      off0 = (((period + COVER - mine.y - mine.h / 2) % period) + period) % period;
    }
    const c = { intro: 1, col, track, period, dir, speed, off0, isT, dist: Math.abs(i - tIndex), items, w: cw, x, cards };
    if (isT) {
      c.cardH = ownH;
      c.own = own;
      w.target = c;
    }
    w.cols.push(c);
    x += cw + GAP;
  });
  w.focusX = w.target.x + w.target.w / 2;
  w.finalImg.src = WALL.src(w.portrait ? WALL.ownPortrait : WALL.ownLandscape);
}
