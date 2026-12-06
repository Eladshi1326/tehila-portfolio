// מאזין אחד לגלילה ולשינוי גודל המסך, שמריץ את הפונקציה פעם אחת בכל פריים.
// כך האנימציות חלקות גם בטלפון ולא עובדות יותר מדי.
import { useEffect, useRef } from 'react';

export default function useScrollFrame(onFrame, deps = []) {
  const callback = useRef(onFrame);
  callback.current = onFrame;

  useEffect(() => {
    let ticking = false;
    const run = () => {
      ticking = false;
      callback.current();
    };
    const request = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };
    run();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('load', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      window.removeEventListener('load', request);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
