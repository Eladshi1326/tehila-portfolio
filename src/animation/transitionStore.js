// המצב של המעבר בין ריבוע בדף הבית לבין עמוד הפרויקט.
// mode: 'forward' כשנכנסים לפרויקט, 'back' כשחוזרים לדף הבית, null כשאין מעבר.
// הרכיבים נרשמים לשינויים כדי להתעדכן ברגע שהמעבר מתחיל או נגמר.
let state = { mode: null, project: null, from: null, key: 0 };
const listeners = new Set();

// הגלילה בדף הבית ברגע הלחיצה על ריבוע, כדי לחזור בדיוק לאותו מקום
let homeScroll = null;

function set(next) {
  state = { ...state, ...next, key: state.key + 1 };
  listeners.forEach((fn) => fn());
}

export const transitionStore = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get: () => state,

  // לחיצה על ריבוע: from הוא המיקום של ריבוע הלוגו ושל הלוגו עצמו על המסך
  startForward(project, from) {
    homeScroll = window.scrollY;
    set({ mode: 'forward', project, from });
  },

  // חזרה לדף הבית מעמוד פרויקט
  startBack(project) {
    set({ mode: 'back', project, from: null });
  },

  end() {
    set({ mode: null, project: null, from: null });
  },

  // שומרים את מקום הגלילה בדף הבית (גם כשאין אנימציה)
  rememberHomeScroll() {
    homeScroll = window.scrollY;
  },

  getHomeScroll: () => homeScroll,
};
