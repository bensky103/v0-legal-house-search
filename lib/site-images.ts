// Central metadata for non-gallery site images (brand, hero, testimonials).
// Single source of truth consumed by components, ImageObject schema, and the
// image sitemap so every image contributes to Google Image Search visibility.
// All assets are compressed WebP with SEO-friendly filenames.

import { galleryImages } from "@/lib/gallery-images"

/** Canonical production origin, used to build absolute image URLs for SEO. */
export const SITE_URL = "https://www.legalbedek.co.il"

/** Absolute URL helper for an asset path. */
export const absoluteUrl = (path: string): string =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`

export interface SiteImage {
  /** Local WebP path with SEO-friendly filename. */
  src: string
  width: number
  height: number
  /** Descriptive Hebrew alt text. */
  alt: string
  /** Caption shown in UI / used in image sitemap. */
  caption: string
  /** Page (relative path) where the image primarily appears. */
  page: string
  /** Whether this image is above the fold and should load eagerly. */
  priority?: boolean
}

export const siteImages = {
  logo: {
    src: "/images/logo-legal-bedek.webp",
    width: 848,
    height: 159,
    alt: "בדק בית Legal - מומחה מוסמך לאיתור ליקויי בנייה וחוות דעת הנדסית נגדית",
    caption: "בדק בית Legal - מומחה לאיתור ליקויי בנייה וחוות דעת נגדית",
    page: "/",
  },
  hero: {
    src: "/images/binyanim-moderniim-israel-bedek-bayit.webp",
    width: 1100,
    height: 1467,
    alt: "מגדל מגורים חדש ומודרני בישראל על רקע שמיים כחולים - בדק בית לדירה חדשה, בדיקת ליקויי בנייה ובדיקת איכות בנייה לפני מסירה מהקבלן",
    caption: "בדק בית ובדיקת ליקויי בנייה במגדלי מגורים ובדירות חדשות בכל הארץ - בדיקת איכות בנייה לפני מסירה מהקבלן",
    page: "/",
    priority: true,
  },
  reviewBenny: {
    src: "/images/bikoret-bedek-bayit-benny.webp",
    width: 1220,
    height: 1155,
    alt: "ביקורת בדק בית מלקוח מרוצה - בדיקה מקצועית ומדויקת, הקבלן תיקן את כל הליקויים שאותרו בדוח",
    caption: "ביקורת לקוח - בדיקה מקצועית ומדויקת, הקבלן תיקן את כל הליקויים",
    page: "/",
  },
  reviewMike: {
    src: "/images/bikoret-bedek-bayit-mike.webp",
    width: 1600,
    height: 720,
    alt: "ביקורת בדק בית מלקוח מרוצה - דוח מפורט וברור, ממליצים בחום לכל מי שמקבל דירה חדשה מקבלן",
    caption: "ביקורת לקוח - דוח מפורט וברור, ממליצים בחום למקבלי דירה חדשה",
    page: "/",
  },
  reviewYaakov: {
    src: "/images/bikoret-bedek-bayit-yaakov.webp",
    width: 1201,
    height: 758,
    alt: "ביקורת בדק בית מלקוח מרוצה - המלצה חמה על שירות בדק בית מקצועי ואמין",
    caption: "ביקורת לקוח - המלצה חמה על שירות בדק בית מקצועי ואמין",
    page: "/",
  },
  reviewWhatsapp: {
    src: "/images/bikoret-bedek-bayit-whatsapp.webp",
    width: 1220,
    height: 817,
    alt: "ביקורת בדק בית בוואטסאפ מלקוח מרוצה - עבודה מקצועית ומדויקת באיתור ליקויי בנייה",
    caption: "ביקורת לקוח בוואטסאפ - עבודה מקצועית ומדויקת",
    page: "/",
  },
  reviewInvestment: {
    src: "/images/bikoret-bedek-bayit-hashkaa.webp",
    width: 405,
    height: 73,
    alt: "ביקורת בדק בית מלקוח מרוצה - תודה רבה, הלקוח מעריך את ההשקעה בבדק הבית שחסך כסף וליקויים",
    caption: "ביקורת לקוח - תודה רבה, מעריך את ההשקעה בבדק הבית",
    page: "/",
  },
  reviewEilat: {
    src: "/images/bikoret-bedek-bayit-eilat-yad-shniya.webp",
    width: 1220,
    height: 410,
    alt: "ביקורת בדק בית בוואטסאפ מדוד לאחר בדק בית לדירה יד שנייה באילת - הדוח איתר ליקויים שהרוכש לא הבחין בהם בעצמו",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה יד שנייה באילת, הדוח איתר ליקויים שלא נראו לעין הרוכש",
    page: "/",
  },
  reviewTzfat: {
    src: "/images/bikoret-bedek-bayit-tzfat-dira-chadasha.webp",
    width: 1020,
    height: 902,
    alt: "ביקורת בדק בית בוואטסאפ משלמה לאחר בדק בית לדירה חדשה בצפת - דוח מקצועי עם תמחור ליקויים לפי מחירון דקל",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה חדשה בצפת, דוח מקצועי עם תמחור ליקויים לפי מחירון דקל",
    page: "/",
  },
  reviewFastReport: {
    src: "/images/bikoret-bedek-bayit-toda-bdika-mehira.webp",
    width: 1220,
    height: 510,
    alt: "ביקורת בדק בית בוואטסאפ מלקוחה דוברת רוסית - תודה על בדיקה מהירה ועל דוח שהתקבל במהירות",
    caption: "ביקורת לקוחה בוואטסאפ - תודה על בדיקה מהירה ועל קבלת הדוח במהירות",
    page: "/",
  },
  reviewChavatDaat: {
    src: "/images/bikoret-bedek-bayit-doli.webp",
    width: 1220,
    height: 715,
    alt: "ביקורת בדק בית בוואטסאפ מלקוח מרוצה - תודה על חוות דעת מעמיקה ויסודית לאיתור ליקויי בנייה",
    caption: "ביקורת לקוח בוואטסאפ - תודה על חוות דעת מעמיקה ויסודית",
    page: "/",
  },
  reviewLod: {
    src: "/images/bikoret-bedek-bayit-lod-dira-chadasha.webp",
    width: 536,
    height: 204,
    alt: "ביקורת בדק בית בוואטסאפ מחיים לאחר בדק בית לדירה חדשה בפרויקט יער ברעם בלוד - תודה על התגובה לנספח של מהנדס הקבלן",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה חדשה בפרויקט יער ברעם בלוד, תגובה לנספח של מהנדס הקבלן",
    page: "/",
  },
  reviewAshdod: {
    src: "/images/bikoret-bedek-bayit-ashdod-dira-chadasha.webp",
    width: 413,
    height: 140,
    alt: "ביקורת בדק בית בוואטסאפ מאופיר לאחר בדק בית לדירה חדשה באשדוד - הלקוח היה מרוצה מאוד מהבדיקה",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה חדשה באשדוד, לקוח מרוצה מאוד מהבדיקה",
    page: "/",
  },
  reviewBatYam: {
    src: "/images/bikoret-bedek-bayit-bat-yam-dira-chadasha.webp",
    width: 485,
    height: 108,
    alt: "ביקורת בדק בית בוואטסאפ מברוך לאחר בדק בית לדירה חדשה מקבלן בפרויקט יוספטל בבת ים - תודה על העבודה המקצועית",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה חדשה מקבלן בפרויקט יוספטל בבת ים, תודה על העבודה המקצועית",
    page: "/",
  },
  reviewEmanuel: {
    src: "/images/bikoret-bedek-bayit-emanuel-yad-shniya.webp",
    width: 286,
    height: 106,
    alt: "ביקורת בדק בית בוואטסאפ מלקוח לאחר בדק בית לדירה יד שנייה בעמנואל - תודה רבה על הבדיקה",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לדירה יד שנייה בעמנואל, תודה רבה על הבדיקה",
    page: "/",
  },
  reviewTzurYigal: {
    src: "/images/bikoret-bedek-bayit-tzur-yigal-bayit-prati.webp",
    width: 420,
    height: 104,
    alt: "ביקורת בדק בית בוואטסאפ מלקוח לאחר בדק בית לבית פרטי יד שנייה בצור יגאל - יסודיות וזריזות",
    caption: "ביקורת לקוח בוואטסאפ - בדק בית לבית פרטי יד שנייה בצור יגאל, יסודיות וזריזות",
    page: "/",
  },
} as const satisfies Record<string, SiteImage>

export const allSiteImages: SiteImage[] = Object.values(siteImages)

/** Unified shape for SEO consumers (sitemap + ImageObject schema). */
export interface SeoImage {
  loc: string // absolute image URL
  title: string
  caption: string
  width: number
  height: number
  pageUrl: string // absolute URL of the page the image appears on
}

/**
 * Every indexable image across the site, with absolute URLs, captions and
 * dimensions. Combines branding/hero/testimonial images with the full gallery
 * so a single list powers both the image sitemap and ImageObject schema.
 */
export const seoImages: SeoImage[] = [
  ...allSiteImages.map((img) => ({
    loc: absoluteUrl(img.src),
    title: img.alt,
    caption: img.caption,
    width: img.width,
    height: img.height,
    pageUrl: absoluteUrl(img.page),
  })),
  ...galleryImages.map((img) => ({
    loc: absoluteUrl(img.src),
    title: img.title,
    caption: img.caption,
    width: img.width,
    height: img.height,
    pageUrl: absoluteUrl("/gallery"),
  })),
]
