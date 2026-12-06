// נקודת הכניסה של האתר: טוען את העיצוב ומציג את האפליקציה בעמוד
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { applyAnimationVars } from './animation/cssVars.js';
import { shouldShowLoader, holdIntroTexts } from './animation/introState.js';
import { startPreload, startBackground } from './animation/preloader.js';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';

// הזמנים של האנימציות מקובץ ההגדרות עוברים לעיצוב
applyAnimationVars();

// בכניסה הראשונה: הטקסטים של הפתיח מוסתרים ואי אפשר לגלול עד שמסך הטעינה נגמר
if (shouldShowLoader()) {
  // התמונות של המסך הראשון מתחילות להיטען כבר עכשיו, מסך הטעינה מחכה להן
  startPreload(window.location.pathname);
  holdIntroTexts();
  document.documentElement.dataset.loading = 'true';
  window.history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
} else {
  // בלי מסך טעינה: המסכים של הפרויקטים נטענים ברקע אחרי שהעמוד עצמו נטען
  const later = () => setTimeout(() => startBackground(window.location.pathname), 300);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
