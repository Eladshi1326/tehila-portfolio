// טקסט שנכתב מהר אות אחרי אות, כמו הקלדה במקלדת, עם סמן דק מהבהב במקום הכתיבה.
// כל הטקסט תופס את המקום שלו כבר מההתחלה (האותיות שעוד לא נכתבו רק מוסתרות), כך ששום דבר לא זז.
// קוראי מסך מקבלים מיד את הטקסט המלא.
// go: מתי מותר להתחיל (למשל אחרי שהשורה הקודמת נגמרה).
// onView: מתחילים רק כשהטקסט נכנס למסך, פעם אחת בלבד.
// linger: הסמן נשאר להבהב עוד רגע בסוף.
// מי שביקש פחות תנועה רואה את כל הטקסט מיד.
import { useEffect, useMemo, useRef, useState } from 'react';
import { pageTransition as settings } from '../../data/animations.js';
import { prefersReducedMotion } from '../../animation/reducedMotion.js';
import useUnlocked from '../../hooks/useUnlocked.js';
import styles from './TypeText.module.css';

export default function TypeText({
  as: Tag = 'p',
  text = '',
  speed = settings.typeSpeed,
  go = true,
  onView = false,
  linger = false,
  onDone,
  className = '',
}) {
  const chars = useMemo(() => Array.from(text), [text]);
  const boxRef = useRef(null);
  const caretRef = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const unlocked = useUnlocked();
  const [seen, setSeen] = useState(!onView);
  // wait: עוד לא התחיל, typing: באמצע, done: נגמר
  const [step, setStep] = useState(() => (prefersReducedMotion() || !chars.length ? 'done' : 'wait'));

  // ברגע שמותר, מתחילים (ומשם ממשיכים עד הסוף גם אם משהו משתנה)
  if (step === 'wait' && go && seen && unlocked) setStep('typing');

  // מחכים שהטקסט ייכנס למסך
  useEffect(() => {
    if (seen) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSeen(true);
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, [seen]);

  // הכתיבה עצמה: לפי הזמן שעבר, כדי שתהיה באותה מהירות גם כשהמחשב איטי
  useEffect(() => {
    if (step !== 'typing') return undefined;
    const letters = boxRef.current.querySelector('[data-chars]').children;
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    const tick = (now) => {
      // הזמן של הפריים יכול להיות קצת לפני ההתחלה, לכן לפחות אות אחת
      const count = Math.min(letters.length, Math.max(1, Math.floor((now - start) / speed) + 1));
      for (; shown < count; shown++) letters[shown].style.visibility = 'visible';
      caretRef.current?.classList.remove(styles.caret);
      caretRef.current = letters[count - 1];
      caretRef.current.classList.add(styles.caret);
      if (count >= letters.length) setStep('done');
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [step, speed]);

  // סוף: הסמן נעלם (מיד, או אחרי רגע), וממשיכים לטקסט הבא
  useEffect(() => {
    if (step !== 'done') return undefined;
    doneRef.current?.();
    const caret = caretRef.current;
    if (!caret) return undefined;
    if (!linger) {
      caret.classList.remove(styles.caret);
      return undefined;
    }
    const timer = setTimeout(() => caret.classList.remove(styles.caret), settings.caretLinger);
    return () => {
      clearTimeout(timer);
      caret.classList.remove(styles.caret);
    };
  }, [step, linger]);

  return (
    <Tag ref={boxRef} className={`${className} ${styles.typing}`} data-step={step}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true" data-chars="">
        {chars.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </span>
    </Tag>
  );
}
