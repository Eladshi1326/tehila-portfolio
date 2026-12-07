// מחבר חלק בדף להופעה בגלילה, בשני הכיוונים (ראו animation/reveal.js).
// variant: 'up' עולה מלמטה (או יורד מלמעלה כשגוללים למעלה), 'side' מגיע מהצד (מימין).
// delay: השהיה במילישניות. group: חלקים מאותה קבוצה שנכנסים יחד מופיעים אחד אחרי השני.
// gate: כל עוד הוא false החלק מחכה (למשל עד שהמעבר לעמוד נגמר).
// once: מופיע רק בפעם הראשונה ונשאר.
// מי שביקש פחות תנועה רואה הכל מיד, ובהדפסה הכל גלוי.
import { useLayoutEffect, useRef } from 'react';
import { watch } from '../animation/reveal.js';
import { prefersReducedMotion } from '../animation/reducedMotion.js';

export default function useReveal(ref, { variant = 'up', delay = 0, group = null, stagger, gate = true, once = false } = {}) {
  const control = useRef(null);
  const gateRef = useRef(gate);
  gateRef.current = gate;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const options = { variant, delay, group, gate: gateRef.current, once };
    if (stagger != null) options.stagger = stagger;
    control.current = watch(el, options);
    return () => {
      control.current.stop();
      control.current = null;
    };
  }, [ref, variant, delay, group, stagger, once]);

  useLayoutEffect(() => {
    control.current?.setGate(gate);
  }, [gate]);
}
