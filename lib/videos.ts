// YouTube videos of Legal Bedek Bayit inspections, embedded across the site for
// video SEO. Videos are hosted on YouTube (channel: Legal House Inspection) — the
// site only embeds them, so they add zero asset weight while powering VideoObject
// schema and a video sitemap for Google video rich results.
//
// To add a video: upload to the YouTube channel, then add an entry here with its
// 11-char video id, a Hebrew title/description, the upload date, and a topic slug
// (matching a defect slug from lib/defects.ts, or "general" for the videos page).

export interface SiteVideo {
  /** 11-character YouTube video id. */
  id: string
  /** SEO Hebrew title. */
  title: string
  /** Hebrew description for VideoObject schema and the page. */
  description: string
  /**
   * Upload date as YYYY-MM-DD. Stored date-only because that is all we know;
   * `videoUploadDateTime` turns it into the full date-time with a timezone that
   * both the schema and the video sitemap have to emit.
   */
  uploadDate: string
  /**
   * Runtime in seconds, read off the video on YouTube (never estimated).
   * Google treats duration as a recommended VideoObject property and uses it
   * for the length badge on a video result, so every entry carries it.
   */
  durationSeconds: number
  /** Defect/service slug this video maps onto, or "general". */
  topic: string
  /** True for a YouTube Short (9:16). The player frame flips to portrait. */
  vertical?: boolean
  /**
   * Set to true only when https://i.ytimg.com/vi/<id>/maxresdefault.jpg 404s for
   * this video - YouTube does not generate the 1280x720 still for every upload.
   * The thumbnail declared to Google then falls back to hqdefault, which always
   * exists. Check it when adding a video: a declared thumbnail that 404s is
   * enough on its own to keep the video out of the video index. A freshly
   * uploaded video may only gain its max-res still hours later, so it is worth
   * re-checking and clearing this flag.
   */
  noMaxResThumb?: boolean
}

export const videos: SiteVideo[] = [
  {
    id: "zS1_mRMKDnQ",
    title: "בדק בית - מעקה מסוכן שאינו עומד בתקן",
    description: "בדיקת מעקה במרפסת במסגרת בדק בית - איתור מעקה מסוכן שאינו עומד בדרישות החוזק והגובה לפי התקן הישראלי.",
    uploadDate: "2026-04-19",
    durationSeconds: 31,
    topic: "maakot",
  },
  {
    id: "ndC2ISFHO5E",
    title: "בדק בית - למה חשוב שהקבלן יבצע אף מים",
    description: "הסבר על חשיבות אף המים (תלם ניתוק) למניעת חדירת רטיבות, ובדיקת ביצועו התקין במסגרת בדק בית.",
    uploadDate: "2026-04-19",
    durationSeconds: 40,
    topic: "itum",
  },
  {
    id: "UnGQpxZx6rE",
    title: "בדיקת ריצוף בדירה - מישוריות, אנכיות ואיתור ליקויי בנייה",
    description: "בדיקת ריצוף בדק בית - מדידת מישוריות ואנכיות, איתור הפרשי מפלס וליקויי ריצוף בעזרת פלס ולייזר.",
    uploadDate: "2026-03-08",
    durationSeconds: 29,
    topic: "ritzuf",
  },
  {
    id: "q7h8_n13fhw",
    title: "בדק בית - מדידת רוחב דלתות לפי תקנות התכנון והבנייה",
    description: "בדק בית - בדיקת רוחב הדלתות בדירה והאם הן עומדות בדרישות תקנות התכנון והבנייה ובמפרט הטכני.",
    uploadDate: "2026-03-08",
    durationSeconds: 28,
    topic: "dlatot",
  },
  {
    id: "ydd20xjXHWU",
    title: "בדק בית - בדיקת ויטרינת אלומיניום וקלות תזוזת הכנפיים",
    description: "בדיקת עבודות אלומיניום בבדק בית - בדיקת ויטרינה, קלות תזוזת הכנפיים, מסילות ואיטום פתחי האלומיניום.",
    uploadDate: "2026-03-08",
    durationSeconds: 20,
    topic: "aluminium",
  },
  {
    id: "g1T6hOK_jx4",
    title: "בדיקת מיזוג אוויר מרכזי עם מצלמה תרמית",
    description: "בדק בית - בדיקת מערכת מיזוג אוויר מרכזי בעזרת מצלמה תרמית, לאיתור ליקויי פיזור אוויר ובידוד.",
    uploadDate: "2026-03-08",
    durationSeconds: 27,
    topic: "bidud-termi",
  },
  {
    id: "OQEToLUGKGU",
    title: "בדק בית - איתור חסימות בצנרת ביוב בעזרת מצלמה",
    description: "בדק בית - בדיקת צנרת ביוב וניקוז בעזרת מצלמת אנדוסקופ, לאיתור חסימות, שיפועים לקויים וליקויי ניקוז.",
    uploadDate: "2026-03-08",
    durationSeconds: 19,
    topic: "nikuz",
  },
  {
    id: "AQxIQ2oE05k",
    title: "בדק בית - בדיקת צנרת אינסטלציה ואיתור נזילות",
    description: "בדיקת צנרת האינסטלציה בדירה במסגרת בדק בית - בדיקת מים, חיבורים ואיתור נזילות וליקויי אינסטלציה.",
    uploadDate: "2026-03-08",
    durationSeconds: 25,
    topic: "instalatzia",
  },
  {
    id: "o-PzGyCIkpY",
    title: "בדק בית - בדיקת סדקים בקירות: גמר או מבני?",
    description: "בדק בית - בדיקת סדקים בקירות, אבחון סוג הסדק והאם מדובר בליקוי מבני או בליקוי גמר.",
    uploadDate: "2026-03-08",
    durationSeconds: 23,
    topic: "sdakim",
  },
  {
    id: "yQeyRWk5z2U",
    title: "בדק בית - בדיקת נזילות ואיטום בפרויקט תמ״א 38",
    description: "בדק בית - בדיקת נזילות וליקויי איטום בדירה בפרויקט תמ״א 38, בעזרת מצלמה תרמית ומדידות לחות.",
    uploadDate: "2026-03-08",
    durationSeconds: 45,
    topic: "itum",
  },
  {
    id: "2sNCK7pfcis",
    title: "בדיקת מרחב שימוש בחדרי אמבטיה ושירותים",
    description: "בדק בית - בדיקת מרחבי השימוש בחדרי האמבטיה והשירותים והתאמתם לתקן ולמפרט הטכני.",
    uploadDate: "2025-11-30",
    durationSeconds: 45,
    topic: "instalatzia",
  },
  {
    id: "-1qwXoSLNBA",
    title: "מה זה בדק בית ולמה חשוב לבצע אותו לפני קניית דירה",
    description: "הסבר מקיף - מה זה בדק בית, מה בודקים, ולמה חשוב לבצע בדק בית הנדסי לפני קניית דירה או נכס.",
    uploadDate: "2026-03-08",
    durationSeconds: 76,
    topic: "general",
  },
  {
    id: "Px76MuvFLgk",
    title: "בדק בית - בדיקת אוורור בדירה",
    description: "בדק בית - בדיקת מערכות האוורור בדירה, כולל אוורור חדרי רחצה ושירותים, והתאמתם לדרישות.",
    uploadDate: "2026-03-08",
    durationSeconds: 31,
    topic: "general",
  },
  {
    id: "jxLu2s3K2Yc",
    title: "בדק בית - בדיקת אינסטלציה ומחלק מים",
    description: "בדק בית - בדיקת מערכת האינסטלציה ומחלק המים בדירה, חיבורים ואיתור נזילות וליקויי אינסטלציה.",
    uploadDate: "2026-06-29",
    durationSeconds: 33,
    topic: "instalatzia",
  },
  {
    id: "SSIN2yjnjLM",
    title: "בדק בית - בדיקת רכוש משותף וגג: איטום, דוד שמש ואינסטלציה",
    description: "בדק בית - בדיקת רכוש משותף וגג הבניין: איטום, דודי שמש וצנרת אינסטלציה, לאיתור ליקויים משותפים.",
    uploadDate: "2026-06-29",
    durationSeconds: 43,
    topic: "itum",
  },
  {
    id: "cBx3lq4bghA",
    title: "בדיקת פתחי אור ואוורור באמבטיה",
    description: "בדק בית - בדיקת פתחי אור ואוורור בחדר האמבטיה והתאמתם לדרישות התקנות.",
    uploadDate: "2026-06-29",
    durationSeconds: 31,
    topic: "general",
  },
  {
    id: "OdooBVf-luE",
    title: "בדק בית - הכירו את השירות",
    description: "סרטון היכרות עם שירות בדק בית Legal - בדיקה הנדסית מקצועית ואיתור ליקויי בנייה בכל הארץ.",
    uploadDate: "2026-06-29",
    durationSeconds: 50,
    topic: "general",
  },
  {
    id: "hw-X2sCC8gk",
    title: "בדק בית - ליקויים בקופינג ובחיפוי חיצוני ופנימי",
    description: "בדק בית - בדיקת קופינג (גמר עליון של קירות וגדרות) וחיפויים חיצוניים ופנימיים, ואיתור ליקויי חיפוי ואיטום.",
    uploadDate: "2026-06-29",
    durationSeconds: 40,
    topic: "chipuyim",
  },
  {
    id: "QGtDE1O99a4",
    title: "בדק בית - בדיקת אנכיות ומישוריות של טיח וקירות",
    description: "בדק בית - בדיקת אנכיות, גליות ומישוריות של עבודות הטיח והקירות, לאיתור חריגות וליקויי גמר.",
    uploadDate: "2026-06-29",
    durationSeconds: 32,
    topic: "tiyach",
  },
  {
    id: "F-k_xo_Plug",
    title: "בדק בית - איכות עבודות טיח: גליות, סדיקה ואזורים חלולים",
    description: "בדק בית - בדיקת איכות עבודות הטיח בקירות הפנים של הדירה, לאיתור גליות, סדיקה וליקויי יישום.",
    uploadDate: "2026-06-29",
    durationSeconds: 34,
    topic: "tiyach",
  },
  {
    id: "JISIO678Kjo",
    title: "בדק בית - בדיקת ריצוף, הפרשי גבהים בין מרצפות ורובה",
    description: "בדק בית - בדיקת איכות עבודת הריצוף: הפרשי גבהים בין מרצפות, מילוי ורוחב הרובה ומישוריות הריצוף.",
    uploadDate: "2026-06-29",
    durationSeconds: 37,
    topic: "ritzuf",
  },
  {
    id: "qRu1VY66f00",
    title: "בדק בית - בדיקת איכות התקנת מיזוג אוויר ופיזור אוויר",
    description: "בדק בית - בדיקת איכות התקנת מערכת מיזוג האוויר בדירה ואיתור ליקויי התקנה ופיזור אוויר.",
    uploadDate: "2026-06-29",
    durationSeconds: 27,
    topic: "bidud-termi",
  },
  {
    id: "Z6yfr02WbSY",
    title: "בדק בית - בדיקת שיפועים וחיבורים בצנרת ביוב באנדוסקופ",
    description: "בדק בית - בדיקת צנרת הביוב בעזרת מצלמה אנדוסקופית, לאיתור חסימות, שיפועים לקויים וליקויי ניקוז.",
    uploadDate: "2026-06-29",
    durationSeconds: 28,
    topic: "nikuz",
  },
  {
    id: "lIxRIXNkmf0",
    title: "בדק בית - סדקי טיח: סדיקת התכווצות מול ליקוי יישום",
    description: "בדק בית - בדיקת סדקים בטיח הקירות, אבחון סוג הסדק והבחנה בין ליקוי גמר לליקוי מבני.",
    uploadDate: "2026-06-29",
    durationSeconds: 23,
    topic: "sdakim",
  },
  {
    id: "4X0yjO9KqgE",
    title: "בדק בית - ליקויי אלומיניום נפוצים: איטום, מסילות וזיגוג",
    description: "בדק בית - בדיקת עבודות האלומיניום בדירה, כולל ויטרינה, קלות תזוזה ואיטום, ואיתור ליקויי התקנה.",
    uploadDate: "2026-06-29",
    durationSeconds: 20,
    topic: "aluminium",
  },
  {
    id: "MGouqjh1wA0",
    title: "בדק בית - דלת פנים צרה מהנדרש: ליקוי ברוחב המעבר",
    description: "בדק בית - בדיקת רוחב דלתות הפנים והתאמתן לדרישות תקנות התכנון והבנייה ולמפרט הטכני.",
    uploadDate: "2026-06-29",
    durationSeconds: 28,
    topic: "dlatot",
  },
  {
    id: "LcTsEUA3axI",
    title: "בדק בית - ליקוי באיטום מרפסת וחדירת רטיבות",
    description: "בדק בית - איתור ליקוי באיטום רצפת המרפסת, שעלול לגרום לחדירת מים ורטיבות, בעזרת בדיקה הנדסית.",
    uploadDate: "2026-06-29",
    durationSeconds: 45,
    topic: "itum",
  },
  {
    id: "ND1KckpOO7g",
    title: "בדק בית - מה חשוב לבדוק בחלונות אלומיניום בדירה חדשה",
    description: "בדק בית בדירה חדשה - מה חשוב לבדוק בעבודות האלומיניום והחלונות לפני מסירת הדירה, ואיתור ליקויי אלומיניום נפוצים.",
    uploadDate: "2026-06-30",
    durationSeconds: 50,
    topic: "aluminium",
  },
  {
    id: "IX84kY-Oz4k",
    title: "בדק בית - בדיקת מעקה זכוכית בדירה חדשה ביום המסירה",
    description:
      "בדיקת מעקה זכוכית במרפסת דירה חדשה ביום המסירה - גובה, חוזק עיגון ורפידות גומי בין הזכוכית למסגרת, לפי ת״י 1142 ות״י 1099.",
    uploadDate: "2026-07-13",
    durationSeconds: 29,
    topic: "maakot",
  },
  {
    id: "7npg8xugJOU",
    title: "בדיקת מרפסת בדירה חדשה מקבלן - איטום, ריצוף, שיפועים וניקוז",
    description:
      "בדק בית - בדיקת מרפסת בדירה חדשה מקבלן ביום המסירה: איטום רצפת המרפסת, שיפועים לכיוון הניקוז, איכות הריצוף ותפקוד נקודת הניקוז.",
    uploadDate: "2026-07-13",
    durationSeconds: 29,
    topic: "itum",
  },
  {
    id: "MbybnZzRLhE",
    title: "בדק בית - בדיקת חיפויי חוץ בדירה חדשה ביום המסירה",
    description:
      "בדיקת חיפויי חוץ בדירה חדשה מקבלן ביום המסירה - איתור אריחים מתנתקים, נקישה חלולה, פוגות פתוחות, סדקים והיעדר עיגון בחיפוי אבן בחזית, לפי ת״י 2378 ות״י 1555.",
    uploadDate: "2026-07-13",
    durationSeconds: 38,
    topic: "chipuyim",
  },
  {
    id: "rS7Qr33r6jg",
    title: "בדק בית - בדיקת תריסים ואיטום אלומיניום ביום המסירה",
    description:
      "בדק בית - בדיקת עבודות האלומיניום בדירה: חלונות, תריסים, אטימות למים ולאוויר, ניקוז המים במלבן וליקויי התקנה נפוצים, לפי ת״י 1068.",
    uploadDate: "2026-07-14",
    durationSeconds: 31,
    topic: "aluminium",
  },
  {
    id: "-cLW0Eo8-Ag",
    title: "בדיקת דלת כניסה בדירה חדשה - נעילה, משקוף, פרזול ואטימות",
    description:
      "בדק בית - בדיקת דלת הכניסה בדירה: ישרות המשקוף, פעולת המנעולים והצילינדר, הפרזול, אטימות ההיקף והסף וליקויי התקנה נפוצים.",
    uploadDate: "2026-07-14",
    durationSeconds: 31,
    topic: "dlatot",
  },
  {
    id: "D95GOtlLq4w",
    title: "בדיקת נגרות מטבח בדירה חדשה - ארונות, צירים, מגירות ומשטח",
    description:
      "בדק בית - בדיקת נגרות המטבח בדירה: פילוס ותלייה של הארונות, כיוונון צירים ומגירות, מישוריות משטח העבודה, איטום הכיור וגמר הנגרות.",
    uploadDate: "2026-07-14",
    durationSeconds: 63,
    topic: "mitbach",
  },
  {
    id: "dxLyMkXDwi8",
    title: "בדיקת חשמל ותקשורת בדירה - בדיקה חזותית וטיפול בידי חשמלאי מוסמך",
    description:
      "בדק בית - בדיקה חזותית של לוח החשמל, הנקודות וארון התקשורת ותשתית לכבלי אינטרנט. טיפול בליקויי חשמל בידי חשמלאי מוסמך בלבד.",
    uploadDate: "2026-07-14",
    durationSeconds: 35,
    topic: "chashmal",
  },
  {
    id: "7PBgkeG0ML0",
    title: "בדק בית - בדיקת כלים סניטריים וחדרי רחצה (חדרים רטובים)",
    description:
      "בדק בית - בדיקת כלים סניטריים בחדרי הרחצה והחדרים הרטובים: התקנת אסלות, כיורים וברזים, איטום ומרווחי שימוש, ניקוז ושיפועים ובטיחות חשמל מוגן מים.",
    uploadDate: "2026-07-19",
    durationSeconds: 57,
    topic: "klim-sanitariim",
  },
  {
    id: "AEh0CCdkHWc",
    title: "בדק בית - בדיקת מסגרות ממ״ד: דלת, חלון הדף, מיזוג אוויר ובטיחות",
    description:
      "בדק בית - בדיקת ממ״ד ומסגרות הממ״ד: דלת ההדף וחלון ההדף, פתחי האוורור ומיזוג האוויר, אטימות האטמים וליקויי בטיחות לפי דרישות פיקוד העורף.",
    uploadDate: "2026-07-19",
    durationSeconds: 55,
    topic: "mamad",
  },
  {
    id: "Xqnrgm-qXS8",
    title: "בדק בית - בדיקת שיפועי ריצוף במרפסת שמש ומניעת מים עומדים",
    description:
      "בדק בית - בדיקת ריצוף מרפסת השמש: מדידת שיפועי הריצוף לכיוון הניקוז, איתור מים עומדים וליקויי ניקוז, ובדיקת השיפוע הנדרש - מעל 1% לפי ת״י 1555 חלק 3.",
    uploadDate: "2026-07-19",
    durationSeconds: 31,
    topic: "mirpasot",
  },
  {
    id: "zitCbwPXHxQ",
    title: "בדק בית - בדיקת עבודות טיח: הידבקות, התקלפות ונפיחות",
    description:
      "בדק בית - בדיקת עבודות הטיח בקירות הדירה: בדיקת הידבקות הטיח בהקשה, איתור התקלפות, נפיחות ('בועות') וטיח מתפורר, והבחנה בין ליקוי גמר לבעיית רטיבות.",
    uploadDate: "2026-07-19",
    durationSeconds: 41,
    topic: "tiyach",
  },
  {
    id: "EcSoHibvvAY",
    title: "בדק בית - בדיקת מסתור כביסה ומרפסת שירות: בטיחות, ניקוז וצנרת",
    description:
      "בדק בית - בדיקת מסתור הכביסה ומרפסת השירות הצמודה: בדיקות בטיחות, דוד המים, מיזוג האוויר, הניקוזים, הברזים וצנרת מכונת הכביסה, אוורור ובטיחות חשמל בסביבה לחה.",
    uploadDate: "2026-07-19",
    durationSeconds: 44,
    topic: "mistor-kvisa",
  },
  {
    id: "8freZT7q5Qc",
    title: "צילום צנרת בבדק בית - מה מסתתר מתחת לנקז במרפסת",
    description:
      "בדק בית - צילום צנרת הניקוז של המרפסת במצלמה, לאיתור שיירי חומרי בנייה בתוך הקו, מים עומדים המעידים על שיפוע לקוי וחיבורים לא תקניים.",
    uploadDate: "2026-08-21",
    durationSeconds: 29,
    topic: "nikuz",
    vertical: true,
  },
  {
    id: "JrwYTCF0aG0",
    title: "בדק בית - בדיקת אינסטלציה במצלמת אנדוסקופ לפני קבלת מפתח",
    description:
      "בדק בית לדירה חדשה - בדיקת מערכת האינסטלציה בעזרת מצלמת אנדוסקופ לאיתור חיבורים לקויים, שאריות בנייה וליקויים בצנרת לפני קבלת המפתח. רלוונטי גם לדירת יד שנייה.",
    uploadDate: "2026-07-21",
    durationSeconds: 32,
    topic: "instalatzia",
    vertical: true,
  },
  {
    id: "P2Q83xnXdwU",
    title: "בדק בית - בדיקת ישרות וגליות טיח בעזרת פלס לייזר",
    description:
      "בדק בית לדירה חדשה - בדיקת ישרות וגליות של הטיח והקירות בעזרת פלס לייזר, לאיתור סטיות ממישור שישפיעו על הריצוף, הארונות וההתקנות. רלוונטי גם לדירת יד שנייה.",
    uploadDate: "2026-07-21",
    durationSeconds: 35,
    topic: "tiyach",
    vertical: true,
  },
  {
    id: "pr6jA3X0MpQ",
    title: "בדק בית - מעקה נמוך מהנדרש: ליקוי בטיחות בגובה המעקה",
    description:
      "בדק בית - מדידת גובה מעקה ואיתור מעקה נמוך מהנדרש, ליקוי בטיחותי במיוחד במקומות ציבוריים שיש בהם גישה לילדים. בדיקת התאמה לדרישות הבטיחות ולא רק לאיכות הגמר.",
    uploadDate: "2026-09-13",
    durationSeconds: 33,
    topic: "maakot",
    vertical: true,
  },
  {
    id: "cohvNuYEUms",
    title: "בדק בית - איתור עובש ורטיבות במצלמה תרמית ובמד נקודת טל",
    description:
      "בדק בית - איתור המקור לעובש ולרטיבות במצלמה תרמית ובמד נקודת טל: זיהוי גשר תרמי בקיר, שבו בידוד לקוי גורם לעיבוי ולעובש.",
    uploadDate: "2026-09-21",
    durationSeconds: 33,
    topic: "ovesh",
    vertical: true,
    // Verified 2026-09-21: maxresdefault 404s for this upload, hqdefault serves.
    noMaxResThumb: true,
  },
]

/**
 * Thumbnail for the click-to-load facade. 480x360 - small on purpose, because a
 * page such as /videos renders 44 of these and they are decoration, not the
 * image Google indexes. The image Google indexes is videoThumbLarge.
 */
export const videoThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
/**
 * Thumbnail declared to Google (VideoObject, video sitemap, og:image).
 * Google asks for the largest available thumbnail and needs one stable URL per
 * video, so this is maxresdefault (1280x720) wherever YouTube has generated it -
 * verified per id, never assumed. Where it has not, `noMaxResThumb` sends the
 * declaration back to hqdefault (480x360), which exists for every video: a
 * smaller thumbnail costs little, a thumbnail that 404s costs the indexing.
 * The Shorts-only endpoint that would give a true 9:16 crop (oardefault) 404s on
 * half the Shorts, so it cannot be the stable URL for any of them.
 */
export const videoThumbLarge = (v: SiteVideo) =>
  v.noMaxResThumb ? videoThumb(v.id) : `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`
/** Public watch URL. */
export const videoWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`
/**
 * Player URL, used for the on-page iframe, for VideoObject.embedUrl and for
 * <video:player_loc> alike - the three have to name the same player.
 *
 * Deliberately youtube.com and not youtube-nocookie.com: Google indexes a video
 * by matching the embedded player against its own YouTube index, and the
 * privacy-enhanced domain is an alias that need not resolve to the same entity
 * for it. The cookie-free domain is the better privacy default, but it was the
 * one unverifiable link in a chain that is otherwise fully correct, so the
 * indexable domain wins here.
 */
export const videoEmbedUrl = (id: string) => `https://www.youtube.com/embed/${id}`
/**
 * `uploadDate` as a full ISO 8601 date-time carrying a timezone offset.
 *
 * Search Console reported two issues against every video: the uploadDate value
 * was not a valid date-time, and it had no timezone. Both came from emitting the
 * stored "YYYY-MM-DD" verbatim - Google wants a point in time for a video, not a
 * calendar day. The sitemap had a date-time but pinned it to +00:00, which said
 * the videos went up at 02:00 or 03:00 local.
 *
 * Midnight is the honest reading of a date-only value: the start of that day
 * where the video was filmed and published. Israel moves its clocks at 02:00, so
 * 00:00 is never inside a transition and the day's offset is unambiguous - +02:00
 * in winter, +03:00 under daylight saving. The offset is derived from the date
 * rather than hardcoded, and it is resolved in two passes because the first pass
 * has to guess an instant before it can ask what the offset at that instant was.
 */
export function videoUploadDateTime(date: string): string {
  const offsetAt = (utcMs: number): number => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jerusalem",
      timeZoneName: "longOffset",
    }).formatToParts(new Date(utcMs))
    const name = parts.find((part) => part.type === "timeZoneName")?.value ?? "GMT+00:00"
    const match = /GMT([+-])(\d{2}):(\d{2})/.exec(name)
    if (!match) return 0
    return (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]))
  }

  const utcMidnight = Date.parse(`${date}T00:00:00Z`)
  const minutes = offsetAt(utcMidnight - offsetAt(utcMidnight) * 60_000)
  const sign = minutes < 0 ? "-" : "+"
  const abs = Math.abs(minutes)
  const hh = String(Math.floor(abs / 60)).padStart(2, "0")
  const mm = String(abs % 60).padStart(2, "0")
  return `${date}T00:00:00${sign}${hh}:${mm}`
}

/** Runtime as an ISO 8601 duration ("PT41S", "PT1M16S") for VideoObject. */
export const videoDurationISO = (seconds: number) => {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `PT${m > 0 ? `${m}M` : ""}${s > 0 || m === 0 ? `${s}S` : ""}`
}

// Defects that have no footage of their own borrow videos from a closely-related
// topic, so every relevant defect page still shows real inspection video.
const relatedVideoTopics: Record<string, string[]> = {
  retivut: ["itum"], // רטיבות ⟵ סרטוני נזילות ואיטום
  ovesh: ["itum"], // עובש נובע מרטיבות/איטום
  chalonot: ["aluminium"], // חלונות ⟵ סרטוני אלומיניום
  mirpasot: ["itum"], // מרפסות ⟵ איטום מרפסת
  gagot: ["itum"], // גגות ⟵ איטום
  "mizug-avir": ["bidud-termi"], // מיזוג ⟵ סרטוני מיזוג/מצלמה תרמית
  "klim-sanitariim": ["instalatzia"], // כלים סניטריים ⟵ אינסטלציה
  mitbach: ["instalatzia"], // מטבח ⟵ אינסטלציה (מים/ניקוז)
  "dud-shemesh": ["itum", "instalatzia"], // דוד שמש ⟵ גג/איטום + אינסטלציה
  gaz: ["instalatzia"], // גז ⟵ אינסטלציה
  negarut: ["dlatot"], // נגרות ⟵ דלתות
  trisim: ["aluminium"], // תריסים ⟵ אלומיניום
  "tikrot-gevs": ["itum"], // תקרות גבס ⟵ רטיבות/איטום
  "delet-knisa": ["dlatot"], // דלת כניסה ⟵ דלתות
  biyuv: ["nikuz"], // ביוב ⟵ סרטוני ניקוז/מצלמת ביוב
  miklachon: ["instalatzia"], // מקלחון ⟵ אינסטלציה/כלים סניטריים
  "ritzuf-chutz": ["ritzuf"], // ריצוף חוץ ⟵ ריצוף
  marzevim: ["itum"], // מרזבים ⟵ איטום/גג
  "kirot-tomchim": ["sdakim"], // קירות תומכים ⟵ סדקים
  "mistor-kvisa": ["instalatzia"], // מסתור כביסה ⟵ אינסטלציה
  chanaya: ["ritzuf"], // חניה ⟵ ריצוף
}

/** Videos mapped to a given defect/service slug (with related-topic fallback). */
export function getVideosForTopic(slug: string): SiteVideo[] {
  const direct = videos.filter((v) => v.topic === slug)
  if (direct.length > 0) return direct
  const related = relatedVideoTopics[slug] ?? []
  return videos.filter((v) => related.includes(v.topic))
}

/**
 * VideoObject JSON-LD for a single video.
 *
 * Emit this ONLY on the page that renders a real player for the video - its
 * dedicated /videos/[slug] page, where the iframe is server-rendered (`eager`).
 * Google adds a video to the video index only when it finds an actual player on
 * the page that carries the markup, and it indexes each video under one URL.
 * Declaring the same VideoObject on defect, service and article pages - where
 * the player is a click-to-load facade and no iframe exists until the visitor
 * clicks - produced only "video not indexed" rows in Search Console.
 *
 * `pageUrl` anchors the entity to the video's canonical page, so the same clip
 * embedded elsewhere is not read as a separate video.
 *
 * No `contentUrl`: for a YouTube-hosted video the only address we have is the
 * watch page, while Google expects contentUrl to be the media file itself.
 * `embedUrl` alone is the correct player reference.
 */
export function videoSchema(v: SiteVideo, pageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    ...(pageUrl ? { "@id": `${pageUrl}#video`, url: pageUrl, mainEntityOfPage: pageUrl } : {}),
    name: v.title,
    description: v.description,
    thumbnailUrl: [videoThumbLarge(v)],
    uploadDate: videoUploadDateTime(v.uploadDate),
    duration: videoDurationISO(v.durationSeconds),
    embedUrl: videoEmbedUrl(v.id),
  }
}
