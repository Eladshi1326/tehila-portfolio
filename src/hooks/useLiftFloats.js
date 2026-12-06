// כשהפוטר נכנס למסך, הכפתורים הצפים (וואטסאפ ונגישות) עולים בדיוק בגובה שלו,
// כך שהם יושבים מעל הפוטר ולא מסתירים את הטקסט שבו.
// הגובה נשמר במשתנה --float-lift על הדף, והכפתורים זזים לפיו (ראו styles/animations.css).
import { useEffect, useRef } from 'react';

export default function useLiftFloats() {
  const ref = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const update = () => {
      raf = 0;
      const footer = ref.current;
      if (!footer) return;
      const lift = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
      root.style.setProperty('--float-lift', `${Math.round(lift)}px`);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      root.style.removeProperty('--float-lift');
    };
  }, []);

  return ref;
}
