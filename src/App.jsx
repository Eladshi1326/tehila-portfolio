// המבנה הכללי של האתר: תפריט למעלה, העמוד באמצע ופוטר למטה.
// בכניסה הראשונה בכל ביקור מוצג מסך הטעינה, ומעל הכל יושבת שכבת המעבר בין ריבוע לעמוד פרויקט.
import { useCallback, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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

export default function App() {
  // בחזרה מעמוד פרויקט לדף הבית, עמוד הפרויקט נשאר מוצג עד שהמעבר מכסה אותו
  const shownLocation = useRouteHold();
  // בכל מעבר עמוד: גלילה לראש העמוד, או לסקשן שמופיע בכתובת
  useScrollOnNavigate();

  const { pathname } = useLocation();
  const [loading, setLoading] = useState(shouldShowLoader);
  // הצלילה של מסך הטעינה נוחתת על הפתיח רק בדף הבית
  const [landsOnHero] = useState(() => pathname === '/');

  // סוף מסך הטעינה: אפשר לגלול, וכל הטקסטים מופיעים ביחד
  const loaderDone = useCallback(() => {
    markLoaderSeen();
    setLoading(false);
    delete document.documentElement.dataset.loading;
    requestAnimationFrame(() => requestAnimationFrame(releaseIntroTexts));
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
      {loading && <Loader landsOnHero={landsOnHero} onDone={loaderDone} />}
    </>
  );
}
