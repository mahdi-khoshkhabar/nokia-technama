
export interface ImageSlot {
  /** کدام رکورد را پر می‌کند */
  targetKind: 'product' | 'person';
  targetId: string;
  priority: 1 | 2 | 3;
  /** دسته‌ای که در Wikimedia Commons باید باز شود */
  commonsCategory: string;
  /** alt فارسی از قبل نوشته شده تا موقع پرکردن عجله نشود */
  alt: string;
  /** کادر مطلوب تصویر */
  preferredCrop: 'square' | 'portrait';
  /** یادداشت انتخاب: چه عکسی مناسب است و چه عکسی نه */
  selectionNote: string;
  /** تا پر شدن، هر پنج فیلد زیر خالی می‌مانند */
  filled: false;
}

export const imageSlots: ImageSlot[] = [
  {
    targetKind: 'product', targetId: 'nokia-3310', priority: 1,
    commonsCategory: 'Category:Nokia 3310',
    alt: 'گوشی Nokia 3310 از نمای جلو، با صفحه‌کلید عددی و نمایشگر مونوکروم',
    preferredCrop: 'portrait',
    selectionNote:
      'نمای جلوی کامل روی پس‌زمینه ساده. عکس‌های «3310 در دست» یا میم‌های اینترنتی را رد کنید؛ ' +
      'مدل بازسازی‌شده ۲۰۱۷ با رنگ‌های روشن را با نسخه اصلی اشتباه نگیرید.',
    filled: false,
  },
  {
    targetKind: 'product', targetId: 'nokia-1011', priority: 1,
    commonsCategory: 'Category:Nokia 1011',
    alt: 'گوشی Nokia 1011 با بدنه آجری و آنتن بیرونی، اولین گوشی GSM تجاری نوکیا',
    preferredCrop: 'portrait',
    selectionNote:
      'آنتن بیرونی باید در کادر باشد چون بخشی از هویت بصری این نسل است. ' +
      'عکس موزه‌ای با زمینه تیره بهتر از عکس روی میز است.',
    filled: false,
  },
  {
    targetKind: 'product', targetId: 'nokia-808-pureview', priority: 1,
    commonsCategory: 'Category:Nokia 808 PureView',
    alt: 'گوشی Nokia 808 PureView از نمای پشت، با برجستگی دوربین ۴۱ مگاپیکسلی',
    preferredCrop: 'portrait',
    selectionNote:
      'نمای پشت مهم‌تر از نمای جلوست چون کل روایت این مدل درباره دوربین است. ' +
      'ترجیحاً عکسی که ماژول دوربین واضح دیده شود.',
    filled: false,
  },
  {
    targetKind: 'product', targetId: 'nokia-n95', priority: 2,
    commonsCategory: 'Category:Nokia N95',
    alt: 'گوشی Nokia N95 در حالت باز، با کشوی دوطرفه و نمایشگر رنگی',
    preferredCrop: 'portrait',
    selectionNote:
      'اگر عکسی در حالت کشوی باز پیدا شد، آن را ترجیح دهید؛ حالت بسته این مدل را از بقیه متمایز نمی‌کند.',
    filled: false,
  },
  {
    targetKind: 'product', targetId: 'nokia-9000-communicator', priority: 2,
    commonsCategory: 'Category:Nokia 9000 Communicator',
    alt: 'گوشی Nokia 9000 Communicator در حالت باز، با صفحه‌کلید کامل و نمایشگر افقی',
    preferredCrop: 'square',
    selectionNote:
      'فقط عکس حالت باز. حالت بسته شبیه یک گوشی آجری معمولی است و کل نکته‌ی این مدل را از بین می‌برد.',
    filled: false,
  },
  {
    targetKind: 'product', targetId: 'mobira-senator', priority: 3,
    commonsCategory: 'Category:Mobira phones',
    alt: 'تلفن خودرویی Mobira Senator با جعبه اصلی و گوشی دسته‌دار',
    preferredCrop: 'square',
    selectionNote:
      'اگر عکس کل مجموعه (جعبه + گوشی) پیدا شد، بهتر از عکس فقط گوشی است؛ ' +
      'حجم دستگاه بخشی از روایت «۱۰ کیلوگرم» است.',
    filled: false,
  },
];
