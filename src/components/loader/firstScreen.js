// עותק של המסך הראשון של העמוד האמיתי: התפריט והחלק העליון של העמוד, בדיוק כמו שהעמוד מציג אותם
// (אותם רכיבים ואותו עיצוב, לא תמונה). מסך הטעינה מסתיים עליו בגודל מלא,
// ולכן הוא זהה לעמוד שמתחתיו, וכשמסך הטעינה נעלם אין שום קפיצה.
import styles from './Loader.module.css';

export function cloneFirstScreen(width, height) {
  const box = document.createElement('div');
  box.className = styles.shot;
  box.setAttribute('inert', '');
  box.style.width = `${width}px`;
  box.style.height = `${height}px`;

  const header = document.querySelector('#root > header');
  if (header) box.appendChild(header.cloneNode(true));

  // מהעמוד עצמו רק החלקים שמתחילים בתוך המסך הראשון (בדף הבית זה הפתיח)
  const main = document.querySelector('#root > main');
  if (main) {
    const copy = main.cloneNode(false);
    for (const child of main.children) {
      if (child.getBoundingClientRect().top >= height) break;
      copy.appendChild(child.cloneNode(true));
    }
    box.appendChild(copy);
  }

  // בלי מזהים כפולים בעמוד, ובלי שום דבר שאפשר להגיע אליו במקלדת
  [box, ...box.querySelectorAll('[id], [inert], [tabindex]')].forEach((n) => {
    if (n !== box) n.removeAttribute('inert');
    n.removeAttribute('id');
    n.removeAttribute('tabindex');
  });
  const ready = Promise.all([...box.querySelectorAll('img')].map((img) => img.decode().catch(() => {})));
  return { box, ready };
}
