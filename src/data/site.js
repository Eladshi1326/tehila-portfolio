// פרטים כלליים של האתר: שם, פרטי קשר, טקסטים של הפתיח ושל קצת עליי

export const owner = {
  name: 'תהילה דנדקר',
  phone: '0544607394',
  email: 'Tehilamas17@gmail.com',
  // המספר לוואטסאפ: קידומת ישראל 972 בלי האפס שבהתחלה
  whatsapp: '972544607394',
  // ההודעה שמופיעה מוכנה בוואטסאפ כשלוחצים על הכפתור (אפשר לשנות כאן)
  whatsappMessage: 'היי תהילה, הגעתי מתיק העבודות שלך ואשמח לדבר איתך על עיצוב לפרויקט שלי: אתר, אפליקציה, דף נחיתה או מערכת.',
};

// הקישור לוואטסאפ, עם ההודעה המוכנה
export const whatsappLink = `https://wa.me/${owner.whatsapp}?text=${encodeURIComponent(owner.whatsappMessage)}`;

// הקישורים בתפריט העליון. target: לאיזה סקשן בדף הבית הקישור מוביל
export const navLinks = [
  { label: 'בית', target: 'top' },
  { label: 'אתרים', target: 'sites' },
  { label: 'אפליקציות', target: 'apps' },
  { label: 'אתרים רספונסיביים', target: 'responsive' },
  { label: 'דפי נחיתה', target: 'landing' },
  { label: 'מערכות', target: 'systems' },
  { label: 'קצת עליי', target: 'about' },
  { label: 'צור קשר', target: 'contact' },
];

export const hero = {
  titleLines: ['הדמיון שלי,', 'החוויה שלכם.'],
  lead: 'אני תהילה, מעצבת UI/UX של אתרים, אפליקציות, דפי נחיתה ומערכות, מרעיון ועד למוצר דיגיטלי מדויק, אסתטי ואפקטיבי.',
  button: 'לצפייה בפרויקטים',
};

export const about = {
  paragraphs: [
    'אני תהילה דנדקר, סטודנטית לתקשורת חזותית ומעצבת UI/UX שמעצבת אתרים, אפליקציות, דפי נחיתה ומערכות, ומלווה כל פרויקט מהרעיון הראשון, דרך השלד והאפיון ועד המסך האחרון והמוקאפים.',
    'חשוב לי שהעיצוב ירגיש רך, נקי ומדויק: שכל אלמנט יושב על הגריד, שהטקסט נקרא בקלות ושהמשתמש תמיד יודע מה הצעד הבא.',
    'בפרויקט הגמר שלי, stoRe, בניתי מותג שלם מאפס: שם, לוגו, שפה ויזואלית, אתר ואפליקציה.',
  ],
  tools: ['Figma', 'Photoshop', 'Illustrator', 'InDesign'],
  photo: '/images/tehila.webp',
};

export const contact = {
  text: 'אם רוצים לעבוד יחד או לשמוע עוד על אחד הפרויקטים, אשמח לשמוע מכם.',
};
