// מסך טעינה שקט, למי שביקש במערכת פחות תנועה: הרקע של מסך הטעינה, השם והמספר בלבד, בלי שום תנועה.
// כשהאתר מוכן (ולא לפני reducedMinDuration) האתר מופיע מיד.
import { loader as settings } from '../../data/animations.js';
import { owner } from '../../data/site.js';
import styles from './Loader.module.css';

export function createSimpleScene(root, hooks, concept) {
  const host = document.createElement('div');
  host.className = `${styles.simple} ${concept === 'canvas' ? styles.simpleLight : styles.simpleDark}`;
  const name = document.createElement('b');
  name.textContent = owner.name;
  const num = document.createElement('span');
  num.textContent = '0%';
  host.append(name, num);
  root.appendChild(host);

  let raf = 0;
  let t0 = 0;
  const frame = (time) => {
    const t = (time - t0) / 1000;
    const p = hooks.progress(t, 92);
    num.textContent = `${Math.round(p)}%`;
    if (t * 1000 >= settings.reducedMinDuration && !hooks.held()) {
      num.textContent = '100%';
      hooks.onFinale();
      hooks.onEnd();
      return;
    }
    raf = requestAnimationFrame(frame);
  };

  return {
    fonts: [['800 15px "Heebo Loader"', 'תהילה']],
    start() {
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    },
    destroy() {
      cancelAnimationFrame(raf);
      root.replaceChildren();
    },
  };
}
