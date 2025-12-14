// data.js — فایل داده محصولات
// شامل فهرست محصولات با تصاویر محلی در assets/images/
// متن‌ها و altها به فارسی هستند.
// برای افزودن/ویرایش محصول، این آرایه را تغییر دهید.

const PRODUCTS = [
  {
    id: 101,
    name: "رز نوآر — Eau de Parfum",
    sku: "AT-101",
    category: "floral",
    price: 420000,
    short: "نت‌های رز، یاس و وانیل؛ شیشهٔ شفاف با جلوهٔ نئونی",
    long: "رز نوآر عطری لوکس و ماندگار با الهام از باغ‌های شرقی. طراحی شیشه با انعکاس نئون برای جلوه‌ای مدرن.",
    images: [
      "assets/images/perfume-1.svg",
      "assets/images/perfume-2.svg",
      "assets/images/perfume-3.svg"
    ],
    alt: "عکس شیشه عطر رز نوآر"
  },
  {
    id: 102,
    name: "شاه‌درخت — Woody Intense",
    sku: "AT-102",
    category: "woody",
    price: 520000,
    short: "نت‌های چوبی، خس خس و مشک؛ مناسب شب",
    long: "شاه‌درخت ترکیبی از گرمای چوب و ادویه است که حس اعتماد و قدرت را منتقل می‌کند.",
    images: [
      "assets/images/perfume-3.svg",
      "assets/images/perfume-6.svg",
      "assets/images/perfume-5.svg"
    ],
    alt: "عکس شیشه عطر شاه‌درخت"
  },
  {
    id: 103,
    name: "مرکبات نئونی — Citrus Glow",
    sku: "AT-103",
    category: "fresh",
    price: 320000,
    short: "خنک و انرژی‌بخش با نت‌های مرکباتی",
    long: "مرکبات نئونی ترکیبی شادی‌آور و تازه است که برای روزهای پرفشار شهری مناسب است.",
    images: [
      "assets/images/perfume-4.svg",
      "assets/images/perfume-5.svg",
      "assets/images/perfume-1.svg"
    ],
    alt: "عکس شیشه عطر مرکبات نئونی"
  },
  {
    id: 104,
    name: "جاسمین سلطنتی — Jasmine Royale",
    sku: "AT-104",
    category: "floral",
    price: 380000,
    short: "نت‌های یاس و گل‌های سفید؛ لطیف و ماندگار",
    long: "جاسمین سلطنتی عطری ملایم و در عین حال پیچیده است که برای مناسبت‌های رسمی عالیست.",
    images: [
      "assets/images/perfume-5.svg",
      "assets/images/perfume-2.svg",
      "assets/images/perfume-4.svg"
    ],
    alt: "عکس شیشه عطر جاسمین سلطنتی"
  },
  {
    id: 105,
    name: "مشک شب — Oriental Wood",
    sku: "AT-105",
    category: "oriental",
    price: 560000,
    short: "ترکیبی از وانیل، ادویه و چوب؛ گرم و پیچیده",
    long: "مشک شب از بهترین نت‌های شرقی ساخته شده و برای ایجاد حضور تاثیرگذار طراحی شده است.",
    images: [
      "assets/images/perfume-6.svg",
      "assets/images/perfume-3.svg",
      "assets/images/perfume-2.svg"
    ],
    alt: "عکس شیشه عطر مشک شب"
  }
];
