// המצב של המעבר בין ריבוע בדף הבית לבין עמוד הפרויקט.
// mode: 'forward' כשנכנסים לפרויקט, 'back' כשחוזרים לדף הבית, null כשאין מעבר.
// released: בחזרה, אחרי שהריבוע הגדול כיסה את עמוד הפרויקט ואפשר להציג את דף הבית מתחתיו.
// הרכיבים נרשמים לשינויים כדי להתעדכן ברגע שהמעבר מתחיל או נגמר.
let state = { mode: null, project: null, released: false, key: 0 };
const listeners = new Set();

// הגלילה בדף הבית ברגע הלחיצה על ריבוע, כדי לחזור בדיוק לאותו מקום
let homeScroll = null;

function set(next) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
}

export const transitionStore = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get: () => state,

  // לחיצה על ריבוע בדף הבית
  startForward(project) {
    homeScroll = window.scrollY;
    set({ mode: 'forward', project, released: false, key: state.key + 1 });
  },

  // חזרה לדף הבית מעמוד פרויקט
  startBack(project) {
    set({ mode: 'back', project, released: false, key: state.key + 1 });
  },

  // בחזרה: הריבוע הגדול כבר מכסה הכל, אפשר להציג את דף הבית מתחתיו
  release() {
    set({ released: true });
  },

  end() {
    set({ mode: null, project: null, released: false });
  },

  // שומרים את מקום הגלילה בדף הבית (גם כשאין אנימציה)
  rememberHomeScroll() {
    homeScroll = window.scrollY;
  },

  getHomeScroll: () => homeScroll,
};
