// התמונה שליד המטרה בעמוד של כל פרויקט (בכרטיס "המטרה" שב"על הפרויקט").
// בחרנו לכל פרויקט מסך צבעוני ומייצג שהוא לא המסך הראשון שכבר מופיע בראש העמוד.
// התמונות כבר חתוכות ומוקטנות בתיקייה public/images/goal (רק החלק העליון של המסך, או קטע נבחר מהעמוד).
// kind: איך התמונה ממוסגרת.
//   'desktop' מסגרת של דפדפן (פס עליון עם שלוש נקודות), יחס 16 על 10.
//   'phone' מסגרת של טלפון, רואים את החלק העליון של המסך.
//   'kiosk' מסגרת גבוהה של עמדת הזמנה (פארמרי).
// focus: איזה חלק של התמונה נשאר בתוך המסגרת אם היחס לא זהה (object-position).

export const goalImages = {
  // אתר: עמוד קטגוריה עם באנר כתום והספרים
  store: { src: '/images/goal/store.webp', kind: 'desktop', alt: 'עמוד קטגוריה באתר stoRe עם באנר של ספר חדש', focus: '50% 0%' },
  // אתר: עמוד וטרינרית
  happytails: { src: '/images/goal/happytails.webp', kind: 'desktop', alt: 'עמוד וטרינרית באתר Happy Tails', focus: '50% 0%' },
  // אתר: הגלריה "רגעים מהעגלה" מאמצע דף הבית
  driptrip: { src: '/images/goal/driptrip.webp', kind: 'desktop', alt: 'גלריית התמונות של עגלת הקפה DRIP TRIP', focus: '50% 0%' },
  // אתר: דף מוצר של בירת הפיה
  unatural: { src: '/images/goal/unatural.webp', kind: 'desktop', alt: 'דף מוצר של בירה באתר UNATURAL', focus: '50% 0%' },
  // אפליקציה: מסך "היום שלי" עם הקלוריות והארוחות
  fit: { src: '/images/goal/fit.webp', kind: 'phone', alt: 'מסך היום שלי באפליקציית הכושר, עם קלוריות וארוחות', focus: '50% 0%' },
  // אפליקציה: דף הבית עם קטגוריות ופריטים להשאלה
  hashailon: { src: '/images/goal/hashailon.webp', kind: 'phone', alt: 'דף הבית של השאילון עם קטגוריות ופריטים להשאלה', focus: '50% 0%' },
  // אפליקציה: מסך הבית הצבעוני עם המקצועות
  lomdim: { src: '/images/goal/lomdim.webp', kind: 'phone', alt: 'מסך הבית של לומדים עם המפגש הבא והמקצועות', focus: '50% 0%' },
  // אפליקציה: מסך הבית עם סיור מומלץ ואתרים
  walkie: { src: '/images/goal/walkie.webp', kind: 'phone', alt: 'מסך הבית של WALKIE TALKIE עם סיור מומלץ בעיר העתיקה', focus: '50% 0%' },
  // אפליקציה: מסך הבית עם קטגוריות ובעלי מקצוע
  gethandy: { src: '/images/goal/gethandy.webp', kind: 'phone', alt: 'מסך הבית של GET HANDY עם קטגוריות ובעלי מקצוע', focus: '50% 0%' },
  // אפליקציה: תוצאות חיפוש של מסלולים
  easyplan: { src: '/images/goal/easyplan.webp', kind: 'phone', alt: 'תוצאות חיפוש מסלול באפליקציית EASY PLAN', focus: '50% 0%' },
  // אפליקציה: מסך הבית עם סוגי המגרשים
  sportmate: { src: '/images/goal/sportmate.webp', kind: 'phone', alt: 'מסך הבית של SportMate עם סוגי מגרשים ומגרשים באזור', focus: '50% 0%' },
  // אתר רספונסיבי: עמוד אודות עם התמונה והמספרים
  ometz: { src: '/images/goal/ometz.webp', kind: 'desktop', alt: 'עמוד האודות באתר אומץ לב', focus: '50% 0%' },
  // אתר רספונסיבי: עמוד הופעה
  barby: { src: '/images/goal/barby.webp', kind: 'desktop', alt: 'עמוד הופעה באתר בארבי', focus: '50% 0%' },
  // אתר רספונסיבי: בחירת סוג כרטיס ברכישה
  drones: { src: '/images/goal/drones.webp', kind: 'desktop', alt: 'בחירת סוג כרטיס באתר כנס הרחפנים', focus: '50% 0%' },
  // אתר רספונסיבי: בחירת אימון בהרשמה, עם התמונות
  maslul: { src: '/images/goal/maslul.webp', kind: 'desktop', alt: 'בחירת אימון בהרשמה באתר מסלול', focus: '50% 0%' },
  // דף נחיתה: ההודעה אחרי ההרשמה לאירוע
  launch: { src: '/images/goal/launch.webp', kind: 'desktop', alt: 'הודעת אישור ההרשמה לאירוע ההשקה של UNATURAL', focus: '50% 0%' },
  // דף נחיתה: הגרסה לטלפון
  playgym: { src: '/images/goal/playgym.webp', kind: 'phone', alt: 'דף הנחיתה של PlayGym בטלפון', focus: '50% 0%' },
  // מערכת: נתונים וסטטיסטיקות (התמונה ביחס 16 על 9, נשמר הצד הימני עם התפריט)
  hapina: { src: '/images/goal/hapina.webp', kind: 'desktop', alt: 'מסך הנתונים והסטטיסטיקות של הפינה השקטה', focus: '100% 0%' },
  // עמדת הזמנה: מדף משככי כאבים עם המוצרים
  pharmery: { src: '/images/goal/pharmery.webp', kind: 'kiosk', alt: 'מסך משככי כאבים בעמדת ההזמנה של Pharmery', focus: '50% 0%' },
};
