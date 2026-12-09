import type { Person } from './types';

export const people: Person[] = [
  {
    id: 'fredrik-idestam',
    name: 'Fredrik Idestam',
    nameFa: 'فردریک ایدستام',
    role: 'Founder',
    roleFa: 'بنیان‌گذار',
    era: ['paper'],
    summary:
      'مهندس معدنی که در ۱۸۶۵ کارخانه‌ی خمیر کاغذ را راه انداخت و با ساخت کارخانه‌ی دوم کنار رود Nokianvirta، نامی را انتخاب کرد که ۱۶۰ سال بعد هنوز روی تجهیزات شبکه‌ی جهان است.',
    decisions: [
      {
        title: 'تأسیس کارخانه خمیر کاغذ',
        year: '۱۸۶۵',
        outcome: 'نقطه صفر شرکتی که بعدها سه بار کسب‌وکار اصلی‌اش را عوض کرد.',
        sourceIds: ['wiki-nokia', 'wiki-history'],
        confidence: 'medium',
      },
    ],
    impact:
      'ایدستام یک شرکت مخابراتی نساخت؛ یک شرکت صنعتی ساخت. اهمیتش در این است که سازمانی بنا کرد که توانست بارها خودش را بازتعریف کند.',
    links: [
      {
        kind: 'event',
        targetId: 'founding-1865',
        relation: 'بنیان‌گذار این رویداد',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    openQuestions: [
      'سال تولد و درگذشت با منبع اولیه تأیید نشده است.',
      'نقش دقیق او در سال‌های پایانی شرکت ثبت نشده است.',
    ],
    portrait: {
      src: '/images/people/fredrik-idestam.png',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Fredrik_Idestam.png',
      author: 'Gösta Florman',
      license: 'public-domain',
      alt: 'پرتره‌ی عکسی فردریک ایدستام، بنیان‌گذار نوکیا',
      verifiedAt: '2026-12-09',
      width: 200,
      height: 285,
    },
    sourceIds: ['wiki-nokia', 'wiki-history'],
    confidence: 'medium',
  },

  {
    id: 'leo-mechelin',
    name: 'Leo Mechelin',
    nameFa: 'لئو مکلین',
    role: 'Partner',
    roleFa: 'شریک و سیاست‌مدار',
    era: ['paper'],
    summary:
      'سیاست‌مدار و حقوق‌دان فنلاندی که در سال‌های اولیه در کنار ایدستام در شکل‌گیری شرکت نقش داشت.',
    decisions: [],
    impact:
      'حضور او نشان می‌دهد نوکیای اولیه فقط یک کارخانه نبود؛ بخشی از شبکه‌ی اقتصادی و سیاسی فنلاندِ در حال شکل‌گیری بود.',
    links: [
      {
        kind: 'event',
        targetId: 'founding-1865',
        relation: 'از چهره‌های دوره‌ی تأسیس',
        sourceIds: ['wiki-history'],
        confidence: 'low',
      },
    ],
    openQuestions: [
      'نقش دقیق و سمت رسمی او در شرکت با منبع تأیید نشده است.',
      'سال ورود و خروجش از شرکت ثبت نشده است.',
    ],
    portrait: {
      src: '/images/people/leo-mechelin.png',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Leo_Mechelin_(cropped).png',
      author: 'Unknown author',
      license: 'public-domain',
      alt: 'پرتره‌ی عکسی لئو مکلین، شریک و سیاست‌مدار فنلاندی',
      verifiedAt: '2026-12-09',
      width: 225,
      height: 300,
    },
    sourceIds: ['wiki-history'],
    confidence: 'low',
    editorNote: 'تا تأیید نقش دقیق، از توصیف کلی «شریک» فراتر نرویم.',
  },

  {
    id: 'eduard-polon',
    name: 'Eduard Polón',
    nameFa: 'ادوارد پولون',
    role: 'Industrialist',
    roleFa: 'صنعت‌گر',
    era: ['paper'],
    summary:
      'چهره‌ی کلیدی در پیوند خوردن Nokia Ab با کارخانه‌ی لاستیک و کارخانه‌ی کابل فنلاند؛ ساختاری که در ۱۹۲۲ شکل گرفت و در ۱۹۶۷ به ادغام رسمی رسید.',
    decisions: [
      {
        title: 'قرار گرفتن سه شرکت زیر کنترل مشترک',
        year: '۱۹۲۲',
        outcome: 'مسیر سه صنعت جدا یکی شد و پایه‌ی کنگلومرای بعدی گذاشته شد.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    impact:
      'بدون این پیوند، بخش کابل هیچ‌وقت کنار بخش الکترونیک قرار نمی‌گرفت؛ همان بخشی که در دهه ۸۰ کل شرکت را عوض کرد.',
    links: [
      {
        kind: 'event',
        targetId: 'three-companies-1922',
        relation: 'نقش محوری در این رویداد',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    openQuestions: ['جزئیات سازوکار مالکیت در ۱۹۲۲ تأیید نشده است.'],
    portrait: {
      src: '/images/people/eduard-polon.png',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Eduard_Polon_Siperiassa.png',
      author: 'Historian professori',
      license: 'CC-BY-SA-3.0',
      alt: 'عکس ادوارد پولون در سال ۱۹۱۶، هنگام تبعید به سیبری',
      verifiedAt: '2026-12-09',
      width: 244,
      height: 292,
    },
    sourceIds: ['wiki-nokia'],
    confidence: 'medium',
  },

  {
    id: 'kari-kairamo',
    name: 'Kari Kairamo',
    nameFa: 'کاری کایرامو',
    role: 'CEO 1977–1988',
    roleFa: 'مدیرعامل ۱۹۷۷ تا ۱۹۸۸',
    tenure: ['1977', '1988'],
    era: ['conglomerate', 'signal'],
    summary:
      'مدیرعاملی که نوکیا را از یک شرکت عمدتاً فنلاندی به یک بازیگر بین‌المللی تبدیل کرد. دوره‌ی او دوره‌ی خریدهای پیاپی و ورود جدی به الکترونیک بود.',
    decisions: [
      {
        title: 'راهبرد بین‌المللی‌سازی و خریدهای پیاپی',
        year: '۱۹۷۷ به بعد',
        outcome: 'نوکیا وارد بازارهای اروپایی شد و سبد محصولاتش را گسترش داد.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
      {
        title: 'سرمایه‌گذاری مشترک Mobira با Salora',
        year: '۱۹۷۹',
        outcome: 'پایه‌ی کسب‌وکار موبایل نوکیا گذاشته شد.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
      {
        title: 'خرید Salora، Luxor و Oceanic',
        year: '۱۹۸۴ تا ۱۹۸۷',
        outcome: 'نوکیا به یکی از بزرگ‌ترین تولیدکنندگان تلویزیون اروپا تبدیل شد.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    impact:
      'کایرامو شرط را روی الکترونیک بست، در حالی که سودآورترین بخش‌های شرکت هنوز کاغذ و لاستیک و کابل بودند. تقریباً همه‌ی آنچه در دهه ۹۰ اتفاق افتاد، روی زیرساختی ساخته شد که در دوره‌ی او فراهم شد.',
    quotes: [],
    links: [
      { kind: 'event', targetId: 'kairamo-ceo-1977', relation: 'آغاز دوره‌ی مدیریت او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'mobira-1979', relation: 'تصمیم دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'acquisitions-1984-1987', relation: 'راهبرد خرید در دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'product', targetId: 'mobira-senator', relation: 'محصول دوره‌ی مدیریت او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'kairamo-death-1988', relation: 'پایان دوره', sourceIds: ['wiki-nokia'], confidence: 'medium' },
    ],
    sensitive: true,
    openQuestions: [
      'منبع دومِ مستقل برای جزئیات خریدهای ۱۹۸۴ تا ۱۹۸۷ هنوز ثبت نشده است.',
    ],
    portrait: {
      src: '/images/people/kari-kairamo.jpg',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Kari-Kairamo-1976.jpg',
      author: 'Kuvasiskot',
      license: 'CC-BY-4.0',
      alt: 'عکس کاری کایرامو، مدیرعامل نوکیا، در سال ۱۹۷۶',
      verifiedAt: '2026-12-09',
      width: 960,
      height: 1318,
    },
    sourceIds: ['wiki-nokia'],
    confidence: 'medium',
    editorNote:
      'رکورد حساس. در روایت پایان دوره، فقط به «درگذشت در ۱۱ دسامبر ۱۹۸۸ در دوره‌ای پرفشار» بسنده می‌کنیم؛ بدون ذکر روش، بدون جزئیات، بدون افکت بصری.',
  },

  {
    id: 'jorma-ollila',
    name: 'Jorma Ollila',
    nameFa: 'یورما اولیلا',
    role: 'CEO 1992–2006, Chairman 1999–2012',
    roleFa: 'مدیرعامل ۱۹۹۲ تا ۲۰۰۶، رئیس هیئت‌مدیره ۱۹۹۹ تا ۲۰۱۲',
    tenure: ['1992', '2006'],
    era: ['golden-age'],
    summary:
      'مدیرعاملی که تصمیم گرفت نوکیا فقط یک چیز باشد: شرکت مخابراتی. کاغذ، لاستیک، کابل و تلویزیون کنار گذاشته شدند و همه‌ی وزن شرکت روی موبایل رفت.',
    decisions: [
      {
        title: 'تمرکز کامل بر مخابرات',
        year: '۱۹۹۲',
        outcome: 'واگذاری تدریجی بقیه‌ی کسب‌وکارها و تبدیل نوکیا به یک شرکت تک‌محور.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
      {
        title: 'عرضه‌ی Nokia 1011',
        year: '۱۹۹۲',
        outcome: 'اولین گوشی GSM تجاری نوکیا، کمتر از ۱۷ ماه بعد از اولین تماس GSM جهان.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    impact:
      'در دوره‌ی او گردش مالی از حدود ۶٫۵ میلیارد یورو در ۱۹۹۶ به حدود ۳۱ میلیارد یورو در ۲۰۰۱ رسید و نوکیا در ۱۹۹۸ از Motorola عبور کرد. همین تمرکز، هم بزرگ‌ترین قدرت و هم بزرگ‌ترین ریسک شرکت شد.',
    quotes: [],
    links: [
      { kind: 'event', targetId: 'ollila-ceo-1992', relation: 'آغاز دوره‌ی مدیریت او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'passes-motorola-1998', relation: 'دستاورد دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'finland-economy-2000', relation: 'اوج وزن شرکت در دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'product', targetId: 'nokia-1011', relation: 'عرضه در سال آغاز مدیریت او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'product', targetId: 'nokia-3310', relation: 'محصول شاخص دوره‌ی او', sourceIds: ['wiki-3310'], confidence: 'high' },
    ],
    openQuestions: [
      'نقل‌قول اولیه‌ای از او هنوز با منبع قابل استناد پیدا نشده است.',
    ],
    portrait: {
      src: '/images/people/jorma-ollila.jpg',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Jorma_Ollila_2013.jpg',
      author: 'Soppakanuuna',
      license: 'CC-BY-SA-3.0',
      alt: 'عکس یورما اولیلا، مدیرعامل پیشین نوکیا، در سال ۲۰۱۳',
      verifiedAt: '2026-12-09',
      width: 960,
      height: 1179,
    },
    sourceIds: ['wiki-nokia', 'wiki-ollila'],
    confidence: 'medium',
  },

  {
    id: 'olli-pekka-kallasvuo',
    name: 'Olli-Pekka Kallasvuo',
    nameFa: 'اولی‌پکا کالاسوو',
    role: 'President and CEO (2006–2010)',
    roleFa: 'رئیس و مدیرعامل (۲۰۰۶ تا ۲۰۱۰)',
    tenure: ['2006', '2010'],
    era: ['breaking-point'],
    summary:
      'مدیرعامل نوکیا در سال‌هایی که بازار از دکمه به صفحه‌ی لمسی و از منو به اکوسیستم اپ کوچ کرد. دوره‌ی او با جایگزینی در سپتامبر ۲۰۱۰ پایان یافت.',
    decisions: [],
    impact:
      'ارزیابی دوره‌ی او بدون منبع اولیه ممکن نیست و این سایت ترجیح می‌دهد قضاوت نکند تا سند برسد.',
    links: [
      {
        kind: 'event',
        targetId: 'elop-ceo-2010',
        relation: 'پایان دوره‌ی مدیریت او',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    openQuestions: [
      'تصمیم‌های کلیدی دوره‌ی او هنوز با منبع ثبت نشده‌اند.',
    ],
    portrait: {
      src: '/images/people/olli-pekka-kallasvuo.jpg',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Olli-Pekka_Kallasvuo.jpg',
      author: 'Soppakanuuna',
      license: 'CC-BY-SA-3.0',
      alt: 'عکس اولی‌پکا کالاسوو، مدیرعامل پیشین نوکیا، در سال ۲۰۱۱',
      verifiedAt: '2026-12-09',
      width: 960,
      height: 1212,
    },
    sourceIds: ['wiki-nokia', 'wiki-kallasvuo'],
    confidence: 'medium',
    editorNote:
      'سال شروع با منبع تأیید شد: رئیس و مدیرعامل از ۱ ژوئن ۲۰۰۶. تا ثبت منبع برای تصمیم‌ها، هیچ تصمیمی به او نسبت داده نمی‌شود.',
  },

  {
    id: 'stephen-elop',
    name: 'Stephen Elop',
    nameFa: 'استیون ایلاپ',
    role: 'CEO from September 2010',
    roleFa: 'مدیرعامل از سپتامبر ۲۰۱۰',
    tenure: ['2010-09', '2014'],
    era: ['breaking-point', 'separation'],
    summary:
      'اولین مدیرعامل غیرفنلاندی تاریخ نوکیا. در دوره‌ی او شرکت Windows Phone را به‌عنوان پلتفرم اصلی انتخاب کرد و در نهایت بخش گوشی به مایکروسافت منتقل شد.',
    decisions: [
      {
        title: 'مشارکت راهبردی با مایکروسافت',
        year: '۲۰۱۱',
        outcome:
          'Windows Phone پلتفرم اصلی گوشی‌های هوشمند نوکیا شد و Symbian و MeeGo کنار گذاشته شدند.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
      {
        title: 'اعلام انتقال بخش Devices & Services',
        year: '۲۰۱۳',
        outcome: 'کسب‌وکار گوشی از بدنه‌ی Nokia Corporation جدا شد.',
        sourceIds: ['wiki-nokia'],
        confidence: 'medium',
      },
    ],
    impact:
      'دوره‌ی او پرمناقشه‌ترین دوره‌ی تاریخ نوکیاست. این سایت روایت تک‌علتی ارائه نمی‌دهد: انتخاب پلتفرم یکی از عوامل بود، در کنار نرم‌افزار قدیمی، تأخیر در تصمیم‌ها و تغییر کل قواعد بازار.',
    quotes: [
      {
        text: 'نوکیا، سکوی ما در حال سوختن است.',
        original: 'Nokia, our platform is burning.',
        context: 'از یادداشت داخلی «سکوی در حال سوختن» به کارکنان، فوریه ۲۰۱۱',
        sourceIds: ['engadget-elop-memo-2011'],
        confidence: 'medium',
      },
    ],
    links: [
      { kind: 'event', targetId: 'elop-ceo-2010', relation: 'آغاز دوره‌ی مدیریت او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'microsoft-partnership-2011', relation: 'تصمیم محوری دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'crisis-2012', relation: 'بحران در دوره‌ی او', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'event', targetId: 'microsoft-deal-closed-2014', relation: 'پایان دوره', sourceIds: ['wiki-nokia'], confidence: 'medium' },
      { kind: 'product', targetId: 'nokia-lumia-800', relation: 'اولین محصول راهبرد Windows Phone', sourceIds: ['gsmarena-nokia'], confidence: 'unverified' },
    ],
    openQuestions: [],
    portrait: {
      src: '/images/people/stephen-elop.jpg',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Stephen_Elop_faceshot.png',
      author: 'Luca Sartoni',
      license: 'CC-BY-SA-2.0',
      alt: 'عکس چهره‌ی استیون ایلاپ، مدیرعامل پیشین نوکیا',
      verifiedAt: '2026-12-09',
      width: 1280,
      height: 1459,
    },
    sourceIds: ['wiki-nokia', 'engadget-elop-memo-2011'],
    confidence: 'medium',
    editorNote:
      'نقل‌قول یادداشت ۲۰۱۱ فقط از متن کامل منتشرشده‌ی یادداشت (Engadget) گرفته شده است؛ بازنویسی از روی حافظه ممنوع.',
  },

  {
    id: 'risto-siilasmaa',
    name: 'Risto Siilasmaa',
    nameFa: 'ریستو سیلاسما',
    role: 'Chairman 2012–2020; interim CEO 2013–2014',
    roleFa: 'رئیس هیئت‌مدیره ۲۰۱۲ تا ۲۰۲۰؛ مدیرعامل موقت ۲۰۱۳ تا ۲۰۱۴',
    tenure: ['2012', '2020'],
    era: ['separation', 'network'],
    summary:
      'چهره‌ای که در دوره‌ی جدایی بخش گوشی و بازتعریف شرکت در هیئت‌مدیره نقش داشت. او از ۲۰۱۲ تا ۲۰۲۰ رئیس هیئت‌مدیره بود و از سپتامبر ۲۰۱۳ تا آوریل ۲۰۱۴، هم‌زمان مدیرعامل موقت شرکت هم بود.',
    decisions: [
      {
        title: 'مدیرعامل موقت در دوره‌ی تکمیل معامله‌ی مایکروسافت',
        year: '۲۰۱۳',
        outcome:
          'پس از کناره‌گیری ایلاپ در سپتامبر ۲۰۱۳ مدیریت اجرایی را موقتاً بر عهده گرفت تا معامله در آوریل ۲۰۱۴ بسته شد و راجیو سوری مدیرعامل دائم شد.',
        sourceIds: ['wiki-siilasmaa'],
        confidence: 'medium',
      },
    ],
    impact:
      'به‌عنوان رئیس هیئت‌مدیره و مدیرعامل موقت، دوره‌ی جدایی بخش گوشی و بازتعریف نوکیا به‌عنوان شرکت زیرساخت شبکه زیر نظر او طی شد.',
    links: [],
    openQuestions: [],
    portrait: {
      src: '/images/people/risto-siilasmaa.jpg',
      sourcePage: 'https://commons.wikimedia.org/wiki/File:Risto_Siilasmaa.jpg',
      author: 'Soppakanuuna',
      license: 'CC-BY-SA-4.0',
      alt: 'عکس ریستو سیلاسما، رئیس پیشین هیئت‌مدیره‌ی نوکیا، در سال ۲۰۱۶',
      verifiedAt: '2026-12-09',
      width: 960,
      height: 1265,
    },
    sourceIds: ['wiki-siilasmaa'],
    confidence: 'medium',
    editorNote:
      'سال‌های ریاست و دوره‌ی مدیرعاملی موقت با منبع تأیید شد (مرحله‌ی ساخت، دسامبر ۲۰۲۶).',
  },

  {
    id: 'justin-hotard',
    name: 'Justin Hotard',
    nameFa: 'جاستین هوتارد',
    role: 'President and CEO',
    roleFa: 'رئیس و مدیرعامل',
    tenure: ['2025-04', 'now'],
    era: ['network'],
    summary:
      'مدیرعامل فعلی نوکیا در دوره‌ای که شرکت روی زیرساخت شبکه، مراکز داده و ارتباطات عصر هوش مصنوعی متمرکز است. او از ۱ آوریل ۲۰۲۵ جانشین پکا لوندمارک شد.',
    decisions: [],
    impact:
      'ارزیابی دوره‌ی او زودهنگام است. این فصل با داده‌ی مالی روایت می‌شود، نه با قضاوت درباره‌ی مدیریت.',
    links: [
      {
        kind: 'event',
        targetId: 'nokia-today-2025',
        relation: 'دوره‌ی مدیریت فعلی',
        sourceIds: ['nokia-com', 'nokia-release-2025-hotard'],
        confidence: 'medium',
      },
    ],
    openQuestions: [],
    sourceIds: ['nokia-com', 'nokia-release-2025-hotard'],
    confidence: 'medium',
    editorNote:
      'تاریخ شروع با بیانیه‌ی رسمی نوکیا تأیید شد: رئیس و مدیرعامل از ۱ آوریل ۲۰۲۵، جانشین پکا لوندمارک.',
  },
];

export const personById = (id: string) => people.find((p) => p.id === id);
