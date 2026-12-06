// האם המבקר ביקש במערכת ההפעלה פחות תנועה על המסך.
// אם כן, האנימציות מקוצרות או מדלגות ישר למצב הסופי.
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// סוג הגלילה לסקשן: רכה, או קפיצה מיידית למי שביקש פחות תנועה
export function scrollBehavior() {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}
