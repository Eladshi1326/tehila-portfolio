// מזהה איזה סקשן בדף הבית נמצא כרגע מול העיניים,
// כדי לסמן בתפריט העליון את הקישור המתאים
import { useEffect, useState } from 'react';

export default function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!enabled) return undefined;

    const onScroll = () => {
      // הסקשן האחרון שהחלק העליון שלו כבר עבר את שליש המסך
      const line = window.innerHeight / 3;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, enabled]);

  return enabled ? active : null;
}
