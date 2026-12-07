// הגדרות Vite: הכלי שמריץ את האתר במחשב ובונה אותו לפרסום
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// הכתובת המלאה של האתר, בשביל התמונה שמופיעה כששולחים קישור בוואטסאפ.
// ב Netlify הכתובת מגיעה לבד בזמן הבנייה (URL). במחשב היא נשארת ריקה, וזה לא משנה כלום באתר עצמו
const siteUrl = (process.env.URL || '').replace(/\/$/, '');

const shareUrl = () => ({
  name: 'share-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
});

export default defineConfig({
  plugins: [react(), shareUrl()],
});
