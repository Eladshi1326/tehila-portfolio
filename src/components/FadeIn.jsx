// עוטף תוכן שמופיע בהדרגה (פייד אין) כשהוא נכנס למסך, פעם אחת בלבד.
// delay: השהיה במילישניות, כדי שכמה חלקים יופיעו אחד אחרי השני.
// מי שביקש פחות תנועה רואה את התוכן מיד.
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../animation/reducedMotion.js';
import styles from './FadeIn.module.css';

export default function FadeIn({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (shown) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setShown(true);
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <Tag
      ref={ref}
      className={`${styles.fade} ${className}`}
      data-in={shown ? 'true' : undefined}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
