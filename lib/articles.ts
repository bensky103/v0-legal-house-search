// Central registry of long-form articles. Powers the /articles index, the blog,
// contextual links from defect/service pages, and keeps the sitemap in sync.

export interface ArticleMeta {
  slug: string
  title: string
  description: string
  /** ISO date (YYYY-MM-DD). */
  datePublished: string
  /** Defect slugs (lib/defects.ts) this article is most relevant to. */
  relatedDefects?: string[]
  /** Service slugs (lib/services.ts) this article is most relevant to. */
  relatedServices?: string[]
}

export const articles: ArticleMeta[] = [
  {
    slug: "bedek-bayit-dira-hadasha",
    title: "בדק בית בדירה חדשה — למה זה קריטי ואיך זה עוזר במשא ומתן",
    description:
      "מדריך מקיף לבדק בית בדירה חדשה מקבלן: למה לא לקנות חתול בשק, איך הבדיקה עוזרת במשא ומתן על המחיר, ומה היא חושפת.",
    datePublished: "2026-06-16",
    relatedServices: ["bedek-bayit-lifnei-mesira", "bedek-bayit-lifnei-kniya", "mehir-lamishtaken"],
    relatedDefects: ["itum", "ritzuf"],
  },
  {
    slug: "bedek-bayit-dira-yad-shniya",
    title: "בדק בית לדירה יד שנייה — חיסכון של עשרות אלפי שקלים",
    description:
      "איך בדק בית לדירה יד שנייה חוסך הוצאות עתידיות על ליקויים סמויים, מגלה מה בדיוק קונים, ומשמש כלי מיקוח על המחיר.",
    datePublished: "2026-06-16",
    relatedServices: ["bdikat-dira-yad-shniya", "bedek-bayit-lifnei-kniya"],
    relatedDefects: ["retivut", "sdakim"],
  },
  {
    slug: "matai-lehazmin-bedek-bayit",
    title: "מתי כדאי להזמין בדק בית? המדריך המלא לעיתוי נכון",
    description:
      "לפני מסירה, ביום המסירה או אחריה? מדריך מקצועי לעיתוי הנכון של בדק בית שיחסוך לכם עשרות אלפי שקלים.",
    datePublished: "2026-06-16",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "mehir-lamishtaken"],
  },
  {
    slug: "chok-hamkar-dirot",
    title: "חוק המכר (דירות): תקופות הבדק והאחריות לליקויי בנייה",
    description:
      "כמה זמן אחראי הקבלן לכל ליקוי לפי חוק המכר (דירות), תשל״ג-1973, ואיך בדק בית במועד הופך את הזכויות לתיקון בפועל.",
    datePublished: "2026-06-28",
    relatedServices: ["bedek-bayit-lifnei-mesira", "chavat-daat-beit-mishpat", "pinui-binui"],
    relatedDefects: ["i-hatama-lemifrat", "itum"],
  },
  {
    slug: "taken-789-stiyot-mutarot",
    title: "ת״י 789 — סטיות מותרות בעבודות בנייה: המצב המעודכן",
    description:
      "מה באמת קובע ת״י 789 לגבי סטיות מותרות בבנייה, היכן נמצאות היום הסטיות לכל רכיב, ואיך מבדילים בין ליקוי לסטייה מותרת.",
    datePublished: "2026-06-28",
    relatedDefects: ["ritzuf", "sdakim"],
    relatedServices: ["itur-likuyey-bniya"],
  },
  {
    slug: "tikaney-instalatzia-bedek-bayit",
    title: "תקני אינסטלציה בבדק בית: מים, ביוב וניקוז (ת״י 1205)",
    description:
      "כך עובדים תקני האינסטלציה ת״י 1205, ואיך מאתרים נזילות, סתימות ושיפועי ניקוז לקויים לפני שהם הופכים לנזק יקר.",
    datePublished: "2026-06-28",
    relatedDefects: ["instalatzia", "retivut"],
    relatedServices: ["itur-likuyey-bniya"],
  },
  {
    slug: "tzilum-kavim-bdikat-tzanrat",
    title: "צילום קווים בבדק בית: בדיקת צנרת נסתרת במצלמה",
    description:
      "מה מגלה צילום קווים בצנרת הניקוז והדלוחין, מתי כדאי לבצע אותו, ואיך הממצא המצולם הופך לדרישת תיקון מהקבלן.",
    datePublished: "2026-08-11",
    relatedDefects: ["instalatzia", "nikuz"],
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "tama-38"],
  },
  {
    slug: "giliti-likui-bedira-mi-achrai",
    title: "גיליתם ליקוי בדירה אחרי המסירה? מי אחראי ומה עושים",
    description:
      "מצאתם רטיבות, סדק או ריצוף שקוע בדירה מקבלן אחרי המסירה? מדריך פעולה: מי אחראי לפי חוק המכר, לכמה זמן, ואיך מחייבים את הקבלן לתקן.",
    datePublished: "2026-07-01",
    relatedServices: ["itur-likuyey-bniya", "chavat-daat-beit-mishpat"],
    relatedDefects: ["retivut", "sdakim", "itum"],
  },
  {
    slug: "protokol-mesira",
    title: "פרוטוקול מסירה לדירה חדשה — מה חייב להופיע ואיך לא להיתקע",
    description:
      "מדריך מלא לפרוטוקול מסירת דירה מקבלן: מה חייב להופיע בו, מתי לבצע בדק בית, ואילו טעויות בחתימה עלולות לעלות עשרות אלפי שקלים.",
    datePublished: "2026-06-29",
    relatedServices: ["bedek-bayit-lifnei-mesira", "pinui-binui"],
    relatedDefects: ["i-hatama-lemifrat"],
  },
  {
    slug: "itum-gagot-bedek-bayit",
    title: "איטום גגות ומרפסות בבדק בית — איך מאתרים נזילות וכשלי איטום",
    description:
      "כשל איטום בגג, במרפסת ובחיבורי החיפוי הוא מהליקויים היקרים ביותר. כך מאתרים חדירת מים, סדקים ורטיבות סמויה בבדק בית — כולל מצלמה תרמית.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "tama-38"],
    relatedDefects: ["itum", "gagot", "retivut"],
  },
  {
    slug: "aluminium-zigug-bedek-bayit",
    title: "ליקויי אלומיניום, חלונות ותריסים בבדק בית (ת״י 1068)",
    description:
      "חלונות, דלתות הזזה ותריסים מאלומיניום הם מקור נפוץ לליקויי אטימה, ניקוז ותפעול. כך בודקים אותם בבדק בית לפי ת״י 1068 לפני מסירה מקבלן.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["aluminium", "chalonot", "trisim"],
  },
  {
    slug: "likuyey-ritzuf-bedek-bayit",
    title: "ליקויי ריצוף בבדק בית — מישוריות, שיפוע ופוגות (ת״י 1555)",
    description:
      "שקיעות, 'שן' בין אריחים, שיפוע לקוי וסדקים בריצוף נבדקים לפי ת״י 1555. כך מאתרים ומתעדים ליקויי ריצוף בבדק בית לפני מסירה מהקבלן.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["ritzuf"],
  },
  {
    slug: "bdikat-mamad-bedek-bayit",
    title: "בדיקת ממ״ד בבדק בית — דלת וחלון הדף, איטום ואוורור",
    description:
      "הממ״ד הוא רכיב מגן קריטי. כך בודקים בבדק בית את דלת ההדף, חלון ההדף, האיטום ומערכת האוויר לפי הנחיות פיקוד העורף בדירה חדשה מקבלן.",
    datePublished: "2026-07-12",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "tama-38"],
    relatedDefects: ["mamad"],
  },
  {
    slug: "likuyey-tiyach-tzeva-bedek-bayit",
    title: "ליקויי טיח וצבע בבדק בית — מישוריות, סדקים וגמר (ת״י 789)",
    description:
      "קירות עקומים, סדקים, גלים בטיח ופגמי צבע נבדקים מול הסטיות המותרות בת״י 789. כך מאתרים ומתעדים ליקויי טיח וצבע בבדק בית לדירה חדשה.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["tiyach", "tzeva"],
  },
  {
    slug: "likuyey-chashmal-bedek-bayit",
    title: "ליקויי חשמל ותקשורת בבדק בית — לוח, נקודות ובדיקה תרמית",
    description:
      "לוח חשמל, נקודות, שקעים ותשתית תקשורת נבדקים בבדק בית — כולל מצלמה תרמית לאיתור התחממות יתר וחיבורים רופפים המהווים סכנת בטיחות.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["chashmal"],
  },
  {
    slug: "likuyey-mitbach-negarut-bedek-bayit",
    title: "ליקויי מטבח ונגרות בבדק בית — ארונות, משטח ואיטום",
    description:
      "פילוס ארונות, מישוריות משטח, איטום כיור ואיכות נגרות במטבח ובחדרי הרחצה — כך בודקים ליקויי מטבח ונגרות בבדק בית לפני מסירה מקבלן.",
    datePublished: "2026-07-12",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya"],
    relatedDefects: ["mitbach", "negarut"],
  },
  {
    slug: "bdikat-mizug-avir-bedek-bayit",
    title: "בדיקת מיזוג אוויר בבדק בית — בדיקה תרמית של המערכת",
    description:
      "מערכת המיזוג נבדקת בבדק בית באמצעות מצלמה תרמית לאיתור פיזור אוויר לקוי, דליפות ובידוד תעלות. כך מזהים ליקויי מיזוג אוויר בדירה חדשה.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["mizug-avir"],
  },
  {
    slug: "bdikat-dud-shemesh-bedek-bayit",
    title: "בדיקת דוד שמש בבדק בית — מערכת סולארית (ת״י 579)",
    description:
      "דוד השמש והמערכת הסולארית נבדקים בבדק בית לפי ת״י 579 — תקינות הדוד, הקולטים, הבידוד והחיבורים, כולל בדיקה תרמית לאיתור ליקויים.",
    datePublished: "2026-07-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["dud-shemesh"],
  },
  {
    slug: "alut-tikun-likuyey-bniya",
    title: "כמה עולה תיקון ליקויי בנייה? עלויות אמיתיות וכלי למשא ומתן",
    description:
      "איך מחושבת עלות תיקון ליקויי בנייה לפי מחירונים מקובלים, דוגמה אמיתית מדוח בדק בית, ולמה עלות הבדיקה זניחה מול הליקויים ומול ההנחה במשא ומתן.",
    datePublished: "2026-07-13",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "chavat-daat-beit-mishpat", "mehir-lamishtaken"],
    relatedDefects: ["tiyach", "tzeva", "i-hatama-lemifrat"],
  },
  {
    slug: "hanmakhat-tikra-godel-cheder",
    title: "גובה תקרה וגודל חדר מינימלי — מתי הנמכת תקרה הופכת חדר לחדרון",
    description:
      "גובה תקרה מינימלי 2.5 מ׳ ושטח חדר מגורים מינימלי 8 מ״ר. הנמכת תקרה שנוגסת בשטח המינימלי הופכת חדר לחדרון, מורידה את מספר החדרים בדירה ופוגעת בערכה — בניגוד לתקנות התכנון והבנייה.",
    datePublished: "2026-07-13",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "chavat-daat-beit-mishpat"],
    relatedDefects: ["i-hatama-lemifrat"],
  },
  {
    slug: "bdikat-maake-dira-hadasha",
    title: "בדיקת מעקה זכוכית ומעקה בכלל בדירה חדשה — מה בודקים ביום המסירה",
    description:
      "מעקה הוא רכיב בטיחות מציל חיים. כך בודקים מעקה בדירה חדשה מקבלן ביום המסירה: גובה, מרווחים, חוזק עיגון וזכוכית בטיחות, לפי ת״י 1142 ות״י 1099.",
    datePublished: "2026-07-13",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "tama-38"],
    relatedDefects: ["maakot", "mirpasot"],
  },
  {
    slug: "bdikat-mirpeset-dira-hadasha",
    title: "בדיקת מרפסת בדירה חדשה — איטום, שיפועים, ריצוף וניקוז ביום המסירה",
    description:
      "המרפסת מהאזורים הרגישים ביותר לחדירת מים. כך בודקים מרפסת בדירה חדשה מקבלן ביום המסירה: איטום, שיפועים, ריצוף ותפקוד נקודת הניקוז.",
    datePublished: "2026-07-13",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "shechunot-hadashot"],
    relatedDefects: ["mirpasot", "itum", "ritzuf"],
  },
  {
    slug: "bdikat-chipuyey-chutz-dira-hadasha",
    title: "בדיקת חיפויי חוץ בדירה חדשה — מה בודקים ביום המסירה",
    description:
      "חיפוי חוץ שמתנתק הוא סכנת בטיחות. כך בודקים חיפויי חוץ בדירה חדשה מקבלן ביום המסירה: נקישה חלולה, פוגות, סדקים, עיגון אבן ורטיבות.",
    datePublished: "2026-07-13",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya"],
    relatedDefects: ["chipuyim"],
  },
  {
    slug: "bdikat-delet-knisa-dira",
    title: "בדיקת דלת כניסה בדירה — משקוף, נעילה, פרזול ואטימות",
    description:
      "דלת הכניסה היא קו ההגנה הראשון של הדירה. כך בודקים אותה בבדק בית: ישרות המשקוף, מנעולים ופרזול, אטימות וליקויי התקנה, בדירה חדשה וביד שנייה.",
    datePublished: "2026-07-14",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya"],
    relatedDefects: ["delet-knisa", "dlatot"],
  },
  {
    slug: "bdikat-chashmal-tikshoret-dira",
    title: "בדיקות חשמל ותקשורת בדירה — מה בודקים ומי מטפל בליקויים",
    description:
      "בדיקת חשמל ותקשורת בדירה חדשה וביד שנייה — לוח, נקודות, שקע כפול בארון התקשורת ותשתית להעברת כבלי אינטרנט. בבדק בית הבדיקה חזותית, וטיפול בליקויי חשמל בידי חשמלאי מוסמך בלבד.",
    datePublished: "2026-07-14",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya"],
    relatedDefects: ["chashmal"],
  },
  {
    slug: "likuyey-ritzuf-mishakim",
    title: "מישקים ורווחים בריצוף — למה הם מונעים התרוממות והתנתקות אריחים",
    description:
      "מישקים ומרווחים תקינים בין המרצפות מונעים לחצי התפשטות שגורמים עם השנים להתרוממות ולהתנתקות הריצוף מהרצפה. כך נבדקים המישקים בבדק בית לפי ת״י 1555.",
    datePublished: "2026-07-14",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["ritzuf"],
  },
  {
    slug: "gibenet-ritzuf-hadbakat-ariachim",
    title: "תופעת הגיבנת בריצוף — כללי ההנחה וההדבקה הנכונה של אריחים",
    description:
      "גיבנת בריצוף נובעת מכשל בהדבקת האריחים לתשתית ומישקים חסרים. כך נבדקת תקינות ההדבקה — כיסוי דבק, פינות ומישקים — לפי ת״י 1551 חלק 1.",
    datePublished: "2026-07-15",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["ritzuf"],
  },
  {
    slug: "retivut-eliya-kapilarit",
    title: "רטיבות מעלייה קפילרית — מלחים והתקלפות טיח בהיקף הבית",
    description:
      "רטיבות מעלייה קפילרית: לחות שמצטברת במצע הרצפה ועולה מעל האחוזים המותרים (6% בחול, 3% בסומסום) מתבטאת בהתקלפות טיח, התנפחות ומלחים בהיקף הבית. כך מאתרים את המקור בבדק בית — מצלמה תרמית, מד לחות ומצלמה אנדוסקופית.",
    datePublished: "2026-07-16",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "bdikat-dira-yad-shniya"],
    relatedDefects: ["retivut", "itum"],
  },
  {
    slug: "bedek-bayit-nofei-ben-shemen",
    title: "בדק בית בפרויקט נופי בן שמן בלוד (שיכון ובינוי) — מדריך לרוכשים",
    description:
      "רכשתם דירה בפרויקט נופי בן שמן בלוד של שיכון ובינוי? מדריך לבדק בית ובדיקת מסירה בפרויקט — מה בודקים, מתי, ואיך מחייבים את הקבלן לתקן ליקויים לפי חוק המכר.",
    datePublished: "2026-07-20",
    relatedServices: ["bedek-bayit-lifnei-mesira", "bedek-bayit-lifnei-kniya", "itur-likuyey-bniya", "shechunot-hadashot"],
    relatedDefects: ["itum", "ritzuf", "i-hatama-lemifrat"],
  },
  {
    slug: "bdikat-zchuchit-zigug-bedek-bayit",
    title: "בדיקת זכוכית וזיגוג בבדק בית — עובי, מרווח אוויר וזכוכית בטיחות",
    description:
      "מה שהותקן בפועל לא תמיד תואם למפרט המכר. כך בודקים בבדק בית את עובי הזגוגית, את מרווח האוויר ואת סוג זכוכית הבטיחות — במדידה בשטח, בלי לפרק את החלון.",
    datePublished: "2026-08-11",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["chalonot", "aluminium", "maakot"],
  },
  {
    slug: "hefreshey-govah-bein-ariachim",
    title: "הפרשי גובה בין אריחי ריצוף — כמה מותר, ולמה אי אפשר לשטוף את הרצפה",
    description:
      "הפרש גובה בין אריחים סמוכים מותר עד 1 מ״מ בדירה חדשה ועד 1.5 מ״מ בדירה ישנה. מעבר לכך המגב נתקע והלכלוך נאגר. כך מודדים את הליקוי בבדק בית.",
    datePublished: "2026-08-12",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["ritzuf"],
  },
  {
    slug: "mah-kolel-doch-bedek-bayit",
    title: "איך נראה דוח בדק בית ומה כלול בו — מקרה בוחן של 60 ממצאים",
    description:
      "מבנה הממצא בדוח בדק בית — מיקום ותיאור, סימוכין לתקן, המלצה לתיקון ואומדן עלות — לצד הציוד שמאחורי הממצאים ופילוח עלויות מלא, לפי דוח אמיתי בן 195 עמודים.",
    datePublished: "2026-08-14",
    relatedServices: ["chavat-daat-beit-mishpat", "itur-likuyey-bniya", "bdikat-dira-yad-shniya"],
    relatedDefects: ["itum", "maakot", "ritzuf"],
  },
  {
    slug: "chadirat-tzanrat-gag-lelo-sharvul",
    title: "חדירת צנרת בגג ללא שרוול — הליקוי הקטן שמכניס רטיבות לכל הדירה",
    description:
      "צנרת שחודרת גג או קיר ללא שרוול מעבר, צינור שנגמר בלי מקל סבא ומעבר מזגן בלי מכסה נגד גשם. איך מאתרים את נקודת חדירת הרטיבות, מה דורש ת״י 1752, ואיך מונעים רטיבות בבתים ובדירות.",
    datePublished: "2026-08-19",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "bdikat-bayit-prati"],
    relatedDefects: ["itum", "retivut", "gagot", "mizug-avir"],
  },
  {
    slug: "itum-karka-shipua-sviv-bayit-prati",
    title: "איטום הקרקע סביב הבית — שיפוע, מעברי צנרת ורטיבות בתחתית הקירות",
    description:
      "קרקע שטוחה או משופעת אל המבנה ומעברי צנרת שלא נאטמו הם הגורם השכיח לנפיחויות, עובש וטחב בחצי המטר התחתון של הקירות. מה דורש ת״י 1555 חלק 3, איך בודקים ומה מתקנים.",
    datePublished: "2026-08-21",
    relatedServices: ["bdikat-bayit-prati", "itur-likuyey-bniya", "bedek-bayit-lifnei-mesira", "shechunot-hadashot"],
    relatedDefects: ["itum", "retivut", "ovesh", "nikuz"],
  },
  {
    slug: "itur-ovesh-samuy-bedek-bayit",
    title: "עובש סמוי — איך מאתרים אותו בבדק בית ומה רק מעבדה יכולה לקבוע",
    description:
      "אין מכשיר שמזהה עובש בתוך קיר. בבדק בית מאתרים את התנאים שמייצרים עובש — לחות, עיבוי ואוורור לקוי — בבדיקה ויזואלית, מד לחות ומצלמה תרמית. קביעה ודאית מחייבת דגימה ובדיקת מעבדה.",
    datePublished: "2026-08-27",
    relatedServices: ["itur-likuyey-bniya", "bdikat-dira-yad-shniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["ovesh", "retivut", "bidud-termi", "tikrot-gevs"],
  },
  {
    slug: "stimot-biyuv-pesolet-bniya-bedek-bayit",
    title: "סתימות ביוב משאריות בנייה — הליקוי הנפוץ בבדיקת דירה אחרי בנייה",
    description:
      "בזמן הבנייה ובניקיון שלפני המסירה נשטפות שאריות מלט, רובה ופסולת אל קווי הניקוז. החומר מתקשה בצינור ויוצר סתימה חלקית שאינה מתגלה בבדיקת מים קצרה — כך מאתרים אותה לפני החתימה.",
    datePublished: "2026-08-27",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "bedek-bayit-lifnei-kniya", "shechunot-hadashot"],
    relatedDefects: ["biyuv", "instalatzia", "nikuz", "klim-sanitariim"],
  },
  {
    slug: "taken-1920-tiyach-stiyot-mutarot",
    title: "ת״י 1920 — סטיות מותרות בטיח: אנכיות, מישוריות וגליות",
    description:
      "טבלת הסטיות המותרות בטיח: אנכיות בטיח פנים 10 מ״מ בממוצע ועד 15 מ״מ בנקודה בודדת, בטיח חוץ 3 מ״מ; מישוריות 8 מ״מ בפנים ו-5 מ״מ בחוץ; גליות 4–5 מ״מ. קיר עקום אינו רק בעיה אסתטית, וטיח שהונח בעובי חורג סודק, מתפורר ופוגע באטימות הקיר.",
    datePublished: "2026-08-31",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["tiyach", "sdakim", "tzeva"],
  },
  {
    slug: "gsharim-termiim-taken-1045-ovesh",
    title: "גשרים תרמיים לפי ת״י 1045 — מהתקן ועד העובש על הקיר",
    description:
      "ת״י 1045 מחלק את הארץ לארבעה אזורי אקלים וגוזר מהם את דרישת הבידוד, ות״י 1523 בסעיף 7.2 מחייב לצמצם גשרי קור בחומרים מבודדים תרמית. מתי אסור גשר תרמי לחלוטין, מה נדרש בממ״ד ובתקרות הביניים, ולמה גשר קור שלא טופל נגמר בעובש גלוי או סמוי.",
    datePublished: "2026-09-21",
    relatedServices: ["itur-likuyey-bniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["bidud-termi", "retivut", "ovesh"],
  },
  {
    slug: "techulat-retivut-ritzuf-taken-1555",
    title: "תכולת רטיבות במצע הריצוף - מה מתיר ת״י 1555 חלק 3",
    description:
      "ת״י 1555 חלק 3 בסעיף 2.1.4.3 קובע כמה רטיבות מותר שתישאר במצע אחרי הנחת האריחים: 6% בחול, 3% בסומסום ובאגרגאטים ממוחזרים, 26% רטיבות כלואה באגרגאטים קלים. איך רטיבות כלואה הופכת לעלייה קפילרית ולהתקלפות צבע, ואיך עוברים ממד לחות בשטח לבדיקת מעבדה.",
    datePublished: "2026-10-18",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "bedek-bayit-lifnei-kniya"],
    relatedDefects: ["retivut", "ritzuf", "itum"],
  },
  {
    slug: "mehandes-bedek-bayit",
    title: "מהנדס בדק בית או מומחה מוסמך — את מי כדאי להזמין?",
    description:
      "מה ההבדל בין מהנדס רשום למומחה בדק בית מוסמך, מתי באמת צריך מהנדס קונסטרוקציה, ואילו שאלות לשאול לפני שמזמינים בדיקה.",
    datePublished: "2026-11-08",
    relatedServices: ["bedek-bayit-lifnei-mesira", "bdikat-dira-yad-shniya", "bedek-bayit-lifnei-kniya"],
    relatedDefects: ["sdakim"],
  },
  {
    slug: "itur-nezilot-bedek-bayit",
    title: "איתור נזילות — איך מוצאים את מקור הרטיבות",
    description:
      "כתם רטיבות מראה היכן המים יצאו, לא מהיכן הם נכנסו. מד לחות מתחם את האזור, מצלמה תרמית מראה את התבנית, שעון לחץ מבודד את צנרת המים ובלון חסימה בודק את הניקוז — ומקרה אמיתי של נזילה ממרפסת השכן שפגעה בתקרת המרפסת מתחתיה.",
    datePublished: "2026-12-16",
    relatedServices: ["itur-likuyey-bniya", "bdikat-dira-yad-shniya", "bedek-bayit-lifnei-mesira"],
    relatedDefects: ["retivut", "itum", "mirpasot", "instalatzia"],
  },
  {
    slug: "yibush-acharei-nezek-mayim",
    title: "ייבוש אחרי נזק מים — למה הרצפה עדיין רטובה כשהיא נראית יבשה",
    description:
      "המים נעלמו מהעין אבל נשארו במצע שמתחת לריצוף. איך נעה רטיבות במבנה, שלושת התנאים שבלעדיהם הייבוש נתקע, מתי מתחילים התנאים להתפתחות עובש, ואיך בודקים במדידה — לא בהערכה — שהמבנה באמת יבש לפני שסוגרים אותו.",
    datePublished: "2026-12-31",
    relatedServices: ["itur-likuyey-bniya", "chavat-daat-mumche", "bdikat-dira-yad-shniya"],
    relatedDefects: ["retivut", "ovesh", "itum", "ritzuf"],
  },
  {
    slug: "likuyey-misgarot-mamad-bedek-bayit",
    title: "ליקויים במסגרות ממ״ד — הדלת והחלון שאמורים להגן עליכם",
    description:
      "היעדר מילוי בטון בתוך פרופיל המשקוף, כוח פתיחה וסגירה מעל המותר בת״י 4422, בריחים שאינם נכנסים, אטם משוחרר, הפרש מפלס בסף, היעדר תווית יצרן ופגמי גימור. הליקויים הנפוצים במסגרות ממ״ד, איך מאתרים כל אחד מהם ומה אפשר לדרוש מהקבלן.",
    datePublished: "2027-01-02",
    relatedServices: ["bedek-bayit-lifnei-mesira", "itur-likuyey-bniya", "chavat-daat-mumche"],
    relatedDefects: ["mamad", "chalonot", "dlatot", "i-hatama-lemifrat"],
  },
]

export function getArticlesForDefect(defectSlug: string): ArticleMeta[] {
  return articles.filter((a) => a.relatedDefects?.includes(defectSlug))
}

export function getArticlesForService(serviceSlug: string): ArticleMeta[] {
  return articles.filter((a) => a.relatedServices?.includes(serviceSlug))
}
