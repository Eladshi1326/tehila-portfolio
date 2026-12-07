// מעביר את ההגדרות מקובץ animations.js לעיצוב (CSS),
// כדי שגם האנימציות שכתובות ב CSS ישתמשו באותם מספרים
import { boom, reveal } from '../data/animations.js';

const ms = (v) => `${v}ms`;

export function applyAnimationVars() {
  const vars = {
    '--boom-fade': ms(boom.fadeDuration),
    '--boom-scale-duration': ms(boom.scaleDuration),
    '--boom-scale': boom.startScale,
    '--boom-ease': boom.ease,

    '--reveal-duration': ms(reveal.duration),
    '--reveal-ease': reveal.ease,
    '--reveal-distance': `${reveal.distance}px`,
    '--reveal-side': `${reveal.sideDistance}px`,
    '--reveal-scale': reveal.startScale,
  };
  const root = document.documentElement.style;
  Object.entries(vars).forEach(([k, v]) => root.setProperty(k, String(v)));
}
