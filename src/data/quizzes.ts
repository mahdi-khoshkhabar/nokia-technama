import type { EraId } from './types';

export interface QuizOption {
  text: string;
  correct: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  /** توضیح پاسخ، همیشه با اشاره به محل جواب در سایت */
  explain: string;
  /** کجای سایت جواب هست */
  href: string;
  hrefLabel: string;
  sourceIds: string[];
}

export const quizzes: Record<EraId, QuizQuestion[]> = {
  paper: [
    {
      id: 'q-paper-1',
      question: 'نوکیا کارش را با ساخت چه چیزی شروع کرد؟',
      options: [
        { text: 'تلفن همراه', correct: false },
        { text: 'کاغذ', correct: true },
        { text: 'تجهیزات رادیویی', correct: false },
        { text: 'تلویزیون', correct: false },
      ],
      explain: 'نوکیا در ۱۸۶۵ به‌عنوان یک کارخانه‌ی خمیر کاغذ تأسیس شد؛ یک شرکت صنعتی بود که بعدها مخابراتی شد.',
      href: '/chapter/paper',
      hrefLabel: 'فصل کاغذ، لاستیک، کابل',
      sourceIds: ['wiki-nokia', 'wiki-history'],
    },
    {
      id: 'q-paper-2',
      question: 'نام «Nokia» از کجا آمد؟',
      options: [
        { text: 'نام بنیان‌گذار', correct: false },
        { text: 'یک کلمه فنلاندی به معنی سیگنال', correct: false },
        { text: 'نام رود و محل کارخانه دوم', correct: true },
        { text: 'نام یک شهر در سوئد', correct: false },
      ],
      explain: 'نام شرکت از رود Nokianvirta و محل کارخانه‌ی دوم گرفته شده است.',
      href: '/chapter/paper',
      hrefLabel: 'بخش «اسم نوکیا از کجا آمد؟»',
      sourceIds: ['wiki-history'],
    },
    {
      id: 'q-paper-3',
      question: 'در ۱۹۲۲ چه اتفاقی افتاد؟',
      options: [
        { text: 'اولین گوشی ساخته شد', correct: false },
        { text: 'سه شرکت زیر کنترل مشترک قرار گرفتند', correct: true },
        { text: 'شرکت ورشکست شد', correct: false },
        { text: 'نوکیا وارد بورس شد', correct: false },
      ],
      explain: 'Nokia Ab، کارخانه‌ی لاستیک و کارخانه‌ی کابل فنلاند زیر کنترل مشترک قرار گرفتند و مسیرشان یکی شد.',
      href: '/chapter/paper',
      hrefLabel: 'رویداد «سه شرکت، یک مسیر»',
      sourceIds: ['wiki-nokia'],
    },
  ],
  signal: [
    {
      id: 'q-signal-1',
      question: 'اولین تماس GSM جهان در چه سالی و با تجهیزات چه شرکتی برقرار شد؟',
      options: [
        { text: '۱۹۸۷، اریکسون', correct: false },
        { text: '۱۹۹۱، نوکیا', correct: true },
        { text: '۱۹۹۵، موتورولا', correct: false },
        { text: '۱۹۸۹، زیمنس', correct: false },
      ],
      explain: 'در ۱ ژوئیه ۱۹۹۱ هری هولکری، نخست‌وزیر فنلاند، اولین تماس GSM جهان را روی شبکه‌ای با تجهیزات نوکیا برقرار کرد.',
      href: '/chapter/signal',
      hrefLabel: 'فصل اولین سیگنال',
      sourceIds: ['wiki-nokia'],
    },
  ],
  'golden-age': [
    {
      id: 'q-golden-1',
      question: 'نوکیا در چه سالی از موتورولا پیشی گرفت و بزرگ‌ترین فروشنده‌ی جهان شد؟',
      options: [
        { text: '۱۹۹۵', correct: false },
        { text: '۱۹۹۸', correct: true },
        { text: '۲۰۰۳', correct: false },
        { text: '۲۰۰۷', correct: false },
      ],
      explain: 'در ۱۹۹۸ نوکیا از Motorola عبور کرد و بزرگ‌ترین فروشنده‌ی تلفن همراه جهان شد.',
      href: '/data',
      hrefLabel: 'نمودار سهم بازار',
      sourceIds: ['wiki-nokia'],
    },
    {
      id: 'q-golden-2',
      question: 'مشهورترین گوشی نوکیا با حدود ۱۲۶ میلیون دستگاه فروش کدام است؟',
      options: [
        { text: 'Nokia 1011', correct: false },
        { text: 'Nokia 3310', correct: true },
        { text: 'Nokia N95', correct: false },
        { text: 'Nokia 8110', correct: false },
      ],
      explain: 'Nokia 3310 که در ۲۰۰۰ معرفی شد، بر اساس بیانیه‌ی خود نوکیا حدود ۱۲۶ میلیون دستگاه فروخت.',
      href: '/products/nokia-3310',
      hrefLabel: 'صفحه‌ی Nokia 3310',
      sourceIds: ['wiki-3310'],
    },
  ],
  'breaking-point': [
    {
      id: 'q-break-1',
      question: 'سهم بازار نوکیا در ۲۰۰۸ به اوجش رسید. این اوج چند درصد بود؟',
      options: [
        { text: '۲۵٪', correct: false },
        { text: '۳۸٫۶٪', correct: true },
        { text: '۵۵٪', correct: false },
        { text: '۷۰٪', correct: false },
      ],
      explain: 'سهم نوکیا از بازار جهانی در ۲۰۰۸ به ۳۸٫۶٪ رسید؛ یک سال بعد از معرفی آیفون. مشکل در مسیر آینده بود، نه فروش آن لحظه.',
      href: '/data',
      hrefLabel: 'نمودار سهم بازار',
      sourceIds: ['wiki-nokia'],
    },
  ],
  separation: [
    {
      id: 'q-sep-1',
      question: 'در جدایی ۲۰۱۴ دقیقاً چه چیزی به مایکروسافت منتقل شد؟',
      options: [
        { text: 'کل شرکت نوکیا', correct: false },
        { text: 'فقط بخش گوشی (Devices & Services)', correct: true },
        { text: 'بخش شبکه', correct: false },
        { text: 'فقط پتنت‌ها', correct: false },
      ],
      explain: 'فقط بخش گوشی منتقل شد و به Microsoft Mobile تبدیل شد. Nokia Corporation با بخش‌های شبکه، نقشه و فناوری مستقل ماند.',
      href: '/chapter/separation',
      hrefLabel: 'فصل جدایی',
      sourceIds: ['wiki-nokia'],
    },
  ],
  network: [
    {
      id: 'q-net-1',
      question: 'گوشی‌های نوکیایی که از ۲۰۱۶ به بعد عرضه شده‌اند را چه کسی می‌سازد؟',
      options: [
        { text: 'خود Nokia Corporation', correct: false },
        { text: 'HMD Global با مجوز برند', correct: true },
        { text: 'مایکروسافت', correct: false },
        { text: 'سامسونگ', correct: false },
      ],
      explain: 'از ۲۰۱۶ برند Nokia با مجوز به HMD Global داده شد. سازنده HMD است، نه Nokia Corporation.',
      href: '/chapter/network',
      hrefLabel: 'فصل نوکیای امروز',
      sourceIds: ['wiki-nokia', 'hmd-nokia'],
    },
  ],
  conglomerate: [
    {
      id: 'q-cong-1',
      question: 'نوکیا در دهه ۱۹۸۰ علاوه بر موبایل، در چه صنعتی هم یکی از بزرگان اروپا بود؟',
      options: [
        { text: 'خودروسازی', correct: false },
        { text: 'تلویزیون', correct: true },
        { text: 'هواپیماسازی', correct: false },
        { text: 'داروسازی', correct: false },
      ],
      explain: 'با خرید Salora، Luxor و Oceanic، نوکیا به یکی از بزرگ‌ترین تولیدکنندگان تلویزیون اروپا تبدیل شد.',
      href: '/chapter/conglomerate',
      hrefLabel: 'فصل یک نام، چهار صنعت',
      sourceIds: ['wiki-nokia'],
    },
  ],
};

export const quizByEra = (era: EraId) => quizzes[era] ?? [];
