// מודדים את הפתיח המוסתר של עמוד הפרויקט כאילו העמוד בראש הגלילה:
// ממש מתחת לתפריט העליון, ובאותו רוחב כמו התוכן של הדף.
import { introParts } from '../../animation/cardMorph.js';

export function measureIntro(nodes) {
  const header = document.querySelector('header');
  const main = document.querySelector('main');
  const box = main ? main.getBoundingClientRect() : { left: 0, width: nodes.root.clientWidth };
  Object.assign(nodes.measure.style, {
    top: `${header ? header.offsetHeight : 0}px`,
    left: `${box.left}px`,
    width: `${box.width}px`,
  });
  return introParts(nodes.measure.firstElementChild, nodes.root.clientWidth, nodes.root.clientHeight);
}
