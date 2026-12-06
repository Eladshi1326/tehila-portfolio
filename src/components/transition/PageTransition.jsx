// המעבר בין ריבוע בדף הבית לבין עמוד הפרויקט, לשני הכיוונים.
// קדימה: כל הריבוע גדל כחתיכה אחת עד שהוא מכסה את המסך, ונעלם לתוך עמוד הפרויקט (ForwardLayer).
// אחורה: הריבוע הגדול מופיע מעל עמוד הפרויקט ומתכווץ חזרה למקום שלו בדף הבית (BackLayer).
// מתי מתחילה חזרה: ראו useRouteHold.
import { useSyncExternalStore } from 'react';
import { transitionStore } from '../../animation/transitionStore.js';
import ForwardLayer from './ForwardLayer.jsx';
import BackLayer from './BackLayer.jsx';

export default function PageTransition() {
  const state = useSyncExternalStore(transitionStore.subscribe, transitionStore.get);
  if (state.mode === 'forward') return <ForwardLayer key={state.key} project={state.project} />;
  if (state.mode === 'back') return <BackLayer key={state.key} project={state.project} released={state.released} />;
  return null;
}
