// מצב מסך הטעינה: האם כבר הוצג בביקור הזה.
// בזמן הטעינה מסמנים את הדף ב data-intro="pre", ואז הטקסטים של הפתיח מוסתרים
// עד שהם מופיעים ביחד ("בום") בסוף הצלילה.
const KEY = 'tehila-loader-seen';

export function shouldShowLoader() {
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

export function markLoaderSeen() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    // אם הדפדפן חוסם שמירה, פשוט ממשיכים
  }
}

// מסתיר את הטקסטים של הפתיח (לפני שהטעינה מתחילה)
export function holdIntroTexts() {
  document.documentElement.dataset.intro = 'pre';
}

// כל הטקסטים מופיעים ביחד
export function releaseIntroTexts() {
  delete document.documentElement.dataset.intro;
}
