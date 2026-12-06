// כל הפרויקטים בתיק העבודות.
// כדי להוסיף פרויקט: מוסיפים אובייקט חדש לרשימה ושמים את התמונות בתיקיית public/images.
// category: לאיזה סקשן הפרויקט שייך (ראו categories.js). כל פרויקט מופיע בסקשן אחד בלבד.

export const projects = [
  {
    "id": "store",
    "category": "sites",
    "name": "stoRe",
    "subtitle": "פרויקט הגמר שלי: חנות ספרים דיגיטלית",
    "logo": "/images/logos/store.webp",
    "logoBackground": "#13233F",
    "about": "חנות ספרים דיגיטלית בשם stoRe, שבה כל קורא בוחר אם לקנות ספר או לשכור אותו לזמן מוגבל, וזה גם פרויקט הגמר שלי בלימודי תקשורת חזותית, שבו בניתי מותג שלם מאפס: שם, לוגו, שפה ויזואלית, אתר ואפליקציה.",
    "goal": "לתת לקוראים דרך נוחה ונגישה לקרוא יותר, בלי לקנות כל ספר במחיר מלא, ולבנות חוויה אחת עקבית בין האתר לבין האפליקציה.",
    "features": [
      "אתר עם דף בית, עמוד קטגוריה ועמוד ספר",
      "אפליקציה עם מדף אישי וקורא ספרים מובנה",
      "מנויים, עגלה ופרופיל אישי",
      "שם, לוגו ושפה ויזואלית שבניתי למותג",
      "ספר פרויקט שמסכם את המחקר והתהליך"
    ],
    "siteScreens": [
      {
        "name": "דף הבית",
        "image": "/images/store/site-home.webp"
      },
      {
        "name": "דף קטגוריה",
        "image": "/images/store/site-category.webp"
      },
      {
        "name": "דף מוצר",
        "image": "/images/store/site-product.webp"
      },
      {
        "name": "השכרת ספרים",
        "image": "/images/store/site-rent.webp"
      },
      {
        "name": "עגלת קניות",
        "image": "/images/store/site-cart.webp"
      },
      {
        "name": "אישור רכישה",
        "image": "/images/store/site-confirm.webp"
      }
    ],
    "appScreens": [
      {
        "name": "פתיחה",
        "image": "/images/store/app-splash.webp"
      },
      {
        "name": "התחברות",
        "image": "/images/store/app-login.webp"
      },
      {
        "name": "בית",
        "image": "/images/store/app-home.webp"
      },
      {
        "name": "קטגוריה",
        "image": "/images/store/app-category.webp"
      },
      {
        "name": "המדף שלי",
        "image": "/images/store/app-shelf.webp"
      },
      {
        "name": "קורא הספרים",
        "image": "/images/store/app-reader.webp"
      },
      {
        "name": "מנויים",
        "image": "/images/store/app-subs.webp"
      },
      {
        "name": "סל קניות",
        "image": "/images/store/app-cart.webp"
      },
      {
        "name": "אישור רכישה",
        "image": "/images/store/app-confirm.webp"
      },
      {
        "name": "פרופיל",
        "image": "/images/store/app-profile.webp"
      },
      {
        "name": "סיכום ספר",
        "image": "/images/store/app-summary.webp"
      },
      {
        "name": "השאלה",
        "image": "/images/store/app-pull.webp"
      }
    ],
    "show": {
      "kind": "site",
      "desktop": [
        {
          "src": "/images/store/site-home.webp",
          "name": "דף הבית",
          "w": 1200,
          "h": 2580
        },
        {
          "src": "/images/store/site-category.webp",
          "name": "דף קטגוריה",
          "w": 1200,
          "h": 2580
        },
        {
          "src": "/images/store/site-product.webp",
          "name": "דף מוצר",
          "w": 1200,
          "h": 1754
        },
        {
          "src": "/images/store/site-rent.webp",
          "name": "השכרת ספרים",
          "w": 1200,
          "h": 865
        },
        {
          "src": "/images/store/site-cart.webp",
          "name": "עגלת קניות",
          "w": 1200,
          "h": 627
        },
        {
          "src": "/images/store/site-confirm.webp",
          "name": "אישור רכישה",
          "w": 1200,
          "h": 1200
        }
      ],
      "phone": [
        {
          "src": "/images/store/app-splash.webp",
          "name": "פתיחה",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-login.webp",
          "name": "התחברות",
          "w": 393,
          "h": 852
        },
        {
          "src": "/images/store/app-home.webp",
          "name": "בית",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-shelf.webp",
          "name": "המדף שלי",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-pull.webp",
          "name": "עמוד הספר",
          "w": 393,
          "h": 852
        },
        {
          "src": "/images/store/app-reader.webp",
          "name": "קורא הספרים",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-summary.webp",
          "name": "סיכום ספר",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-category.webp",
          "name": "קטגוריה",
          "w": 393,
          "h": 852
        },
        {
          "src": "/images/store/app-cart.webp",
          "name": "סל קניות",
          "w": 520,
          "h": 1127
        },
        {
          "src": "/images/store/app-subs.webp",
          "name": "מנויים",
          "w": 393,
          "h": 852
        },
        {
          "src": "/images/store/app-confirm.webp",
          "name": "אישור רכישה",
          "w": 393,
          "h": 852
        },
        {
          "src": "/images/store/app-profile.webp",
          "name": "פרופיל",
          "w": 393,
          "h": 852
        }
      ],
      "taps": [
        null,
        {
          "x": 50,
          "y": 68
        },
        {
          "x": 50,
          "y": 94
        },
        {
          "x": 52,
          "y": 25
        },
        {
          "x": 50,
          "y": 84
        },
        null,
        {
          "x": 10,
          "y": 9
        },
        {
          "x": 29,
          "y": 93
        },
        null,
        {
          "x": 28,
          "y": 49
        },
        null
      ]
    }
  },
  {
    "id": "happytails",
    "category": "sites",
    "name": "Happy Tails",
    "subtitle": "אתר לקליניקה וטרינרית",
    "logo": "/images/logos/happytails.webp",
    "logoBackground": "#EEF3FF",
    "about": "קליניקה וטרינרית בשם Happy Tails, אחד האתרים הראשונים שעיצבתי, שבו מוצגים השירותים של הקליניקה, צוות הווטרינרים ודרך פשוטה ליצור קשר.",
    "goal": "שבעלי חיות ירגישו בטוחים ובידיים טובות: אתר רגוע וחם, שקל למצוא בו שירות, להכיר את הווטרינר ולשלוח הודעה.",
    "features": [
      "דף בית",
      "עמוד שירות: חיסונים",
      "עמוד וטרינר",
      "שליחת הודעה ומסך אישור",
      "דף בית ותפריט בטלפון"
    ],
    "board": "/images/projects/happytails.webp",
    "show": {
      "kind": "site",
      "desktop": [
        {
          "src": "/images/screens/happytails/d-01-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 4878
        },
        {
          "src": "/images/screens/happytails/d-02-vaccines.webp",
          "name": "שירות: חיסונים",
          "w": 1440,
          "h": 1999
        },
        {
          "src": "/images/screens/happytails/d-03-vet-profile.webp",
          "name": "עמוד וטרינר",
          "w": 1440,
          "h": 1619
        },
        {
          "src": "/images/screens/happytails/d-04-message-sent.webp",
          "name": "ההודעה נשלחה",
          "w": 1440,
          "h": 992
        }
      ],
      "phone": [
        {
          "src": "/images/screens/happytails/m-01-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 9449
        },
        {
          "src": "/images/screens/happytails/m-02-menu.webp",
          "name": "תפריט",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 10.4,
          "y": 1.7
        }
      ]
    }
  },
  {
    "id": "driptrip",
    "category": "sites",
    "name": "DRIP TRIP",
    "subtitle": "אתר לעגלת קפה ניידת",
    "logo": "/images/logos/driptrip.webp",
    "logoBackground": "#050505",
    "about": "עגלת קפה ניידת בשם DRIP TRIP, והאתר מציג את העגלה ואת החוויה שלה עם תמונה ראשית גדולה, כותרת וכפתור פעולה ברור.",
    "goal": "להעביר את האווירה של קפה טוב בדרכים, ולתת למבקר להבין במבט אחד מה זה ולמה כדאי לעצור לכוס קפה.",
    "features": [
      "דף בית עם תמונה ראשית גדולה",
      "כותרת וכפתור פעולה על גבי התמונה",
      "דף בית בטלפון",
      "תפריט בטלפון"
    ],
    "board": "/images/projects/driptrip.webp",
    "show": {
      "kind": "site",
      "desktop": [
        {
          "src": "/images/screens/driptrip/d-01-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 4122
        }
      ],
      "phone": [
        {
          "src": "/images/screens/driptrip/m-01-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 8861
        },
        {
          "src": "/images/screens/driptrip/m-02-menu.webp",
          "name": "תפריט",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 10.4,
          "y": 1.7
        }
      ]
    }
  },
  {
    "id": "unatural",
    "category": "sites",
    "name": "UNATURAL",
    "subtitle": "חנות אונליין לבירות על טבעיות",
    "logo": "/images/logos/unatural.webp",
    "logoBackground": "#000000",
    "about": "מבשלת בירות עם טעמים על טבעיים בשם UNATURAL, והאתר הוא החנות שלה, שבה אפשר לעבור על כל הבירות והמארזים, להוסיף לעגלה ולהשלים הזמנה.",
    "goal": "ליצור עולם מסתורי ועל טבעי סביב הבירות, ועדיין לשמור על חנות ברורה ונוחה לקנייה.",
    "features": [
      "אימות גיל לפני הכניסה לאתר",
      "דף בית, הבירות שלנו ומארזים",
      "דף מוצר",
      "עגלה וקופה",
      "מסך ההזמנה התקבלה"
    ],
    "board": "/images/projects/unatural.webp",
    "show": {
      "kind": "site",
      "desktop": [
        {
          "src": "/images/screens/unatural/d-01-age-gate.webp",
          "name": "אימות גיל",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/unatural/d-02-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 2780
        },
        {
          "src": "/images/screens/unatural/d-03-beers.webp",
          "name": "הבירות שלנו",
          "w": 1440,
          "h": 1485
        },
        {
          "src": "/images/screens/unatural/d-04-packs.webp",
          "name": "מארזים",
          "w": 1440,
          "h": 1245
        },
        {
          "src": "/images/screens/unatural/d-05-product.webp",
          "name": "דף מוצר",
          "w": 1440,
          "h": 1702
        },
        {
          "src": "/images/screens/unatural/d-06-cart.webp",
          "name": "עגלה",
          "w": 1440,
          "h": 918
        },
        {
          "src": "/images/screens/unatural/d-07-checkout.webp",
          "name": "קופה",
          "w": 1440,
          "h": 1361
        },
        {
          "src": "/images/screens/unatural/d-08-order-confirmed.webp",
          "name": "ההזמנה התקבלה",
          "w": 1440,
          "h": 810
        }
      ],
      "phone": [],
      "taps": []
    }
  },
  {
    "id": "fit",
    "category": "apps",
    "name": "בכושר",
    "subtitle": "אפליקציה לתיעוד תזונה ואימונים",
    "logo": "/images/logos/fit.webp",
    "logoBackground": "#0B0F17",
    "about": "בכושר היא אפליקציה אישית למי שמתאמנת באימונים אישיים ורוצה לעקוב אחרי מה שהיא אוכלת, והמסך הראשי מראה בכל רגע כמה קלוריות נשארו להיום.",
    "goal": "שרישום ארוחה ייקח פחות מדקה ויעבוד בלחיצות בלבד, בלי הקלדה ובלי חישובים, כדי שיהיה קל להתמיד.",
    "features": [
      "מסך היום שלי עם יתרת הקלוריות",
      "הוספת אוכל בלחיצה מתוך רשימה עם תמונות",
      "התפריט שלי והוספה לתפריט",
      "תיעוד אימונים ומעקב משקל",
      "התחברות, הרשמה ופרטים אישיים"
    ],
    "board": "/images/projects/fit.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/fit/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-02-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-03-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-04-personal-details.webp",
          "name": "פרטים אישיים",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-05-home.webp",
          "name": "היום שלי",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-06-add-food.webp",
          "name": "הוספת אוכל",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-07-my-menu.webp",
          "name": "התפריט שלי",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-08-add-to-menu.webp",
          "name": "הוספה לתפריט",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-09-workouts.webp",
          "name": "אימונים",
          "w": 780,
          "h": 1733
        },
        {
          "src": "/images/screens/fit/m-10-weight.webp",
          "name": "משקל והתקדמות",
          "w": 780,
          "h": 1733
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 40,
          "y": 93
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 50,
          "y": 88
        },
        {
          "x": 50,
          "y": 81
        },
        {
          "x": 15,
          "y": 9
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 14,
          "y": 96
        }
      ]
    }
  },
  {
    "id": "hashailon",
    "category": "apps",
    "name": "השאילון",
    "subtitle": "אפליקציה להשאלת ציוד לזמן מוגבל",
    "logo": "/images/logos/hashailon.webp",
    "logoBackground": "#FFFFFF",
    "about": "השאילון היא אפליקציה שבה שואלים ציוד לזמן מוגבל במקום לקנות אותו: מחפשים פריט או נכנסים לקטגוריה, בוחרים תאריכים ומזמינים.",
    "goal": "להפוך השאלה של ציוד לפשוטה כמו קנייה באתר: לראות מיד אם הפריט פנוי, לבחור תאריכים ולקבל אישור ברור.",
    "features": [
      "חיפוש, תוצאות חיפוש ועמוד קטגוריה",
      "עמוד פריט עם בחירת תאריכים",
      "אישור הזמנה",
      "מועדפים ופרופיל עם ההשאלות שלי",
      "התחברות, הרשמה ותפריט צד"
    ],
    "board": "/images/projects/hashailon.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/hashailon/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-02-welcome.webp",
          "name": "ברוכים הבאים",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-03-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-04-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-05-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-06-side-menu.webp",
          "name": "תפריט צד",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-07-search-results.webp",
          "name": "תוצאות חיפוש",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-08-category-games.webp",
          "name": "קטגוריית משחקים",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-09-item-details.webp",
          "name": "פרטי פריט",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-10-item-dates.webp",
          "name": "בחירת תאריכים",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-11-order-confirmed.webp",
          "name": "אישור הזמנה",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-12-favorites.webp",
          "name": "מועדפים",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/hashailon/m-13-profile.webp",
          "name": "הפרופיל שלי",
          "w": 780,
          "h": 3018
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 50,
          "y": 53
        },
        {
          "x": 40,
          "y": 50
        },
        {
          "x": 50,
          "y": 65
        },
        {
          "x": 90,
          "y": 8
        },
        {
          "x": 35,
          "y": 8
        },
        {
          "x": 90,
          "y": 8
        },
        {
          "x": 81,
          "y": 30
        },
        {
          "x": 73,
          "y": 79
        },
        {
          "x": 50,
          "y": 94
        },
        {
          "x": 50,
          "y": 66
        },
        {
          "x": 21,
          "y": 92
        }
      ]
    }
  },
  {
    "id": "lomdim",
    "category": "apps",
    "name": "לומדים",
    "subtitle": "אפליקציה למציאת קבוצות למידה לבגרויות",
    "logo": "/images/logos/lomdim.webp",
    "logoBackground": "#2FB5C4",
    "about": "לומדים מחברת בין תלמידים שמתכוננים לבגרויות, וכך אפשר למצוא קבוצת למידה לפי מקצוע, לראות מתי ואיפה היא נפגשת ולהצטרף, או לפתוח קבוצה חדשה.",
    "goal": "ללמוד ביחד במקום לבד: למצוא תוך כמה שניות קבוצה שמתאימה במקצוע, בזמן ובמקום, ולפתוח קבוצה חדשה בשלושה צעדים פשוטים.",
    "features": [
      "מסך בית וחיפוש קבוצות לפי מקצוע",
      "עמוד קבוצה ומסך הצטרפות",
      "יצירת קבוצה בשלושה שלבים",
      "הקבוצות שלי והתראות",
      "פרופיל אישי"
    ],
    "board": "/images/projects/lomdim.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/lomdim/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-02-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-03-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-04-home.webp",
          "name": "מסך בית",
          "w": 780,
          "h": 2598
        },
        {
          "src": "/images/screens/lomdim/m-05-search.webp",
          "name": "חיפוש",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-06-group.webp",
          "name": "עמוד קבוצה",
          "w": 780,
          "h": 2051
        },
        {
          "src": "/images/screens/lomdim/m-07-joined.webp",
          "name": "הצטרפת לקבוצה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-08-my-groups.webp",
          "name": "הקבוצות שלי",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-09-profile.webp",
          "name": "פרופיל",
          "w": 780,
          "h": 2610
        },
        {
          "src": "/images/screens/lomdim/m-10-create-subject.webp",
          "name": "יצירת קבוצה, מקצוע",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-11-create-when.webp",
          "name": "יצירת קבוצה, מתי ואיפה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-12-create-summary.webp",
          "name": "יצירת קבוצה, סיכום",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/lomdim/m-13-notifications.webp",
          "name": "התראות",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 39.2,
          "y": 92.9
        },
        {
          "x": 50,
          "y": 74.1
        },
        {
          "x": 58.2,
          "y": 17.3
        },
        {
          "x": 50,
          "y": 40
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 50,
          "y": 59.7
        },
        {
          "x": 15.2,
          "y": 92.2
        },
        {
          "x": 50,
          "y": 94.9
        },
        {
          "x": 50,
          "y": 92.9
        },
        {
          "x": 50,
          "y": 92.9
        },
        {
          "x": 50,
          "y": 92.9
        }
      ]
    }
  },
  {
    "id": "walkie",
    "category": "apps",
    "name": "WALKIE TALKIE",
    "subtitle": "סיורי אודיו מודרכים בירושלים",
    "logo": "/images/logos/walkie.webp",
    "logoBackground": "#FFFFFF",
    "about": "אפליקציה לסיורי אודיו בירושלים: בוחרים סיור, יוצאים לדרך ושומעים את הסיפור של כל מקום בדיוק כשמגיעים אליו.",
    "goal": "לתת חוויה של סיור מודרך גם בלי מדריך: ניווט ברור בין הנקודות, סיפור בכל תחנה ותחושה של הרפתקה בעיר.",
    "features": [
      "סינון סיורים ועמוד פרטי סיור",
      "מהלך הסיור ועמוד לכל נקודה",
      "ניווט במציאות רבודה",
      "מסך סיום סיור, מועדפים והתראות",
      "פרופיל ותפריט צד"
    ],
    "board": "/images/projects/walkie.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/walkie/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-02-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-03-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-04-home.webp",
          "name": "מסך בית",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-05-tour-point.webp",
          "name": "נקודת סיור",
          "w": 780,
          "h": 2123
        },
        {
          "src": "/images/screens/walkie/m-06-ar-navigation.webp",
          "name": "ניווט AR",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-07-profile.webp",
          "name": "פרופיל",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-08-favorites.webp",
          "name": "מועדפים",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-09-tour-details.webp",
          "name": "פרטי סיור",
          "w": 780,
          "h": 2507
        },
        {
          "src": "/images/screens/walkie/m-10-tour-in-progress.webp",
          "name": "מהלך סיור",
          "w": 780,
          "h": 2290
        },
        {
          "src": "/images/screens/walkie/m-11-tour-complete.webp",
          "name": "סיום סיור",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-12-filter-results.webp",
          "name": "תוצאות סינון",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-13-side-menu.webp",
          "name": "תפריט צד",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/walkie/m-14-notifications.webp",
          "name": "התראות",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 50,
          "y": 94.4
        },
        {
          "x": 50,
          "y": 71.3
        },
        {
          "x": 80.8,
          "y": 77.9
        },
        {
          "x": 50,
          "y": 94.3
        },
        {
          "x": 17.4,
          "y": 93.4
        },
        {
          "x": 39.3,
          "y": 93.4
        },
        {
          "x": 50,
          "y": 31.4
        },
        {
          "x": 50,
          "y": 95.2
        },
        {
          "x": 17.4,
          "y": 52.8
        },
        {
          "x": 50,
          "y": 73.1
        },
        {
          "x": 89.6,
          "y": 9.6
        },
        {
          "x": 62.7,
          "y": 51
        }
      ]
    }
  },
  {
    "id": "gethandy",
    "category": "apps",
    "name": "GET HANDY",
    "subtitle": "אפליקציה למציאת בעלי מקצוע לבית",
    "logo": "/images/logos/gethandy.webp",
    "logoBackground": "#EEF2F6",
    "about": "אפליקציה שעוזרת למצוא בעל מקצוע לתיקונים בבית: מסננים לפי מה שצריך, משווים בין פרופילים, קובעים ביקור וממשיכים את השיחה בצ׳אט.",
    "goal": "לבנות אמון כבר מהמסך הראשון: לראות מראש מי מגיע ומתי הוא פנוי, ולקבוע ביקור בכמה לחיצות.",
    "features": [
      "חיפוש, סינון ותוצאות",
      "פרופיל בעל מקצוע",
      "הזמנת ביקור ומסך הביקור נקבע",
      "הודעות ושיחה עם בעל המקצוע",
      "הפרופיל שלי ותפריט צד"
    ],
    "board": "/images/projects/gethandy.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/gethandy/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-02-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-03-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-04-home.webp",
          "name": "מסך בית",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-05-category-results.webp",
          "name": "תוצאות סינון",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-06-filter.webp",
          "name": "סינון",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-07-search-results.webp",
          "name": "תוצאות חיפוש",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-08-pro-profile.webp",
          "name": "פרופיל בעל מקצוע",
          "w": 780,
          "h": 2823
        },
        {
          "src": "/images/screens/gethandy/m-09-booking.webp",
          "name": "הזמנת ביקור",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-10-booking-confirmed.webp",
          "name": "הביקור נקבע",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-11-chat.webp",
          "name": "שיחה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-12-messages.webp",
          "name": "הודעות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/gethandy/m-13-my-profile.webp",
          "name": "הפרופיל שלי",
          "w": 780,
          "h": 2352
        },
        {
          "src": "/images/screens/gethandy/m-14-side-menu.webp",
          "name": "תפריט צד",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 50.1,
          "y": 94.5
        },
        {
          "x": 50,
          "y": 69.8
        },
        {
          "x": 38.4,
          "y": 36.8
        },
        {
          "x": 10.4,
          "y": 46.7
        },
        {
          "x": 63.9,
          "y": 92.4
        },
        {
          "x": 50,
          "y": 42.1
        },
        {
          "x": 65.4,
          "y": 95.7
        },
        {
          "x": 67.7,
          "y": 90.6
        },
        {
          "x": 50,
          "y": 65.4
        },
        {
          "x": 89.6,
          "y": 9.6
        },
        {
          "x": 82.1,
          "y": 94.1
        },
        {
          "x": 10.4,
          "y": 6.9
        }
      ]
    }
  },
  {
    "id": "easyplan",
    "category": "apps",
    "name": "EASY PLAN",
    "subtitle": "תכנון נסיעה בתחבורה ציבורית",
    "logo": "/images/logos/easyplan.webp",
    "logoBackground": "#2E6BE6",
    "about": "אפליקציה שעוזרת לתכנן נסיעה בתחבורה ציבורית: בוחרים לאן נוסעים ומתי, ומקבלים מסלול מפורט עם כל השלבים, הקווים והתחנות.",
    "goal": "להוריד את הלחץ מהנסיעה: לדעת בכל רגע מה הצעד הבא, כמה זמן נשאר ואיפה יורדים.",
    "features": [
      "בית עם יעדים שמורים ויעדים אחרונים",
      "תוצאות חיפוש ובחירת יום ושעה",
      "פירוט מסלול וניווט שלב אחר שלב",
      "תחנות, קווים ומועדפים",
      "כרטיסים ותפריט צד"
    ],
    "board": "/images/projects/easyplan.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/easyplan/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-02-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-03-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-04-home.webp",
          "name": "בית",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-05-search-results.webp",
          "name": "תוצאות חיפוש",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-06-date-time.webp",
          "name": "בחירת יום ושעה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-07-route-details.webp",
          "name": "פירוט מסלול",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-08-navigation.webp",
          "name": "ניווט",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-09-navigation-steps.webp",
          "name": "ניווט, כל השלבים",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-10-arrival.webp",
          "name": "הגעה ליעד",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-11-favorites.webp",
          "name": "מועדפים",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-12-new-destination.webp",
          "name": "יעד חדש",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-13-tickets.webp",
          "name": "כרטיסים",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-14-stations.webp",
          "name": "תחנות",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-15-lines.webp",
          "name": "קווים",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/easyplan/m-16-side-menu.webp",
          "name": "תפריט צד",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 50,
          "y": 94
        },
        {
          "x": 50,
          "y": 86
        },
        {
          "x": 50,
          "y": 32
        },
        {
          "x": 33,
          "y": 28
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 14,
          "y": 78
        },
        {
          "x": 50,
          "y": 65
        },
        {
          "x": 50,
          "y": 69
        },
        {
          "x": 14,
          "y": 47
        },
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 69,
          "y": 94
        },
        {
          "x": 50,
          "y": 49
        },
        {
          "x": 90,
          "y": 10
        }
      ]
    }
  },
  {
    "id": "sportmate",
    "category": "apps",
    "name": "SportMate",
    "subtitle": "אפליקציה למציאת מגרשי ספורט",
    "logo": "/images/logos/courts.webp",
    "logoBackground": "#FFFFFF",
    "about": "אפליקציה שעוזרת למצוא מגרש ספורט קרוב ולקבוע משחק, עם המגרשים באזור, סוג המגרש והמרחק מהמיקום הנוכחי.",
    "goal": "שיהיה קל לצאת לשחק: לסנן לפי סוג מגרש, לראות מה הכי קרוב ולקבוע משחק בלי טלפונים מיותרים.",
    "features": [
      "ספלאש, הרשמה והתחברות",
      "מסך בית עם סינון לפי סוג מגרש",
      "חיפוש מגרשים",
      "עמוד מגרש וקביעת משחק",
      "פרופיל"
    ],
    "board": "/images/projects/courts.webp",
    "show": {
      "kind": "app",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/sportmate/m-01-splash.webp",
          "name": "מסך פתיחה",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/sportmate/m-02-signup.webp",
          "name": "הרשמה",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/sportmate/m-03-login.webp",
          "name": "התחברות",
          "w": 780,
          "h": 1691
        },
        {
          "src": "/images/screens/sportmate/m-04-home.webp",
          "name": "מסך בית",
          "w": 780,
          "h": 1741
        },
        {
          "src": "/images/screens/sportmate/m-05-home-filtered.webp",
          "name": "סינון מגרשי טניס",
          "w": 780,
          "h": 1741
        },
        {
          "src": "/images/screens/sportmate/m-06-search.webp",
          "name": "חיפוש מגרשים",
          "w": 780,
          "h": 1741
        },
        {
          "src": "/images/screens/sportmate/m-07-court.webp",
          "name": "עמוד מגרש וקביעת משחק",
          "w": 780,
          "h": 1741
        },
        {
          "src": "/images/screens/sportmate/m-08-profile.webp",
          "name": "פרופיל",
          "w": 780,
          "h": 1691
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 50
        },
        {
          "x": 31,
          "y": 92
        },
        {
          "x": 50,
          "y": 86
        },
        {
          "x": 39,
          "y": 36.3
        },
        {
          "x": 50,
          "y": 20.2
        },
        {
          "x": 32,
          "y": 43.9
        },
        {
          "x": 69,
          "y": 92.7
        }
      ]
    }
  },
  {
    "id": "ometz",
    "category": "responsive",
    "name": "אומץ לב",
    "subtitle": "אתר לאילוף כלבים וכלבנות טיפולית",
    "logo": "/images/logos/ometz.webp",
    "logoBackground": "#FFF7EC",
    "about": "אומץ לב הוא מותג לאילוף כלבים בשיטה חיובית ולכלבנות טיפולית לילדים, והאתר שלו חי ועובד היום ומציג את השירותים, את הסיפור של המותג ואת המחירון.",
    "goal": "אתר חם ואמין שמשדר מקצועיות ואהבה לכלבים, ושקל למצוא בו את השירות המתאים וליצור קשר, גם מהטלפון.",
    "features": [
      "דף בית עם תמונה גדולה",
      "עמודי שירות: כלבנות טיפולית ואילוף",
      "עמוד אודות ומחירון",
      "עמוד מוצרים",
      "התאמה מלאה לטלפון"
    ],
    "liveUrl": "https://ometzlev.co.il",
    "wideScreens": [
      {
        "name": "דף הבית",
        "image": "/images/ometz-lev/after-d.webp"
      },
      {
        "name": "כלבנות טיפולית",
        "image": "/images/ometz-lev/therapy-d.webp"
      }
    ],
    "appScreens": [
      {
        "name": "דף הבית",
        "image": "/images/ometz-lev/after-m.webp"
      },
      {
        "name": "כלבנות טיפולית",
        "image": "/images/ometz-lev/therapy-m.webp"
      },
      {
        "name": "אודות",
        "image": "/images/ometz-lev/about-m.webp"
      },
      {
        "name": "מחירון",
        "image": "/images/ometz-lev/pricing-m.webp"
      }
    ],
    "show": {
      "kind": "responsive",
      "desktop": [
        {
          "src": "/images/screens/ometz/d-01-home.webp",
          "name": "דף הבית",
          "w": 1000,
          "h": 625
        },
        {
          "src": "/images/screens/ometz/d-02-therapy-dogs.webp",
          "name": "כלבנות טיפולית",
          "w": 1000,
          "h": 625
        }
      ],
      "phone": [
        {
          "src": "/images/screens/ometz/m-01-home.webp",
          "name": "דף הבית",
          "w": 520,
          "h": 1125
        },
        {
          "src": "/images/screens/ometz/m-02-therapy-dogs.webp",
          "name": "כלבנות טיפולית",
          "w": 520,
          "h": 1125
        },
        {
          "src": "/images/screens/ometz/m-03-about.webp",
          "name": "אודות",
          "w": 520,
          "h": 1125
        },
        {
          "src": "/images/screens/ometz/m-04-pricing.webp",
          "name": "מחירון",
          "w": 520,
          "h": 1125
        }
      ],
      "taps": []
    }
  },
  {
    "id": "barby",
    "category": "responsive",
    "name": "בארבי",
    "subtitle": "אתר למועדון ההופעות בארבי",
    "logo": "/images/logos/barby.webp",
    "logoBackground": "#1A1212",
    "about": "בארבי הוא מועדון הופעות חיות, והאתר מציג את לוח ההופעות, עמוד לכל אמן ותהליך מלא של רכישת כרטיסים.",
    "goal": "להעביר את האנרגיה של הופעה חיה, ועדיין לשמור על רכישת כרטיסים פשוטה וברורה שמסתיימת עם הכרטיסים ביד.",
    "features": [
      "דף בית עם לוח הופעות",
      "עמוד הופעה לכל אמן",
      "רכישה בשלושה שלבים: כרטיסים, פרטים ותשלום",
      "אישור עם אפשרות להוריד את הכרטיסים",
      "גרסה מלאה לטלפון"
    ],
    "note": "האתר הוא חלק מפרויקט שעשיתי בלימודים.",
    "board": "/images/projects/barby.webp",
    "show": {
      "kind": "responsive",
      "desktop": [
        {
          "src": "/images/screens/barby/d-01-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 4219
        },
        {
          "src": "/images/screens/barby/d-02-show-page.webp",
          "name": "עמוד הופעה",
          "w": 1440,
          "h": 2575
        },
        {
          "src": "/images/screens/barby/d-03-checkout-tickets.webp",
          "name": "רכישה: בחירת כרטיסים",
          "w": 1440,
          "h": 1619
        },
        {
          "src": "/images/screens/barby/d-04-checkout-details.webp",
          "name": "רכישה: פרטים",
          "w": 1440,
          "h": 1458
        },
        {
          "src": "/images/screens/barby/d-05-checkout-payment.webp",
          "name": "רכישה: תשלום",
          "w": 1440,
          "h": 1565
        },
        {
          "src": "/images/screens/barby/d-06-confirmation.webp",
          "name": "נתראה בהופעה",
          "w": 1440,
          "h": 810
        }
      ],
      "phone": [
        {
          "src": "/images/screens/barby/m-01-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 8035
        },
        {
          "src": "/images/screens/barby/m-02-menu.webp",
          "name": "תפריט",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/barby/m-03-show-page.webp",
          "name": "עמוד הופעה",
          "w": 780,
          "h": 4265
        },
        {
          "src": "/images/screens/barby/m-04-checkout-tickets.webp",
          "name": "רכישה: בחירת כרטיסים",
          "w": 780,
          "h": 2216
        },
        {
          "src": "/images/screens/barby/m-05-checkout-details.webp",
          "name": "רכישה: פרטים",
          "w": 780,
          "h": 2014
        },
        {
          "src": "/images/screens/barby/m-06-checkout-payment.webp",
          "name": "רכישה: תשלום",
          "w": 780,
          "h": 2146
        },
        {
          "src": "/images/screens/barby/m-07-confirmation.webp",
          "name": "נתראה בהופעה",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 10.4,
          "y": 0.87
        },
        {
          "x": 50,
          "y": 59.15
        },
        {
          "x": 64.2,
          "y": 28.12
        },
        {
          "x": 29.2,
          "y": 65.85
        },
        {
          "x": 29.2,
          "y": 62.43
        },
        {
          "x": 29.2,
          "y": 64.74
        }
      ]
    }
  },
  {
    "id": "drones",
    "category": "responsive",
    "name": "כנס הרחפנים",
    "subtitle": "אתר לכנס הרחפנים לחובבים",
    "logo": "/images/logos/drones.webp",
    "logoBackground": "#141A26",
    "about": "אתר לכנס של חובבי רחפנים, עם כל המידע על הכנס ותהליך לרכישת כרטיסים.",
    "goal": "לעורר סקרנות והתלהבות מהעולם של הרחפנים, ולהוביל בצורה חלקה לרכישת כרטיס.",
    "features": [
      "דף בית עם כל פרטי הכנס",
      "רכישה בשלושה שלבים: סוג כרטיס, פרטים ותשלום",
      "מסך נחיתה מוצלחת",
      "גרסה מלאה לטלפון עם תפריט"
    ],
    "board": "/images/projects/drones.webp",
    "show": {
      "kind": "responsive",
      "desktop": [
        {
          "src": "/images/screens/drones/d-01-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 5316
        },
        {
          "src": "/images/screens/drones/d-02-checkout-ticket-type.webp",
          "name": "רכישה: סוג כרטיס",
          "w": 1440,
          "h": 1236
        },
        {
          "src": "/images/screens/drones/d-03-checkout-details.webp",
          "name": "רכישה: פרטים",
          "w": 1440,
          "h": 1212
        },
        {
          "src": "/images/screens/drones/d-04-checkout-payment.webp",
          "name": "רכישה: תשלום",
          "w": 1440,
          "h": 1137
        },
        {
          "src": "/images/screens/drones/d-05-success.webp",
          "name": "נחיתה מוצלחת",
          "w": 1440,
          "h": 900
        }
      ],
      "phone": [
        {
          "src": "/images/screens/drones/m-01-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 11473
        },
        {
          "src": "/images/screens/drones/m-02-menu.webp",
          "name": "תפריט",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/drones/m-03-checkout-ticket-type.webp",
          "name": "רכישה: סוג כרטיס",
          "w": 780,
          "h": 1649
        },
        {
          "src": "/images/screens/drones/m-04-checkout-details.webp",
          "name": "רכישה: פרטים",
          "w": 780,
          "h": 1973
        },
        {
          "src": "/images/screens/drones/m-05-checkout-payment.webp",
          "name": "רכישה: תשלום",
          "w": 780,
          "h": 1740
        },
        {
          "src": "/images/screens/drones/m-06-success.webp",
          "name": "נחיתה מוצלחת",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": [
        {
          "x": 10.4,
          "y": 0.61
        },
        {
          "x": 50,
          "y": 92.91
        },
        {
          "x": 26.7,
          "y": 92
        },
        {
          "x": 26.7,
          "y": 93.31
        },
        {
          "x": 26.7,
          "y": 92.42
        }
      ]
    }
  },
  {
    "id": "maslul",
    "category": "responsive",
    "name": "מסלול",
    "subtitle": "אתר למועדון ריצה בטבע",
    "logo": "/images/logos/maslul.webp",
    "logoBackground": "#F0F7EF",
    "about": "מסלול הוא מועדון ריצה בטבע, והאתר מציג את המועדון ואת האימונים ומוביל להרשמה.",
    "goal": "שההרשמה תרגיש כמו תהליך אמיתי ומסודר, שלב אחרי שלב, ולא כמו אוסף של כפתורים.",
    "features": [
      "דף בית",
      "הרשמה בשלושה שלבים: אימון, ימים ורמה, פרטים",
      "מסך סיום: הגעתם לקו הסיום",
      "שליחת הודעה",
      "דף בית והרשמה בטלפון"
    ],
    "board": "/images/projects/maslul.webp",
    "show": {
      "kind": "responsive",
      "desktop": [
        {
          "src": "/images/screens/maslul/d-01-home.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 5032
        },
        {
          "src": "/images/screens/maslul/d-02-signup-workout.webp",
          "name": "הרשמה: בחירת אימון",
          "w": 1440,
          "h": 1783
        },
        {
          "src": "/images/screens/maslul/d-03-signup-days-level.webp",
          "name": "הרשמה: ימים ורמה",
          "w": 1440,
          "h": 1656
        },
        {
          "src": "/images/screens/maslul/d-04-signup-details.webp",
          "name": "הרשמה: פרטים",
          "w": 1440,
          "h": 1535
        },
        {
          "src": "/images/screens/maslul/d-05-finish-line.webp",
          "name": "הגעתם לקו הסיום",
          "w": 1440,
          "h": 900
        },
        {
          "src": "/images/screens/maslul/d-06-message-sent.webp",
          "name": "ההודעה נשלחה",
          "w": 1440,
          "h": 900
        }
      ],
      "phone": [
        {
          "src": "/images/screens/maslul/m-01-home.webp",
          "name": "דף הבית",
          "w": 780,
          "h": 10289
        },
        {
          "src": "/images/screens/maslul/m-02-menu.webp",
          "name": "תפריט",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/maslul/m-03-signup-workout.webp",
          "name": "הרשמה: בחירת אימון",
          "w": 780,
          "h": 3339
        },
        {
          "src": "/images/screens/maslul/m-04-signup-days-level.webp",
          "name": "הרשמה: ימים ורמה",
          "w": 780,
          "h": 3312
        },
        {
          "src": "/images/screens/maslul/m-05-signup-details.webp",
          "name": "הרשמה: פרטים",
          "w": 780,
          "h": 2866
        }
      ],
      "taps": [
        {
          "x": 10.4,
          "y": 0.68
        },
        {
          "x": 50,
          "y": 80.55
        },
        {
          "x": 50,
          "y": 60.95
        },
        {
          "x": 29.4,
          "y": 60.63
        }
      ]
    }
  },
  {
    "id": "launch",
    "category": "landing",
    "name": "מבשלת בירה",
    "title": "דף נחיתה למבשלת בירה",
    "subtitle": "השקת בירה חדשה",
    "logo": "/images/logos/launch.webp",
    "logoBackground": "#000000",
    "about": "דף נחיתה לאירוע ההשקה של בירה חדשה, עם כל מה שצריך לדעת על האירוע: תאריך, יום, שעה, כתובת ולו״ז קצר, וגם כפתור להרשמה.",
    "goal": "להזמין אנשים לאירוע בצורה מסקרנת, ולהביא אותם להירשם בלחיצה אחת.",
    "features": [
      "תמונה ראשית עם כותרת ופרטי האירוע",
      "לו״ז האירוע",
      "כפתור הרשמה ומסך נרשמתם לאירוע",
      "גרסה לטלפון"
    ],
    "board": "/images/projects/launch.webp",
    "show": {
      "kind": "landing",
      "desktop": [
        {
          "src": "/images/screens/launch/d-01-home.webp",
          "name": "דף הנחיתה",
          "w": 1440,
          "h": 2445
        },
        {
          "src": "/images/screens/launch/d-02-registered.webp",
          "name": "נרשמתם לאירוע",
          "w": 1440,
          "h": 900
        }
      ],
      "phone": [
        {
          "src": "/images/screens/launch/m-01-home.webp",
          "name": "דף הנחיתה",
          "w": 780,
          "h": 4686
        },
        {
          "src": "/images/screens/launch/m-02-registered.webp",
          "name": "נרשמתם לאירוע",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": []
    }
  },
  {
    "id": "playgym",
    "category": "landing",
    "name": "PlayGym",
    "subtitle": "דף נחיתה לחדר כושר במציאות מדומה",
    "logo": "/images/logos/playgym.webp",
    "logoBackground": "#0B0B14",
    "about": "חדר כושר במציאות מדומה בבאר שבע, ודף הנחיתה מציג את החוויה ומאפשר להשאיר פרטים.",
    "goal": "שכל הפרטים וההרשמה יופיעו כבר במסך הראשון, בלי גלילה, כדי שאף אחד לא יפספס.",
    "features": [
      "מסך אחד עם כל הפרטים וטופס",
      "מסך הפרטים נשלחו",
      "גרסה לטלפון"
    ],
    "board": "/images/projects/playgym.webp",
    "show": {
      "kind": "landing",
      "desktop": [
        {
          "src": "/images/screens/playgym/d-01-home.webp",
          "name": "דף הנחיתה",
          "w": 1440,
          "h": 900
        },
        {
          "src": "/images/screens/playgym/d-02-sent.webp",
          "name": "הפרטים נשלחו",
          "w": 1440,
          "h": 900
        }
      ],
      "phone": [
        {
          "src": "/images/screens/playgym/m-01-home.webp",
          "name": "דף הנחיתה",
          "w": 780,
          "h": 1696
        },
        {
          "src": "/images/screens/playgym/m-02-sent.webp",
          "name": "הפרטים נשלחו",
          "w": 780,
          "h": 1696
        }
      ],
      "taps": []
    }
  },
  {
    "id": "hapina",
    "category": "systems",
    "name": "הפינה השקטה",
    "subtitle": "מערכת ניהול למתחם עבודה",
    "logo": "/images/logos/hapina.webp",
    "logoBackground": "#F3F1FC",
    "about": "הפינה השקטה היא מתחם עבודה שקט, והמערכת משמשת את הצוות לניהול היומיומי: הזמנות, חדרים, קריאות שירות והתראות.",
    "goal": "מערכת שעובדים בה כל היום צריכה להיות רגועה וברורה: המידע החשוב בדף הבית, והזמנה חדשה בשלושה צעדים.",
    "features": [
      "התחברות ודף בית עם תמונת מצב",
      "הזמנה חדשה: לקוח, חדר, תאריך ושעה",
      "הזמנות, חדרים ופרטי חדר",
      "קריאות שירות והתראות",
      "נתונים וסטטיסטיקות, צוות והגדרות"
    ],
    "board": "/images/projects/hapina.webp",
    "show": {
      "kind": "system",
      "desktop": [
        {
          "src": "/images/screens/hapina/d-01-login.webp",
          "name": "התחברות",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-02-dashboard.webp",
          "name": "דף הבית",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-03-booking-customer.webp",
          "name": "הזמנה חדשה: פרטי הלקוח",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-04-booking-room.webp",
          "name": "הזמנה חדשה: בחירת חדר",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-05-booking-time.webp",
          "name": "הזמנה חדשה: תאריך ושעה",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-06-booking-done.webp",
          "name": "ההזמנה נקבעה",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-07-new-ticket.webp",
          "name": "קריאה חדשה",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-08-notifications.webp",
          "name": "התראות",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-09-bookings.webp",
          "name": "הזמנות",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-10-rooms.webp",
          "name": "חדרים",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-11-room-details.webp",
          "name": "פרטי חדר",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-12-stats.webp",
          "name": "נתונים וסטטיסטיקות",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-13-team.webp",
          "name": "צוות",
          "w": 1440,
          "h": 810
        },
        {
          "src": "/images/screens/hapina/d-14-settings.webp",
          "name": "הגדרות",
          "w": 1440,
          "h": 810
        }
      ],
      "phone": [],
      "taps": [
        {
          "x": 75,
          "y": 60.75
        },
        {
          "x": 13.18,
          "y": 5.33
        },
        {
          "x": 28.75,
          "y": 74.2
        },
        {
          "x": 28.75,
          "y": 74.2
        },
        {
          "x": 28.75,
          "y": 74.2
        },
        {
          "x": 50,
          "y": 65.03
        },
        {
          "x": 41,
          "y": 70.4
        },
        {
          "x": 91.67,
          "y": 27.83
        },
        {
          "x": 91.67,
          "y": 33
        },
        {
          "x": 11.2,
          "y": 42.04
        },
        {
          "x": 91.67,
          "y": 38.17
        },
        {
          "x": 91.67,
          "y": 43.33
        },
        {
          "x": 91.67,
          "y": 48.5
        }
      ]
    }
  },
  {
    "id": "pharmery",
    "category": "systems",
    "name": "Pharmery",
    "subtitle": "מערכת הזמנת תרופות במסופון",
    "logo": "/images/logos/pharmery.webp",
    "logoBackground": "#FFFFFF",
    "about": "מערכת להזמנת תרופות במסופון עמידה בתוך בית המרקחת, שבה הלקוח מזדהה, בוחר מרשם או מוצר מהמדף ומשלם, בלי לחכות בתור.",
    "goal": "מסך גדול שעומדים מולו צריך להיות ברור גם ממרחק: כפתורים גדולים, מעט טקסט בכל מסך ותהליך שאי אפשר ללכת בו לאיבוד.",
    "features": [
      "הזדהות עם תעודת זהות וקריאה לרוקח",
      "מרשמים קיימים והזמנות קודמות",
      "מוצר שאזל: סניפים זמינים ותחליפים",
      "קטגוריות ומוצרים מהמדף",
      "סל קניות ותשלום"
    ],
    "board": "/images/projects/pharmery.webp",
    "show": {
      "kind": "kiosk",
      "desktop": [],
      "phone": [
        {
          "src": "/images/screens/pharmery/k-01-welcome.webp",
          "name": "מסך פתיחה",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-02-order-type.webp",
          "name": "בחירת סוג הזמנה",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-03-call-pharmacist.webp",
          "name": "קריאה לרוקח",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-04-id-number.webp",
          "name": "הזנת תעודת זהות",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-05-prescriptions.webp",
          "name": "מרשמים",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-06-existing-prescriptions.webp",
          "name": "מרשמים קיימים",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-07-previous-orders.webp",
          "name": "הזמנות קודמות",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-08-glucomin.webp",
          "name": "מרשם גלוקומין",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-09-out-of-stock.webp",
          "name": "התרופה אינה במלאי",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-10-branches.webp",
          "name": "סניפים זמינים",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-11-substitutes.webp",
          "name": "תחליפים",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-12-cart.webp",
          "name": "סל קניות",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-13-payment-method.webp",
          "name": "אמצעי תשלום",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-14-credit-payment.webp",
          "name": "תשלום באשראי",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-15-thank-you.webp",
          "name": "תודה על ההזמנה",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-16-categories.webp",
          "name": "קטגוריות",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-17-painkillers.webp",
          "name": "משככי כאבים",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-18-nurofen.webp",
          "name": "נורופן",
          "w": 1080,
          "h": 1920
        },
        {
          "src": "/images/screens/pharmery/k-19-shelf-thank-you.webp",
          "name": "איסוף מהמדף",
          "w": 1080,
          "h": 1920
        }
      ],
      "taps": [
        {
          "x": 50,
          "y": 93
        },
        {
          "x": 78,
          "y": 96
        },
        {
          "x": 50,
          "y": 63
        },
        {
          "x": 50,
          "y": 52
        },
        {
          "x": 50,
          "y": 22
        },
        {
          "x": 89,
          "y": 6
        },
        {
          "x": 50,
          "y": 20
        },
        {
          "x": 73,
          "y": 87
        },
        {
          "x": 50,
          "y": 58
        },
        {
          "x": 89,
          "y": 6
        },
        {
          "x": 50,
          "y": 87
        },
        {
          "x": 50,
          "y": 87
        },
        {
          "x": 50,
          "y": 87
        },
        {
          "x": 50,
          "y": 25
        },
        {
          "x": 50,
          "y": 89
        },
        {
          "x": 72,
          "y": 20
        },
        {
          "x": 72,
          "y": 24
        },
        {
          "x": 73,
          "y": 87
        }
      ]
    }
  }
];

// מציאת פרויקט לפי המזהה שלו בכתובת
export function getProject(id) {
  return projects.find((project) => project.id === id);
}
