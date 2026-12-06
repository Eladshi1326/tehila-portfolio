// האם הדף פתוח: אין מסך טעינה ואין מעבר בין ריבוע לעמוד פרויקט.
// בזמנים האלה הדף מסומן ב data-loading, וברגע שהסימון יורד הרכיב מתעדכן.
import { useEffect, useState } from 'react';

const isOpen = () => !document.documentElement.dataset.loading;

export default function useUnlocked() {
  const [open, setOpen] = useState(isOpen);

  useEffect(() => {
    const check = () => setOpen(isOpen());
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-loading'] });
    return () => observer.disconnect();
  }, []);

  return open;
}
