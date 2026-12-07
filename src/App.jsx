// המבנה הכללי של האתר: תפריט למעלה, העמוד באמצע ופוטר למטה.
// בכניסה הראשונה בכל ביקור מוצג מסך הטעינה, ומעל הכל יושבת שכבת המעבר בין ריבוע לעמוד פרויקט.
import { useCallback, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/loader/Loader.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import PageTransition from './components/transition/PageTransition.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import LegalPage from './pages/legal/LegalPage.jsx';
import useScrollOnNavigate from './hooks/useScrollOnNavigate.js';
import useRouteHold from './hooks/useRouteHold.js';
import { shouldShowLoader, markLoaderSeen, releaseIntroTexts } from './animation/introState.js';
import { focusMain } from './animation/focus.js';

export default function App() {
  // בחזרה מעמוד פרויקט לדף הבית, עמוד הפרויקט נשאר מוצג עד שהמעבר מכסה אותו
  const shownLocation = useRouteHold();
  // בכל מעבר עמוד: גלילה לראש העמוד, או לסקשן שמופיע בכתובת
  useScrollOnNavigate();

  const [loading, setLoading] = useState(shouldShowLoader);

  // סוף מסך הטעינה: הדף האמיתי כבר מוצג בדיוק כמו התמונה האחרונה של מסך הטעינה.
  // אפשר לגלול, הטקסטים של הפתיח מופיעים (אם עוד לא), והפוקוס של המקלדת עובר לתוכן הראשי
  const loaderDone = useCallback(() => {
    markLoaderSeen();
    setLoading(false);
    delete document.documentElement.dataset.loading;
    delete document.documentElement.dataset.boot;
    releaseIntroTexts();
    requestAnimationFrame(() => focusMain());
  }, []);

  return (
    <>
      {/* בזמן מסך הטעינה האתר שמאחוריו לא זמין למקלדת ולקוראי מסך */}
      <Header inert={loading} />
      <main id="main" tabIndex={-1} inert={loading}>
        <Routes location={shownLocation}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/terms" element={<LegalPage key="terms" doc="terms" />} />
          <Route path="/privacy" element={<LegalPage key="privacy" doc="privacy" />} />
          <Route path="/accessibility" element={<LegalPage key="accessibility" doc="accessibility" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer inert={loading} />
      <PageTransition />
      {/* כפתור הוואטסאפ הצף מופיע אחרי מסך הטעינה */}
      {!loading && <WhatsAppFloat />}
      {loading && <Loader onDone={loaderDone} />}
    </>
  );
}
