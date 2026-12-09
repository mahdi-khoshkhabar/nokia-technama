
export type Confidence = 'high' | 'medium' | 'low' | 'unverified';

export type SourceType =
  | 'official'      // سایت یا بیانیه رسمی شرکت
  | 'financial'     // گزارش سالانه و فایلینگ
  | 'academic'      // کتاب و مقاله دانشگاهی
  | 'press'         // رسانه معتبر
  | 'reference'     // دانشنامه و پایگاه مشخصات
  | 'company-claim' // ادعا یا پیش‌بینی خود شرکت
  | 'technama';     // محتوای مستند تک‌نما

export type EraId =
  | 'paper' | 'conglomerate' | 'signal' | 'golden-age'
  | 'breaking-point' | 'separation' | 'network';

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  type: SourceType;
  accessedAt: string; // YYYY-MM-DD
  note?: string;
}

export interface Era {
  id: EraId;
  order: number;
  title: string;
  subtitle: string;
  range: [number, number | 'now'];
  palette: { base: string; accent: string };
}

export interface TimelineEvent {
  id: string;
  date: string;          // '1991-07-01' یا '1992-11' یا '1967'
  era: EraId;
  title: string;
  summary: string;       // یک جمله، حداکثر ۱۶۰ کاراکتر
  body?: string;         // توضیح کامل
  whyItMatters?: string; // بخش «چرا مهم است؟»
  people?: string[];     // Person.id
  products?: string[];   // Product.id
  sourceIds: string[];
  confidence: Confidence;
  sensitive?: boolean;   // روایت محتاطانه، بدون انیمیشن دراماتیک
  editorNote?: string;   // یادداشت داخلی، نمایش داده نمی‌شود
}

export interface MetricPoint {
  year: number;
  value: number;
  unit: 'EUR_bn' | 'USD_bn' | 'EUR_m' | 'percent' | 'people';
  label?: string;
  sourceIds: string[];
  confidence: Confidence;
  isForecast?: boolean;
}

export interface VideoChapter {
  id: string;
  era: EraId;
  start: string; // 'mm:ss'
  end: string;
  title: string;
  extraEventIds: string[];
}

// ——— افزوده‌ی مرحله ۳ ———
export interface ChapterContent {
  era: EraId;
  kicker: string;          // یک خط بالای عنوان
  lede: string;            // پاراگراف آغازین
  body: string[];          // بندهای اصلی روایت
  whyItMatters: string;    // «چرا این فصل مهم است؟»
  notInVideo: {            // «چیزی که در ویدیو نگفتیم»
    title: string;
    text: string;
    sourceIds: string[];
  }[];
  peopleIds: string[];
  productIds: string[];
  metricId?: string;       // نمودار این فصل (از metrics.ts)
  sourceIds: string[];
}

// ——— مرحله ۵ (سیلوئت نهایی از اصلاحات گروه ۱) ———
export type Silhouette =
  | 'carphone'
  | 'brick'
  | 'candybar'
  | 'communicator'
  | 'slider'
  | 'banana'
  | 'ngage'
  | 'touch'
  | 'flip-phone'
  | 'qwerty-bar'
  | 'tablet'
  | 'rotator'
  | 'n9-slab'
  | 'lumia-800';
/** نوع حرکت امضایی هر مدل در صفحه‌ی محصول */
export type ProductMotion =
  | 'slide-two-way' // N95: بالا کشو و پایین کشو
  | 'flip-open'     // Communicator: باز شدن صدفی
  | 'slide-cover'   // 8110: سر خوردن درپوش
  | 'snake'         // 3310/3210: اجرای پیکسلی Snake
  | 'aperture'      // 808 PureView / 7650: باز شدن دیافراگم
  | 'pulse';        // پیش‌فرض: پالس ساده‌ی سیگنال

export interface Product {
  id: string;
  model: string;
  year: number;
  era: EraId;
  family: 'mobira' | 'classic' | 'communicator' | 'nseries'
        | 'lumia' | 'symbian' | 'meego' | 'hmd' | 'other';
  os?: string;
  tagline: string;
  significance: string;
  specs?: Record<string, string>;
  /** جدید در مرحله ۵ */
  silhouette: Silhouette;
  motion: ProductMotion;
  unitsSold?: { value: string; sourceIds: string[] };
  /** عکس واقعی دارای مجوز؛ ساختار کامل LicensedImage (مرحله ۶) */
  image?: LicensedImage;
  sourceIds: string[];
  confidence: Confidence;
}

// ——— مرحله ۶ ———
/** رابطه‌ی یک فرد با یک محصول یا رویداد، برای گراف اتصال */
export interface PersonLink {
  /** چه چیزی را به چه چیزی وصل می‌کنیم */
  kind: 'product' | 'event';
  targetId: string;
  /** یک جمله: این فرد چه نسبتی با آن دارد */
  relation: string;
  sourceIds: string[];
  confidence: Confidence;
}

export interface PersonDecision {
  title: string;
  year: string;
  /** پیامدی که آن تصمیم داشت، یک جمله */
  outcome: string;
  sourceIds: string[];
  confidence: Confidence;
}

export interface PersonQuote {
  text: string;
  /** متن اصلی غیرفارسی، برای tooltip */
  original?: string;
  context: string;
  sourceIds: string[];
  confidence: Confidence;
}

export interface Person {
  id: string;
  name: string;
  nameFa: string;
  role: string;
  roleFa: string;
  tenure?: [string, string | 'now'];
  era: EraId[];
  summary: string;
  decisions: PersonDecision[];
  impact: string;
  quotes?: PersonQuote[];
  links: PersonLink[];
  /** رکورد حساس: بدون انیمیشن دراماتیک و بدون جزئیات غیرضروری */
  sensitive?: boolean;
  /** آنچه هنوز نمی‌دانیم — در UI به کاربر نشان داده می‌شود */
  openQuestions?: string[];
  portrait?: LicensedImage;
  sourceIds: string[];
  confidence: Confidence;
  editorNote?: string;
}
export type ImageLicense =
  | 'CC0' | 'CC-BY-2.0' | 'CC-BY-3.0' | 'CC-BY-4.0'
  | 'CC-BY-SA-2.0' | 'CC-BY-SA-3.0' | 'CC-BY-SA-4.0'
  | 'public-domain'
  | 'technama-original';

export interface LicensedImage {
  /** URL مستقیم فایل */
  src: string;
  /** صفحه‌ی توضیحات فایل در Wikimedia Commons یا مرجع */
  sourcePage: string;
  /** نام عکاس یا پدیدآورنده، دقیقاً همان‌طور که در صفحه‌ی فایل آمده */
  author: string;
  license: ImageLicense;
  alt: string;
  /** تاریخ بررسی مجوز */
  verifiedAt: string;
  /** ابعاد ذاتی تصویر برای جلوگیری از پرش چیدمان */
  width?: number;
  height?: number;
}

// ——— مرحله ۷ ———
export type MetricRenderer = 'slope' | 'h-bars' | 'stat-cards';

export interface MetricSeries {
  id: string;
  title: string;
  /** نوع رندر — تعیین می‌کند با کم‌داده هم صادقانه دیده شود */
  renderer: MetricRenderer;
  /** اگر سری چند دوره را پوشش می‌دهد، اولی برای فیلتر صفحه /data */
  era?: EraId;
  points: MetricPoint[];
  caveat?: string;
  /** چرا این نمودار مهم است؟ یک جمله */
  takeaway: string;
}
