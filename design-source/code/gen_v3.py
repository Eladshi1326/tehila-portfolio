import re, base64, io, sys
from PIL import Image
A='/home/claude/pf/assets/'; L='/home/claude/pf/logos/final/'; C='/home/claude/pf/new/clean/'
_c={}
def enc(im, fmt='JPEG', q=80):
    b=io.BytesIO()
    if fmt=='PNG': im.save(b,'PNG',optimize=True); mt='image/png'
    else: im.convert('RGB').save(b,'JPEG',quality=q,optimize=True); mt='image/jpeg'
    return 'data:%s;base64,%s'%(mt,base64.b64encode(b.getvalue()).decode())
def IMG(path, maxw=1600, q=80, ratio=None):
    k=(path,maxw,q,ratio)
    if k in _c: return _c[k]
    im=Image.open(path).convert('RGB')
    if ratio:
        w,h=im.size
        if w/h<ratio: im=im.crop((0,0,w,int(w/ratio)))
        elif w/h>ratio: nw=int(h*ratio); im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    if im.size[0]>maxw: im=im.resize((maxw,int(im.size[1]*maxw/im.size[0])),Image.LANCZOS)
    _c[k]=enc(im,'JPEG',q); return _c[k]
def LOGO(n):
    k=('logo',n)
    if k not in _c: _c[k]=enc(Image.open(L+n+'.png').convert('RGBA'),'PNG')
    return _c[k]

def proj(**k): return k
P=[
 proj(id='store',cat='sites',name='stoRe',sub='פרויקט הגמר שלי: חנות ספרים דיגיטלית',logo='store',bg='#13233F',
  about='חנות ספרים דיגיטלית בשם stoRe, שבה כל קורא בוחר אם לקנות ספר או לשכור אותו לזמן מוגבל. זה פרויקט הגמר שלי בלימודי תקשורת חזותית, ובניתי בו מותג שלם מאפס: שם, לוגו, שפה ויזואלית, אתר ואפליקציה.',
  goal='לתת לקוראים דרך נוחה ונגישה לקרוא יותר, בלי לקנות כל ספר במחיר מלא, ולבנות חוויה אחת עקבית בין האתר לבין האפליקציה.',
  feats=['אתר עם דף בית, עמוד קטגוריה ועמוד ספר','אפליקציה עם מדף אישי וקורא ספרים מובנה','מנויים, עגלה ופרופיל אישי','שם, לוגו ושפה ויזואלית שבניתי למותג','ספר פרויקט שמסכם את המחקר והתהליך'],
  site=[('דף הבית','/home/claude/pf/store/01_home.png'),('דף קטגוריה','/home/claude/pf/store/02_category.png'),('דף מוצר','/home/claude/pf/store/03_product.png'),('השכרת ספרים','/home/claude/pf/store/07_rent.png'),('עגלת קניות','/home/claude/pf/store/05_cart.png'),('אישור רכישה','/home/claude/pf/store/06_confirm.png')],
  phones=[A+'app_splash.webp',A+'app_login.webp',A+'app_home.webp',A+'app_category.webp',A+'app_shelf.webp',A+'app_reader.webp',A+'app_subs.webp',A+'app_cart.webp',A+'app_confirm.webp',A+'app_profile.webp',A+'app_summary.webp',A+'app_pull.webp'],
  phonecap=['פתיחה','התחברות','בית','קטגוריה','המדף שלי','קורא הספרים','מנויים','סל קניות','אישור רכישה','פרופיל','סיכום ספר','השאלה']),
 proj(id='happytails',cat='sites',name='Happy Tails',sub='אתר לקליניקה וטרינרית',logo='happytails',bg='#EEF3FF',
  about='קליניקה וטרינרית בשם Happy Tails, וזה אחד האתרים הראשונים שעיצבתי. באתר מוצגים השירותים של הקליניקה, צוות הווטרינרים ודרך פשוטה ליצור קשר.',
  goal='שבעלי חיות ירגישו בטוחים ובידיים טובות: אתר רגוע וחם, שקל למצוא בו שירות, להכיר את הווטרינר ולשלוח הודעה.',
  feats=['דף בית','עמוד שירות: חיסונים','עמוד וטרינר','שליחת הודעה ומסך אישור','דף בית ותפריט בטלפון'],board=C+'happytails.png'),
 proj(id='driptrip',cat='sites',name='DRIP TRIP',sub='אתר לעגלת קפה ניידת',logo='driptrip',bg='#050505',
  about='עגלת קפה ניידת בשם DRIP TRIP. האתר מציג את העגלה ואת החוויה שלה, עם תמונה ראשית גדולה, כותרת וכפתור פעולה ברור.',
  goal='להעביר את האווירה של קפה טוב בדרכים, ולתת למבקר להבין במבט אחד מה זה ולמה כדאי לעצור לכוס קפה.',
  feats=['דף בית עם תמונה ראשית גדולה','כותרת וכפתור פעולה על גבי התמונה','דף בית בטלפון','תפריט בטלפון'],board=C+'driptrip.png'),
 proj(id='unatural',cat='sites',name='UNATURAL',sub='חנות אונליין לבירות על טבעיות',logo='unatural',bg='#000000',
  about='מבשלת בירות עם טעמים על טבעיים בשם UNATURAL, והאתר הוא החנות שלה. אפשר לעבור על כל הבירות והמארזים, להוסיף לעגלה ולהשלים הזמנה.',
  goal='ליצור עולם מסתורי ועל טבעי סביב הבירות, ועדיין לשמור על חנות ברורה ונוחה לקנייה.',
  feats=['אימות גיל לפני הכניסה לאתר','דף בית, הבירות שלנו ומארזים','דף מוצר','עגלה וקופה','מסך ההזמנה התקבלה'],board=C+'unatural.png'),
 proj(id='fit',cat='apps',name='בכושר',sub='אפליקציה לתיעוד תזונה ואימונים',logo='fit',bg='#0B0F17',
  about='בכושר היא אפליקציה אישית למי שמתאמנת באימונים אישיים ורוצה לעקוב אחרי מה שהיא אוכלת. המסך הראשי מראה בכל רגע כמה קלוריות נשארו להיום.',
  goal='שרישום ארוחה ייקח פחות מדקה ויעבוד בלחיצות בלבד, בלי הקלדה ובלי חישובים, כדי שיהיה קל להתמיד.',
  feats=['מסך היום שלי עם יתרת הקלוריות','הוספת אוכל בלחיצה מתוך רשימה עם תמונות','התפריט שלי והוספה לתפריט','תיעוד אימונים ומעקב משקל','התחברות, הרשמה ופרטים אישיים'],board=C+'fit.png'),
 proj(id='hashailon',cat='apps',name='השאילון',sub='אפליקציה להשאלת ציוד לזמן מוגבל',logo='hashailon',bg='#FFFFFF',
  about='השאילון היא אפליקציה שבה שואלים ציוד לזמן מוגבל במקום לקנות אותו. מחפשים פריט או נכנסים לקטגוריה, בוחרים תאריכים ומזמינים.',
  goal='להפוך השאלה של ציוד לפשוטה כמו קנייה באתר: לראות מיד אם הפריט פנוי, לבחור תאריכים ולקבל אישור ברור.',
  feats=['חיפוש, תוצאות חיפוש ועמוד קטגוריה','עמוד פריט עם בחירת תאריכים','אישור הזמנה','מועדפים ופרופיל עם ההשאלות שלי','התחברות, הרשמה ותפריט צד'],board=C+'hashailon.png'),
 proj(id='lomdim',cat='apps',name='לומדים',sub='אפליקציה למציאת קבוצות למידה לבגרויות',logo='lomdim',bg='#2FB5C4',
  about='לומדים מחברת בין תלמידים שמתכוננים לבגרויות. אפשר למצוא קבוצת למידה לפי מקצוע, לראות מתי ואיפה היא נפגשת ולהצטרף, או לפתוח קבוצה חדשה.',
  goal='ללמוד ביחד במקום לבד: למצוא תוך כמה שניות קבוצה שמתאימה במקצוע, בזמן ובמקום, ולפתוח קבוצה חדשה בשלושה צעדים פשוטים.',
  feats=['מסך בית וחיפוש קבוצות לפי מקצוע','עמוד קבוצה ומסך הצטרפות','יצירת קבוצה בשלושה שלבים','הקבוצות שלי והתראות','פרופיל אישי'],board=C+'lomdim.png'),
 proj(id='walkie',cat='apps',name='WALKIE TALKIE',sub='סיורי אודיו מודרכים בירושלים',logo='walkie',bg='#FFFFFF',
  about='אפליקציה לסיורי אודיו בירושלים. בוחרים סיור, יוצאים לדרך ושומעים את הסיפור של כל מקום בדיוק כשמגיעים אליו.',
  goal='לתת חוויה של סיור מודרך גם בלי מדריך: ניווט ברור בין הנקודות, סיפור בכל תחנה ותחושה של הרפתקה בעיר.',
  feats=['סינון סיורים ועמוד פרטי סיור','מהלך הסיור ועמוד לכל נקודה','ניווט במציאות רבודה','מסך סיום סיור, מועדפים והתראות','פרופיל ותפריט צד'],board=C+'walkie.png'),
 proj(id='gethandy',cat='apps',name='GET HANDY',sub='אפליקציה למציאת בעלי מקצוע לבית',logo='gethandy',bg='#EEF2F6',
  about='אפליקציה שעוזרת למצוא בעל מקצוע לתיקונים בבית. מסננים לפי מה שצריך, משווים בין פרופילים, קובעים ביקור וממשיכים את השיחה בצ׳אט.',
  goal='לבנות אמון כבר מהמסך הראשון: לראות מראש מי מגיע ומתי הוא פנוי, ולקבוע ביקור בכמה לחיצות.',
  feats=['חיפוש, סינון ותוצאות','פרופיל בעל מקצוע','הזמנת ביקור ומסך הביקור נקבע','הודעות ושיחה עם בעל המקצוע','הפרופיל שלי ותפריט צד'],board=C+'gethandy.png'),
 proj(id='easyplan',cat='apps',name='EASY PLAN',sub='תכנון נסיעה בתחבורה ציבורית',logo='easyplan',bg='#2E6BE6',
  about='אפליקציה שעוזרת לתכנן נסיעה בתחבורה ציבורית. בוחרים לאן נוסעים ומתי, ומקבלים מסלול מפורט עם כל השלבים, הקווים והתחנות.',
  goal='להוריד את הלחץ מהנסיעה: לדעת בכל רגע מה הצעד הבא, כמה זמן נשאר ואיפה יורדים.',
  feats=['בית עם יעדים שמורים ויעדים אחרונים','תוצאות חיפוש ובחירת יום ושעה','פירוט מסלול וניווט שלב אחר שלב','תחנות, קווים ומועדפים','כרטיסים ותפריט צד'],board=C+'easyplan.png'),
 proj(id='sportmate',cat='apps',name='SportMate',sub='אפליקציה למציאת מגרשי ספורט',logo='courts',bg='#FFFFFF',
  about='אפליקציה שעוזרת למצוא מגרש ספורט קרוב ולקבוע משחק. רואים את המגרשים באזור, את סוג המגרש ואת המרחק מהמיקום הנוכחי.',
  goal='שיהיה קל לצאת לשחק: לסנן לפי סוג מגרש, לראות מה הכי קרוב ולקבוע משחק בלי טלפונים מיותרים.',
  feats=['ספלאש, הרשמה והתחברות','מסך בית עם סינון לפי סוג מגרש','חיפוש מגרשים','עמוד מגרש וקביעת משחק','פרופיל'],board=C+'courts.png'),
 proj(id='ometz',cat='resp',name='אומץ לב',sub='אתר לאילוף כלבים וכלבנות טיפולית',logo='ometz',bg='#FFF7EC',live='https://ometzlev.co.il',
  about='אומץ לב הוא מותג לאילוף כלבים בשיטה חיובית ולכלבנות טיפולית לילדים. האתר חי ועובד היום, ומציג את השירותים, את הסיפור של המותג ואת המחירון.',
  goal='אתר חם ואמין שמשדר מקצועיות ואהבה לכלבים, ושקל למצוא בו את השירות המתאים וליצור קשר, גם מהטלפון.',
  feats=['דף בית עם תמונה גדולה','עמודי שירות: כלבנות טיפולית ואילוף','עמוד אודות ומחירון','עמוד מוצרים','התאמה מלאה לטלפון'],
  wide=[A+'ol_after_d.webp',A+'ol_therapy_d.webp'],phones=[A+'ol_after_m.webp',A+'ol_therapy_m.webp',A+'ol_about_m.webp',A+'ol_pricing_m.webp']),
 proj(id='barby',cat='resp',name='בארבי',sub='אתר למועדון ההופעות בארבי',logo='barby',bg='#1A1212',note='האתר הוא חלק מפרויקט שעשיתי בלימודים.',
  about='בארבי הוא מועדון הופעות חיות. האתר מציג את לוח ההופעות, עמוד לכל אמן ותהליך מלא של רכישת כרטיסים.',
  goal='להעביר את האנרגיה של הופעה חיה, ועדיין לשמור על רכישת כרטיסים פשוטה וברורה שמסתיימת עם הכרטיסים ביד.',
  feats=['דף בית עם לוח הופעות','עמוד הופעה לכל אמן','רכישה בשלושה שלבים: כרטיסים, פרטים ותשלום','אישור עם אפשרות להוריד את הכרטיסים','גרסה מלאה לטלפון'],board=C+'barby.png'),
 proj(id='drones',cat='resp',name='כנס הרחפנים',sub='אתר לכנס הרחפנים לחובבים',logo='drones',bg='#141A26',
  about='אתר לכנס של חובבי רחפנים, עם כל המידע על הכנס ותהליך לרכישת כרטיסים.',
  goal='לעורר סקרנות והתלהבות מהעולם של הרחפנים, ולהוביל בצורה חלקה לרכישת כרטיס.',
  feats=['דף בית עם כל פרטי הכנס','רכישה בשלושה שלבים: סוג כרטיס, פרטים ותשלום','מסך נחיתה מוצלחת','גרסה מלאה לטלפון עם תפריט'],board=C+'drones.png'),
 proj(id='maslul',cat='resp',name='מסלול',sub='אתר למועדון ריצה בטבע',logo='maslul',bg='#F0F7EF',
  about='מסלול הוא מועדון ריצה בטבע. האתר מציג את המועדון ואת האימונים, ומוביל להרשמה.',
  goal='שההרשמה תרגיש כמו תהליך אמיתי ומסודר, שלב אחרי שלב, ולא כמו אוסף של כפתורים.',
  feats=['דף בית','הרשמה בשלושה שלבים: אימון, ימים ורמה, פרטים','מסך סיום: הגעתם לקו הסיום','שליחת הודעה','דף בית והרשמה בטלפון'],board=C+'maslul.png'),
 proj(id='launch',cat='landing',name='מבשלת בירה',title='דף נחיתה למבשלת בירה',sub='השקת בירה חדשה',logo='launch',bg='#000000',
  about='דף נחיתה לאירוע ההשקה של בירה חדשה. בדף יש את כל מה שצריך לדעת על האירוע: תאריך, יום, שעה, כתובת ולו״ז קצר, וכפתור להרשמה.',
  goal='להזמין אנשים לאירוע בצורה מסקרנת, ולהביא אותם להירשם בלחיצה אחת.',
  feats=['תמונה ראשית עם כותרת ופרטי האירוע','לו״ז האירוע','כפתור הרשמה ומסך נרשמתם לאירוע','גרסה לטלפון'],board=C+'launch.png'),
 proj(id='playgym',cat='landing',name='PlayGym',sub='דף נחיתה לחדר כושר במציאות מדומה',logo='playgym',bg='#0B0B14',
  about='חדר כושר במציאות מדומה בבאר שבע. דף הנחיתה מציג את החוויה ומאפשר להשאיר פרטים.',
  goal='שכל הפרטים וההרשמה יופיעו כבר במסך הראשון, בלי גלילה, כדי שאף אחד לא יפספס.',
  feats=['מסך אחד עם כל הפרטים וטופס','מסך הפרטים נשלחו','גרסה לטלפון'],board=C+'playgym.png'),
 proj(id='hapina',cat='systems',name='הפינה השקטה',sub='מערכת ניהול למתחם עבודה',logo='hapina',bg='#F3F1FC',
  about='הפינה השקטה היא מתחם עבודה שקט, והמערכת משמשת את הצוות לניהול היומיומי: הזמנות, חדרים, קריאות שירות והתראות.',
  goal='מערכת שעובדים בה כל היום צריכה להיות רגועה וברורה: המידע החשוב בדף הבית, והזמנה חדשה בשלושה צעדים.',
  feats=['התחברות ודף בית עם תמונת מצב','הזמנה חדשה: לקוח, חדר, תאריך ושעה','הזמנות, חדרים ופרטי חדר','קריאות שירות והתראות','נתונים וסטטיסטיקות, צוות והגדרות'],board=C+'hapina.png'),
 proj(id='pharmery',cat='systems',name='Pharmery',sub='מערכת הזמנת תרופות במסופון',logo='pharmery',bg='#FFFFFF',
  about='מערכת להזמנת תרופות במסופון עמידה בתוך בית המרקחת. הלקוח מזדהה, בוחר מרשם או מוצר מהמדף ומשלם, בלי לחכות בתור.',
  goal='מסך גדול שעומדים מולו צריך להיות ברור גם ממרחק: כפתורים גדולים, מעט טקסט בכל מסך ותהליך שאי אפשר ללכת בו לאיבוד.',
  feats=['הזדהות עם תעודת זהות וקריאה לרוקח','מרשמים קיימים והזמנות קודמות','מוצר שאזל: סניפים זמינים ותחליפים','קטגוריות ומוצרים מהמדף','סל קניות ותשלום'],board=C+'pharmery.png'),
]
PID={p['id']:p for p in P}
CATS=[('sites','monitor','אתרים','עיצוב אתרים מותאמים לחוויית משתמש מיטבית'),
      ('apps','phone','אפליקציות','עיצוב חוויית משתמש לאפליקציות דיגיטליות'),
      ('resp','devices','אתרים רספונסיביים','אתרים שמספקים חוויה מושלמת בכל מכשיר'),
      ('landing','layout','דפי נחיתה','עמוד אחד ממוקד שמוביל לפעולה'),
      ('systems','grid','מערכות','ממשקי ניהול ועמדות שירות ברורים ונוחים')]
NAV=['בית','אתרים','אפליקציות','אתרים רספונסיביים','דפי נחיתה','מערכות','קצת עליי','צור קשר']
PU='#6A4BE0'; TINT='#EFEAFF'
ICON={'phone':'<rect x="7" y="2.5" width="10" height="19" rx="2"/><line x1="11" y1="18.5" x2="13" y2="18.5"/>',
'monitor':'<rect x="2.5" y="4" width="19" height="12" rx="1.5"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/>',
'devices':'<rect x="2.5" y="4" width="14" height="10" rx="1.5"/><line x1="6" y1="18" x2="11" y2="18"/><rect x="15.5" y="9" width="6" height="11" rx="1.2"/>',
'layout':'<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><rect x="7" y="13" width="6" height="4" rx="1"/>',
'grid':'<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/>',
'arrow':'<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
'tel':'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
'user':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
'check':'<path d="M5 12.5l4.5 4.5L19 7"/>'}
def ico(k,s=28,c=PU,sw=1.8): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">{ICON[k]}</svg>'
SQ='<svg class="sq" viewBox="0 0 300 26" fill="none" aria-hidden="true"><path d="M6 16 C 80 6, 190 6, 294 12" stroke="#9D86FF" stroke-width="10" stroke-linecap="round"/></svg>'

def nav(active=0):
    links=''.join(f'<span class="nl{" on" if i==active else ""}">{t}</span>' for i,t in enumerate(NAV))
    return f'<nav class="nav"><div class="w nw"><div class="side r"><span class="logo">תהילה דנדקר</span></div><div class="links">{links}</div><div class="side l"></div></div></nav>'

def tile(p):
    return (f'<div class="tile"><div class="tl" style="background:{p["bg"]}"><img src="{LOGO(p["logo"])}"></div>'
            f'<div class="tt"><div class="tx"><b>{p["name"]}</b><small>{p["sub"]}</small></div><span class="ar">{ico("arrow",18,PU,2)}</span></div></div>')

FOOT='<footer><div class="w fw"><span>© 2026 תהילה דנדקר</span><span class="fc"><span>0544607394</span><span>Tehilamas17@gmail.com</span></span></div></footer>'

def home():
    n_sites=sum(1 for p in P if p['cat'] in('sites','resp')); n_apps=sum(1 for p in P if p['cat']=='apps')
    h=nav(0)
    h+=f'''<header class="hero"><img class="hi" src="{IMG(A+'hero_plum.webp',1920,80)}"><div class="fade"></div>
<div class="w hw"><div class="hc"><h1>הדמיון שלי,<br>החוויה שלכם.</h1>{SQ}
<p class="lead">אני תהילה, מעצבת UI/UX. אתרים, אפליקציות, דפי נחיתה ומערכות, מרעיון ועד למוצר דיגיטלי מדויק, אסתטי ואפקטיבי.</p>
<span class="cta"><span>לצפייה בפרויקטים</span>{ico("arrow",22,"#FFFFFF",2.2)}</span>
</div></div></header>'''
    for cid,ic,title,sub in CATS:
        ps=[p for p in P if p['cat']==cid]
        h+=(f'<section class="cat"><div class="w"><div class="head"><div class="ht"><span class="ib">{ico(ic,30)}</span>'
            f'<div><h2>{title}</h2><p>{sub}</p></div></div><span class="cnt">{len(ps)} {"פרויקט" if len(ps)==1 else "פרויקטים"}</span></div>'
            f'<div class="grid">{"".join(tile(p) for p in ps)}</div></div></section>')
    h+=f'''<section class="cat about"><div class="w"><h2 class="st">קצת עליי</h2><div class="ab">
<div class="abt"><p>אני תהילה דנדקר, סטודנטית לתקשורת חזותית ומעצבת UI/UX. אני מעצבת אתרים, אפליקציות, דפי נחיתה ומערכות, ומלווה כל פרויקט מהרעיון הראשון, דרך השלד והאפיון ועד המסך האחרון והמוקאפים.</p>
<p>חשוב לי שהעיצוב ירגיש רך, נקי ומדויק: שכל אלמנט יושב על הגריד, שהטקסט נקרא בקלות ושהמשתמש תמיד יודע מה הצעד הבא.</p>
<p>בפרויקט הגמר שלי, stoRe, בניתי מותג שלם מאפס: שם, לוגו, שפה ויזואלית, אתר ואפליקציה.</p>
<h3>הכלים שלי</h3><div class="sk"><span>Figma</span><span>Photoshop</span><span>Illustrator</span><span>InDesign</span></div></div>
<div class="abp"><img src="{IMG('/mnt/user-data/uploads/6fe1667d-image.jpg',900,82,0.82)}"></div></div></div></section>
<section class="cat contact"><div class="w"><h2 class="st">צור קשר</h2><div class="ct"><p>רוצים לעבוד יחד או לשמוע עוד על אחד הפרויקטים? אשמח לשמוע מכם.</p>
<div class="cts"><div class="ci tel"><span class="cib">{ico("tel",28)}</span><div><small>טלפון</small><b>0544607394</b></div></div>
<div class="ci mail"><span class="cib">{ico("mail",28)}</span><div><small>מייל</small><b>Tehilamas17@gmail.com</b></div></div></div></div></div></section>'''
    h+=FOOT
    return h

def project(p):
    h=nav(-1)
    title=p.get('title',p['name'])
    live=f'<span class="cta live"><span>לאתר החי</span>{ico("arrow",22,"#FFFFFF",2.2)}</span>' if p.get('live') else ''
    note=f'<p class="note">{p["note"]}</p>' if p.get('note') else ''
    h+=(f'<section class="pin"><div class="w pi"><div class="pt"><h1 class="pn">{title}</h1><p class="ps">{p["sub"]}</p>'
        f'<p class="pd">{p["about"]}</p>{note}{live}</div>'
        f'<div class="plg" style="background:{p["bg"]}"><img src="{LOGO(p["logo"])}"></div></div></section>')
    feats=''.join(f'<li><span class="ck">{ico("check",18,PU,2.4)}</span><span>{f}</span></li>' for f in p['feats'])
    h+=(f'<section class="pg"><div class="w"><h2 class="st">על הפרויקט</h2><div class="two">'
        f'<div class="box"><h3>המטרה</h3><p>{p["goal"]}</p></div>'
        f'<div class="box"><h3>מה יש בפרויקט</h3><ul>{feats}</ul></div></div></div></section>')
    h+='<section class="pg"><div class="w"><h2 class="st">המסכים</h2>'
    if p.get('board'):
        im=Image.open(p['board']); r=im.size[0]/im.size[1]; bw=min(1600,int(2300*r))
        h+=f'<div class="board" style="width:{bw}px"><img src="{IMG(p["board"],1600,78)}"></div>'
    if p.get('wide'):
        h+='<div class="wide">'+''.join(f'<div class="wd"><img src="{IMG(x,1000,80,1.6)}"></div>' for x in p['wide'])+'</div>'
    if p.get('site'):
        h+='<h3 class="sub">האתר</h3>'+''.join(f'<div class="shot"><div class="sh"><img src="{IMG(x,1200,78)}"></div><b>{c}</b></div>' for c,x in p['site'])
    if p.get('phones'):
        cap=p.get('phonecap')
        if p.get('site'): h+='<h3 class="sub">האפליקציה</h3>'
        h+='<div class="phones">'+''.join(f'<div class="phw"><div class="ph"><img src="{IMG(x,520,80,0.4615)}"></div>'+(f'<b>{cap[i]}</b>' if cap else '')+'</div>' for i,x in enumerate(p['phones']))+'</div>'
    h+='</div></section>'
    h+=FOOT
    return h

CSS=open('/home/claude/pf/lp/v3.css').read()
fg=open('/home/claude/pf/lp/fg_d.html').read()
fonts='\n'.join(re.findall(r'@font-face\s*\{[^}]+\}',fg.split('<style>',1)[1]))
def doc(pages):
    body=''.join(f'<div class="pf-page" id="{pid}" dir="rtl" style="width:{w}px;container-type:inline-size">{html}</div>' for pid,w,html in pages)
    return f'<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><style>{fonts}{CSS}</style></head><body>{body}</body></html>'
ORDER=[p['id'] for p in P]
if __name__=='__main__':
    mode=sys.argv[1]
    if mode=='home':
        open('/home/claude/pf/lp/v3_home.html','w').write(doc([('H-d',1920,home()),('H-m',390,home())]))
    else:
        w=int(sys.argv[2])
        open(f'/home/claude/pf/lp/v3_proj_{w}.html','w').write(doc([('P-'+p['id'],w,project(p)) for p in P]))
    print('ok')
