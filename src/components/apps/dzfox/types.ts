export type ContainerId = 'default' | 'personal' | 'work' | 'banking' | 'shopping';

export interface ContainerProfile {
  id: ContainerId;
  nameEn: string;
  nameAr: string;
  borderClass: string;
  dotClass: string;
}

export const CONTAINERS: ContainerProfile[] = [
  { id: 'default', nameEn: 'Standard', nameAr: 'قياسي', borderClass: 'border-orange-500', dotClass: 'bg-orange-500' },
  { id: 'personal', nameEn: 'Personal', nameAr: 'شخصي', borderClass: 'border-sky-500', dotClass: 'bg-sky-500' },
  { id: 'work', nameEn: 'Work', nameAr: 'العمل', borderClass: 'border-amber-500', dotClass: 'bg-amber-500' },
  { id: 'banking', nameEn: 'Banking', nameAr: 'مالي', borderClass: 'border-emerald-500', dotClass: 'bg-emerald-500' },
  { id: 'shopping', nameEn: 'Shopping', nameAr: 'تسوق', borderClass: 'border-pink-500', dotClass: 'bg-pink-500' },
];

export interface FoxTab {
  id: number;
  title: string;
  url: string;
  history: string[];
  historyIndex: number;
  private: boolean;
  pinned: boolean;
  muted: boolean;
  container: ContainerId;
  readerMode: boolean;
  trackersBlocked: number;
  memoryMb: number;
}

export interface FoxBookmark {
  title: string;
  url: string;
  folder: string;
}

export interface HistoryEntry {
  id: string;
  title: string;
  url: string;
  visitedAt: string;
}

export interface DownloadEntry {
  id: string;
  filename: string;
  sourceUrl: string;
  sizeKb: number;
  savedAt: string;
  kind: 'Reader Snapshot' | 'Source Dump' | 'Package';
}

export interface ReadingListItem {
  url: string;
  title: string;
  addedAt: string;
}

export interface FoxExtension {
  id: string;
  name: string;
  version: string;
  descEn: string;
  descAr: string;
  enabled: boolean;
}

export interface SearchResultItem {
  title: string;
  url: string;
  snippet: string;
  source: string;
}

export interface LivePageData {
  url: string;
  title: string;
  hostname: string;
  tlsSecure: boolean;
  trackersBlocked: number;
  summary: string;
  headings?: string[];
  paragraphs: string[];
  links: { text: string; url: string }[];
  wordCount?: number;
  readTimeMin?: number;
}

export interface AboutConfigFlag {
  key: string;
  value: boolean;
  descEn: string;
  descAr: string;
}

export const INITIAL_EXTENSIONS: FoxExtension[] = [
  {
    id: 'ublock',
    name: 'uBlock Shield',
    version: '1.62.0',
    descEn: 'Wide-spectrum tracker, ad, and cryptominer blocker integrated with Rust ETP.',
    descAr: 'مانع إعلانات ومتتبعات متكامل مع محرك الحماية في Rust.',
    enabled: true,
  },
  {
    id: 'dark-reader',
    name: 'Dark Reader',
    version: '4.9.9',
    descEn: 'Forces comfortable high-contrast dark reading surfaces across pages.',
    descAr: 'يفعّل وضع قراءة داكن ومريح للعين عبر جميع الصفحات.',
    enabled: false,
  },
  {
    id: 'containers',
    name: 'Multi-Account Containers',
    version: '8.3.0',
    descEn: 'Isolate Personal, Work, Banking, and Shopping tabs in color-coded sandboxes.',
    descAr: 'يعزل تبويباتك حسب السياق (شخصي، عمل، مالي، تسوق) بألوان مميزة.',
    enabled: true,
  },
  {
    id: 'tree-tabs',
    name: 'Vertical Tabs Sidebar',
    version: '2.4.1',
    descEn: 'Classic-modern Mozilla vertical tab tree along the side of the browser.',
    descAr: 'شريط تبويبات عمودي على جانب المتصفح مستوحى من موزيلا الحديثة.',
    enabled: false,
  },
  {
    id: 'pocket',
    name: 'Read Later (Pocket)',
    version: '3.1.0',
    descEn: 'Save any article locally into your offline reading list.',
    descAr: 'حفظ المقالات محلياً لقراءتها لاحقاً دون اتصال.',
    enabled: true,
  },
  {
    id: 'translate-dz',
    name: 'Firefox Local Translate',
    version: '1.5.0',
    descEn: 'Offline-first page language helper (EN / FR / AR).',
    descAr: 'مساعد ترجمة محلي لصفحات الويب دون إرسال بياناتك.',
    enabled: true,
  },
];

export const INITIAL_ABOUT_CONFIG: AboutConfigFlag[] = [
  {
    key: 'privacy.trackingprotection.enabled',
    value: true,
    descEn: 'Block known cross-site tracking scripts and fingerprinting domains.',
    descAr: 'حظر نصوص التتبع المعروفة وبصمة المتصفح.',
  },
  {
    key: 'dom.security.https_only_mode',
    value: true,
    descEn: 'Upgrade insecure http:// requests to encrypted https:// automatically.',
    descAr: 'ترقية الاتصالات غير المشفرة إلى HTTPS تلقائياً.',
  },
  {
    key: 'browser.tabs.vertical',
    value: false,
    descEn: 'Show Mozilla vertical tab sidebar instead of horizontal top strip.',
    descAr: 'عرض شريط التبويبات عمودياً على الجانب.',
  },
  {
    key: 'browser.toolbars.bookmarks.visibility',
    value: true,
    descEn: 'Always show the Bookmarks toolbar below the address bar.',
    descAr: 'إظهار شريط الإشارات المرجعية أسفل شريط العنوان دائماً.',
  },
  {
    key: 'reader.parse-on-load.enabled',
    value: true,
    descEn: 'Enable Distraction-Free Reader Mode button on long articles.',
    descAr: 'تفعيل زر وضع القراءة المريح في المقالات الطويلة.',
  },
  {
    key: 'privacy.donottrackheader.enabled',
    value: true,
    descEn: 'Send Global Privacy Control (GPC) and Do Not Track headers.',
    descAr: 'إرسال ترويسة عدم التتبع وحماية الخصوصية العالمية.',
  },
];

export const INITIAL_BOOKMARKS: FoxBookmark[] = [
  { title: 'Google', url: 'https://www.google.com', folder: 'Toolbar' },
  { title: 'YouTube', url: 'https://www.youtube.com', folder: 'Toolbar' },
  { title: 'GitHub', url: 'https://github.com', folder: 'Toolbar' },
  { title: 'unisysdz-apps', url: 'https://github.com/slimanisalim/unisysdz-apps', folder: 'Toolbar' },
  { title: 'Rust Lang', url: 'https://www.rust-lang.org', folder: 'Toolbar' },
  { title: 'MDN Docs', url: 'https://developer.mozilla.org', folder: 'Toolbar' },
  { title: 'BBC News', url: 'https://www.bbc.com', folder: 'News' },
  { title: 'Stack Overflow', url: 'https://stackoverflow.com', folder: 'Dev' },
];

export interface PageEntry {
  url: string;
  title: string;
  category: string;
  trackersBlocked: number;
  summaryEn: string;
  summaryAr: string;
  highlights: string[];
  readerParagraphs: string[];
}

export const KNOWN_PAGES: PageEntry[] = [
  {
    url: 'https://www.google.com',
    title: 'Google',
    category: 'Search Engine',
    trackersBlocked: 3,
    summaryEn: 'Search the world’s information including webpages, images, videos, and more.',
    summaryAr: 'محرك البحث العالمي للويب والصور والفيديو والمعلومات.',
    highlights: ['google.com', 'maps.google.com', 'mail.google.com'],
    readerParagraphs: [
      'Google indexes billions of webpages worldwide to help users find answers, maps, email, and services quickly.',
    ],
  },
  {
    url: 'https://github.com',
    title: 'GitHub',
    category: 'Code Hosting',
    trackersBlocked: 0,
    summaryEn: 'Global platform hosting open-source software, including UniSysDz and unisysdz-apps.',
    summaryAr: 'المنصة العالمية لاستضافة المشاريع البرمجية مفتوحة المصدر بما فيها UniSysDz.',
    highlights: ['Repositories & Issues', 'GitHub Actions CI/CD', 'Release Archives'],
    readerParagraphs: [
      'GitHub enables teams and independent developers worldwide to collaborate on open-source code, package releases, and automated builds.',
    ],
  },
  {
    url: 'https://www.rust-lang.org',
    title: 'Rust Programming Language',
    category: 'Systems Language',
    trackersBlocked: 1,
    summaryEn:
      'A language empowering everyone to build reliable and efficient software. Powers both UniSysDz userland and DzFox networking & DOM parsing.',
    summaryAr:
      'لغة برمجة عالية الأداء والأمان تُستخدم في بناء نواة تطبيقات UniSysDz ومحرك متصفح DzFox.',
    highlights: [
      'Memory safety without garbage collection',
      'Zero-cost abstractions & fearless concurrency',
      'cargo build --release produces static musl/glibc binaries',
    ],
    readerParagraphs: [
      'Rust prevents entire classes of memory safety vulnerabilities at compile time, making it ideal for security-critical software like web browsers and operating systems.',
      'DzFox leverages tokio for non-blocking I/O and rustls for memory-safe TLS 1.3 connections with zero OpenSSL runtime dependency.',
    ],
  },
  {
    url: 'https://github.com/slimanisalim/unisysdz-apps',
    title: 'unisysdz-apps · GitHub',
    category: 'External App Library',
    trackersBlocked: 2,
    summaryEn:
      'Standalone GitHub repository hosting UniSysDz external apps including DzFox Browser (apps/dz-fox/). Completely separate from the base OS image.',
    summaryAr:
      'مستودع GitHub المستقل الذي يضم تطبيقات UniSysDz الخارجية ومن بينها متصفح DzFox في المجلد apps/dz-fox/، منفصل تماماً عن نواة النظام.',
    highlights: [
      'apps/dz-fox/Cargo.toml — pure Rust (tokio, reqwest, rustls, scraper)',
      'manifests/dz-fox.toml — declarative .dzpkg metadata',
      'catalog/index.json — auto-validated 13-app index',
    ],
    readerParagraphs: [
      'unisysdz-apps decouples user applications from the core UniSysDz operating system so updates ship faster and the base Live USB ISO stays compact.',
      'Every application manifest is validated in CI before updating catalog/index.json, letting dzpkg sync and verify packages on demand.',
    ],
  },
  {
    url: 'https://developer.mozilla.org',
    title: 'MDN Web Docs',
    category: 'Web Standards',
    trackersBlocked: 4,
    summaryEn:
      'Open web standards documentation covering HTML, CSS, JavaScript, Web APIs, privacy, and HTTP security headers.',
    summaryAr:
      'مرجع معايير الويب المفتوحة لتوثيق HTML وCSS وJavaScript وواجهات المتصفحات والأمان.',
    highlights: [
      'HTTP Strict-Transport-Security & Content Security Policy',
      'HTML5 semantic elements & accessibility guidelines',
      'Modern CSS Grid, Flexbox, and Container Queries',
    ],
    readerParagraphs: [
      'Enhanced Tracking Protection blocks third-party analytics and ad scripts by default, keeping pages faster and reducing cross-site fingerprinting.',
      'Use the Reader Mode toggle in the DzFox address bar to strip page chrome and read clean long-form documentation.',
    ],
  },
  {
    url: 'https://servo.org',
    title: 'Servo Web Engine',
    category: 'Browser Architecture',
    trackersBlocked: 0,
    summaryEn:
      'Independent, modular, embeddable web rendering engine written in Rust. Architectural inspiration for DzFox sandboxed tab isolation.',
    summaryAr:
      'محرك عرض ويب مستقل ومكتوب بلغة Rust، استُلهمت منه بنية العزل والتوازي في متصفح DzFox.',
    highlights: [
      'Parallel CSS layout & style computation',
      'Memory-safe HTML & DOM processing',
      'Modular crate boundaries designed for embedding',
    ],
    readerParagraphs: [
      'Servo explores how modern browser engines can exploit multicore hardware safely through Rust ownership and message-passing.',
      'DzFox mirrors this modular separation across engine.rs, tabs.rs, bookmarks.rs, and features.rs inside unisysdz-apps/apps/dz-fox/.',
    ],
  },
];

export const SEARCH_ENGINES = [
  { id: 'google', name: 'Google', url: 'https://www.google.com' },
  { id: 'bing', name: 'Bing', url: 'https://www.bing.com' },
  { id: 'ddg', name: 'DuckDuckGo', url: 'https://duckduckgo.com' },
  { id: 'brave', name: 'Brave', url: 'https://search.brave.com' },
  { id: 'yahoo', name: 'Yahoo', url: 'https://search.yahoo.com' },
  { id: 'yandex', name: 'Yandex', url: 'https://yandex.com' },
  { id: 'ecosia', name: 'Ecosia', url: 'https://www.ecosia.org' },
  { id: 'startpage', name: 'Startpage', url: 'https://www.startpage.com' },
  { id: 'qwant', name: 'Qwant', url: 'https://www.qwant.com' },
  { id: 'wiki', name: 'Wikipedia', url: 'https://en.wikipedia.org' },
];
