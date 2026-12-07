// מכין את הנתונים של ההדגמה לפי השדה show של הפרויקט (ב src/data/projects.js).
//
// המבנה של show:
//   kind: סוג ההדגמה:
//     'site' או 'responsive': לפטופ שגולל את דפי האתר, הופך לטלפון, ובסוף מניפה של כל מסכי הטלפון
//     'landing': לפטופ שגולל את דף הנחיתה, ואז טלפון שגולל את הגרסה לטלפון, ובסוף שניהם אחד ליד השני
//     'app': טלפון בלבד, לחיצות בין כל המסכים, ובסוף כל המסכים יחד
//     'system': מסך מחשב עם עכבר שלוחץ בין המסכים
//     'kiosk': עמדת שירות גבוהה עם לחיצות בין המסכים
//   desktop: מסכי מחשב, לפי הסדר: [{ src, name }]
//   phone: מסכי טלפון, לפי הסדר: [{ src, name }]
//   taps: איפה לוחצים בכל מסך כדי לעבור למסך הבא, באחוזים מהמסך: [{ x, y }]
//         taps[0] זו הלחיצה במסך הראשון. null או חסר: המסך מתחלף בלי לחיצה.
//         הלחיצות שייכות למכשיר האחרון בהדגמה (בדרך כלל הטלפון).
//   desktopTaps (לא חובה): איפה העכבר לוחץ בכל מסך מחשב כדי לעבור למסך המחשב הבא,
//         באחוזים מכל התמונה של המחשב: [{ x, y }] או null. desktopTaps[0] זו הלחיצה במסך המחשב הראשון.
//         בלפטופ של site, responsive ו landing זה מה שמזיז את העכבר.
//         במערכת (system) אם יש desktopTaps משתמשים בהם, ואם אין, ב taps.
//   w, h (לא חובה): הגודל של כל תמונה, נכתב לבד על ידי scripts/apply-screens.mjs
//   step (לא חובה, בתוך מסך): true למסך ביניים שאינו עמוד בפני עצמו, למשל אותו דף עם התפריט
//         או התפריט הנפתח פתוח. הוא משתתף במעברים כרגיל, אבל לא מופיע בכל המסכים בסוף.
//         אותה תמונה יכולה להופיע כמה פעמים ברשימה (למשל אותו תפריט לפני כמה דפים).
//   peek (לא חובה): הצצה בכל דף לפני לחיצה למעלה בדף, לכל סוג מכשיר: { laptop: 1.2, phone: 1.2 }.
//         המספר הוא כמה מסכים הדף יורד למטה לפני שהוא חוזר למעלה אל הלחיצה (בתפריט שלמעלה).
//         לחיצה שנמצאת נמוך בדף: גוללים אליה ישר, בלי לחזור. דף אחרון בלי לחיצה: יורד את ההצצה ונשאר שם.
//         בלי peek ההדגמה מתנהגת כמו תמיד (ראו scrollToTap ב src/data/animations.js)
//
// אם לפרויקט אין show, ההדגמה נבנית לבד מהמסכים שכבר קיימים בו (siteScreens, wideScreens, appScreens).

const KIND_BY_CATEGORY = {
  sites: 'site',
  apps: 'app',
  responsive: 'responsive',
  landing: 'landing',
  systems: 'system',
};

const fromOld = (list) => (list || []).map((s) => ({ src: s.image, name: s.name }));
const clean = (list) => (list || []).filter((s) => s && s.src);

export function getShow(project) {
  let { show } = project;
  if (!show) {
    const desktop = fromOld(project.siteScreens || project.wideScreens);
    const phone = fromOld(project.appScreens);
    if (!desktop.length && !phone.length) return null;
    show = { kind: KIND_BY_CATEGORY[project.category] || 'site', desktop, phone, taps: [] };
  }

  const kind = show.kind || KIND_BY_CATEGORY[project.category] || 'site';
  const desktop = clean(show.desktop);
  const phone = clean(show.phone);
  const taps = show.taps || [];
  const desktopTaps = Array.isArray(show.desktopTaps) ? show.desktopTaps : null;
  if (!desktop.length && !phone.length) return null;

  // המכשיר הראשון (A) והמכשיר השני (B) שהראשון הופך אליו
  let a = null;
  let b = null;
  if (kind === 'app') {
    a = phone.length ? { mode: 'phone', screens: phone } : { mode: 'laptop', screens: desktop };
  } else if (kind === 'system') {
    a = desktop.length ? { mode: 'monitor', screens: desktop } : { mode: 'phone', screens: phone };
  } else if (kind === 'kiosk') {
    a = { mode: 'kiosk', screens: desktop.length ? desktop : phone };
  } else {
    // site, responsive, landing
    if (desktop.length) a = { mode: 'laptop', screens: desktop };
    if (phone.length) {
      if (a) b = { mode: 'phone', screens: phone };
      else a = { mode: 'phone', screens: phone };
    }
  }

  // הלחיצות: מסכי מחשב לוקחים את desktopTaps אם יש, וחוץ מזה הלחיצות (taps) שייכות למכשיר האחרון
  const last = b || a;
  [a, b].forEach((dev) => {
    if (!dev) return;
    const isDesktop = dev.screens === desktop;
    if (isDesktop && desktopTaps) dev.taps = desktopTaps;
    else dev.taps = dev === last ? taps : [];
  });

  // בסוף: כל המסכים של המכשיר האחרון ביחד (חוץ מדף נחיתה), בלי מסכי הביניים (step)
  const cards = last.screens.filter((s) => !s.step);
  const finale = kind !== 'landing' && cards.length >= 2;
  // דף נחיתה עם מחשב וטלפון: בסוף שניהם עומדים אחד ליד השני, כל אחד בראש הדף שלו
  const pair = kind === 'landing' && !!a && !!b && a.mode === 'laptop';

  // פרויקט עם הרבה מסכים יכול לקצר את ההדגמה שלו (show.lengthScale, 1 זה רגיל, 0.5 זה חצי)
  const lengthScale = show.lengthScale ?? 1;

  // הצצה בכל דף לפני לחיצה בתפריט שלמעלה (show.peek), לפי סוג המכשיר
  const peek = show.peek && typeof show.peek === 'object' ? show.peek : null;

  return { kind, a, b, finale, pair, cards, lengthScale, peek };
}
