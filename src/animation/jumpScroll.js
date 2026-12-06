// קפיצה מיידית למקום בדף, בלי גלילה רכה.
// בדף יש scroll-behavior: smooth, ויש דפדפנים (למשל ספארי ישן) שלא מכירים את behavior: 'instant'.
// לכן מכבים לרגע את הגלילה הרכה (ומוודאים שהדפדפן כבר יודע על זה), וגוללים בדרך שעובדת בכל דפדפן.
export function jumpScroll(y) {
  const html = document.documentElement;
  const before = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  // קריאה של העיצוב מכריחה את הדפדפן להחיל את השינוי לפני הגלילה
  void getComputedStyle(html).scrollBehavior;
  try {
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, y);
  }
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
  html.style.scrollBehavior = before;
}
