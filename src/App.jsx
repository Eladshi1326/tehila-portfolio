// המבנה הכללי של האתר: תפריט למעלה, העמוד באמצע ופוטר למטה
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import useScrollOnNavigate from './hooks/useScrollOnNavigate.js';

export default function App() {
  // בכל מעבר עמוד: גלילה לראש העמוד, או לסקשן שמופיע בכתובת
  useScrollOnNavigate();

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
