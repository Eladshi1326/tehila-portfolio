// עוטף תוכן שמופיע כשהוא נכנס למסך, ונעלם כשהוא יוצא ממנו, כך שבכל גלילה חוזרת הוא מופיע שוב
// (מלמטה כשגוללים למטה, מלמעלה כשגוללים למעלה). ראו hooks/useReveal.js.
// delay: השהיה במילישניות. variant: 'up' או 'side'. group: חלקים שמופיעים אחד אחרי השני.
// twoWay={false}: מופיע רק בפעם הראשונה ונשאר.
// מי שביקש פחות תנועה רואה את התוכן מיד.
import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';

export default function FadeIn({
  as: Tag = 'div',
  delay = 0,
  variant = 'up',
  group = null,
  gate = true,
  twoWay = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  useReveal(ref, { variant, delay, group, gate, once: !twoWay });

  return (
    <Tag ref={ref} className={className || undefined} {...rest}>
      {children}
    </Tag>
  );
}
