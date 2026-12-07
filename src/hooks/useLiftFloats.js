// כשהפוטר נכנס למסך, הכפתורים הצפים (וואטסאפ ונגישות) עולים בצעד אחד חלק בגובה שלו,
// כך שהם יושבים מעל הפוטר ולא מסתירים את הטקסט שבו. כשהוא יוצא מהמסך הם יורדים בחזרה.
// לא עוקבים אחרי כל פיקסל של הגלילה: בטלפון (בעיקר באנדרואיד) זה גורם לכפתורים לרעוד.
// הגובה נשמר במשתנה --float-lift על הדף, והכפתורים זזים לפיו (ראו styles/animations.css).
import { useEffect, useRef } from 'react';

export default function useLiftFloats() {
  const ref = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const footer = ref.current;
    if (!footer) return undefined;
    let shown = false;
    const apply = () => {
      root.style.setProperty('--float-lift', shown ? `${Math.round(footer.offsetHeight)}px` : '0px');
    };
    const io = new IntersectionObserver(([entry]) => {
      shown = entry.isIntersecting;
      apply();
    });
    io.observe(footer);
    // הגובה של הפוטר יכול להשתנות (למשל בסיבוב הטלפון)
    const ro = new ResizeObserver(apply);
    ro.observe(footer);
    return () => {
      io.disconnect();
      ro.disconnect();
      root.style.removeProperty('--float-lift');
    };
  }, []);

  return ref;
}
