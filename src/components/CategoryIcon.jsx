// האייקונים של הקטגוריות בדף הבית. כל אחד מצויר במיוחד לקטגוריה שלו:
// קו כהה בעובי אחיד, וחלק אחד מלא בסגול של האתר. בלי ריבוע צבעוני מסביב.
const INK = 'var(--color-ink)';
const ACCENT = 'var(--color-primary)';

const ICONS = {
  // אתרים: חלון דפדפן עם תמונה ראשית ושורות טקסט
  sites: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="5" />
      <line x1="4" y1="17" x2="44" y2="17" />
      <circle cx="10.5" cy="12.5" r="1.2" fill={INK} stroke="none" />
      <circle cx="15" cy="12.5" r="1.2" fill={INK} stroke="none" />
      <circle cx="19.5" cy="12.5" r="1.2" fill={INK} stroke="none" />
      <rect x="10" y="22" width="15" height="12" rx="2.5" fill={ACCENT} stroke="none" />
      <line x1="30" y1="24" x2="38" y2="24" />
      <line x1="30" y1="29" x2="38" y2="29" />
      <line x1="30" y1="34" x2="35" y2="34" />
    </>
  ),
  // אפליקציות: טלפון עם ארבעה אריחים, אחד מהם מלא
  apps: (
    <>
      <rect x="12" y="4" width="24" height="40" rx="6" />
      <line x1="21" y1="9" x2="27" y2="9" />
      <rect x="17" y="15" width="6" height="6" rx="1.8" fill={ACCENT} stroke="none" />
      <rect x="25.5" y="15.5" width="5" height="5" rx="1.5" />
      <rect x="17.5" y="23.5" width="5" height="5" rx="1.5" />
      <rect x="25.5" y="23.5" width="5" height="5" rx="1.5" />
      <line x1="20" y1="38" x2="28" y2="38" />
    </>
  ),
  // אתרים רספונסיביים: מסך מחשב וטלפון זה לצד זה, עם אותו תוכן
  responsive: (
    <>
      <rect x="3" y="9" width="31" height="22" rx="4" />
      <line x1="12" y1="38" x2="25" y2="38" />
      <line x1="18.5" y1="31" x2="18.5" y2="38" />
      <rect x="8.5" y="14.5" width="11" height="7" rx="2" fill={ACCENT} stroke="none" />
      <line x1="23.5" y1="16" x2="28.5" y2="16" />
      <line x1="23.5" y1="20.5" x2="27" y2="20.5" />
      <rect x="30" y="18" width="15" height="25" rx="4" fill="var(--color-bg, #faf8fc)" />
      <rect x="34" y="23" width="7" height="6" rx="1.8" fill={ACCENT} stroke="none" />
      <line x1="34.5" y1="33.5" x2="40.5" y2="33.5" />
      <line x1="34.5" y1="37.5" x2="38.5" y2="37.5" />
    </>
  ),
  // דפי נחיתה: עמוד אחד ארוך, כותרת, שורות וכפתור פעולה מלא
  landing: (
    <>
      <rect x="9" y="4" width="30" height="40" rx="5" />
      <line x1="15" y1="12" x2="33" y2="12" />
      <line x1="18" y1="17.5" x2="30" y2="17.5" />
      <rect x="15" y="23" width="18" height="8" rx="4" fill={ACCENT} stroke="none" />
      <line x1="15" y1="37" x2="21" y2="37" />
      <line x1="25" y1="37" x2="33" y2="37" />
    </>
  ),
  // מערכות: מסך ניהול עם תפריט צד וגרף עמודות
  systems: (
    <>
      <rect x="4" y="7" width="40" height="34" rx="5" />
      <line x1="33" y1="7" x2="33" y2="41" />
      <line x1="37" y1="14" x2="40" y2="14" />
      <line x1="37" y1="19.5" x2="40" y2="19.5" />
      <line x1="37" y1="25" x2="40" y2="25" />
      <rect x="9.5" y="26" width="5" height="9" rx="1.5" fill={ACCENT} stroke="none" />
      <rect x="16.5" y="20" width="5" height="15" rx="1.5" fill={ACCENT} stroke="none" />
      <rect x="23.5" y="14" width="5" height="21" rx="1.5" fill={ACCENT} stroke="none" />
    </>
  ),
};

export default function CategoryIcon({ id, size = 60 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[id]}
    </svg>
  );
}
