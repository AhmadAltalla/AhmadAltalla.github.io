/**
 * </ALTALLA SE> — Centralized Projects Registry
 * Edit this file to add, update, hide, or re-link any project across the portfolio.
 * - liveUrl: relative path (e.g. './projects/roadsos.html', './algorithms/') or external URL
 * - image: compressed WebP thumbnail inside './assets/projects/' (auto-hides if missing)
 * - enabled: set to true/false to show or hide a project without deleting its data
 */
window.ALTALLA_PROJECTS = [
  {
    id: 'roadsos',
    enabled: true,
    liveUrl: './projects/roadsos.html',
    repoUrl: 'https://github.com/AhmadAlTalla',
    image: './assets/projects/roadsos.webp',
    previewable: true,
    idx: '01',
    cat: 'system',
    catLabelAr: 'نظام متكامل',
    catLabelEn: 'Full-Stack System',
    titleAr: 'RoadSOS — منصة مساعدة المركبات في الطوارئ',
    titleEn: 'RoadSOS — Roadside Emergency Platform',
    sumAr: 'منصة ويب متكاملة تربط السائقين بجهات المساعدة الميدانية (أعطال ميكانيكية، وقود وإطارات، سحب مركبات) مع خرائط تفاعلية، مقارنة عروض الأسعار وزمن الوصول، دردشة داخلية وإشعارات فورية.',
    sumEn: 'Full-stack roadside assistance platform connecting drivers with nearby service providers via interactive maps, price/ETA offer comparison, in-app chat, and instant notifications.',
    tech: ['Python', 'FastAPI', 'SQLite', 'Leaflet Maps', 'Tailwind CSS'],
    pointsAr: [
      'نظام أدوار متعدد: سائق، جهة مساعدة، ومدير نظام مع حسابات تجريبية فورية.',
      'حساب المسافات الجغرافية الفعلي عبر معادلة Haversine وتحديد المواقع على الخريطة (نطاق حمص وطريق النبك - دمشق).',
      'إدارة دورة الطلب الكاملة: إنشاء طلب مع صورة ← تقديم عروض أسعار ← قبول العرض ← محادثة وتتبع الحالة.',
      'لوحة إشعارات لحظية وتحديث الملف الشخصي وإدارة الطلبات.'
    ],
    pointsEn: [
      'Multi-role architecture: Driver, Service Provider, and System Admin.',
      'Real geospatial distance calculation (Haversine) rendered on interactive Leaflet maps.',
      'Complete request lifecycle: submit with photo, compare provider offers, live chat, and status updates.',
      'Built-in notification feed and profile management backed by SQLite.'
    ]
  },
  {
    id: 'marsa',
    enabled: true,
    liveUrl: './projects/marsa-analysis.html',
    repoUrl: 'https://github.com/AhmadAlTalla',
    image: './assets/projects/marsa.webp',
    previewable: true,
    idx: '02',
    cat: 'system',
    catLabelAr: 'تحليل وهندسة نظم',
    catLabelEn: 'Systems Architecture',
    titleAr: 'Marsa Software — نظام إدارة الموانئ المتقدمة',
    titleEn: 'Marsa Software — Smart Port Management',
    sumAr: 'دراسة هندسية ومعمارية لنظام رقمي موحد لإدارة السفن والأرصفة والحاويات الخاصة والجمارك والرسوم، يعالج ثغرات الأنظمة المجزأة عبر الخدمات المصغرة والتنبيهات الاستباقية.',
    sumEn: 'Architectural study and proposal for a unified port platform integrating vessels, berths, specialized containers, and customs/fees through microservices and proactive bottleneck alerts.',
    tech: ['System Analysis', 'Microservices', 'REST APIs', 'Smart Containers'],
    pointsAr: [
      'توحيد العمليات التشغيلية والأنظمة المالية والجمارك ضمن قاعدة بيانات واحدة لمنع الفجوات والهدر.',
      'متابعة استباقية لاحتياجات الحاويات الخاصة (المبردة، الخطرة، والحساسة) بدلاً من تسجيل الأخطاء بعد وقوعها.',
      'تصميم قابل للتوسع عبر الخدمات المصغرة والربط عبر واجهات API مع الأنظمة الحكومية والمستشعرات.',
      'دراسة جدوى فنية وتشغيلية واقتصادية تستهدف استمرارية تشغيل بنسبة 99.9% وعائداً سريعاً على الاستثمار.'
    ],
    pointsEn: [
      'Unifies vessel operations, customs, and fees in a single data layer to eliminate operational gaps.',
      'Proactive tracking for refrigerated, hazardous, and sensitive containers.',
      'Extensible microservices architecture with API hooks for government systems and IoT sensors.',
      'Technical, operational, and economic feasibility targeting 99.9% uptime.'
    ]
  },
  {
    id: 'study-labs',
    enabled: true,
    liveUrl: './algorithms/',
    repoUrl: 'https://github.com/AhmadAlTalla',
    image: './assets/projects/algorithms.webp',
    previewable: true,
    idx: '03',
    cat: 'edu',
    catLabelAr: 'تعليم تفاعلي وخوارزميات',
    catLabelEn: 'Interactive EdTech & Algorithms',
    titleAr: 'مختبرات ALTALLA SE التعليمية والخوارزميات الأوفلاين',
    titleEn: 'ALTALLA SE Offline Algorithms & Study Labs',
    sumAr: 'منصات وتطبيقات ويب تعليمية وتصورية للخوارزميات تعمل بملف HTML واحد دون إنترنت، تحوّل المحاضرات وهياكل البيانات إلى تجربة دراسية تفاعلية ثنائية اللغة.',
    sumEn: 'Single-file offline-first HTML learning & algorithm visualizers turning lectures and C# data structures into interactive bilingual study experiences.',
    tech: ['Single-File PWA', 'C# Algorithms', 'LocalStorage', 'AR/EN RTL/LTR'],
    pointsAr: [
      'محاكيات بصرية تفاعلية لخوارزميات 8-Queens وKnight Tour وهياكل البيانات والترتيب والبحث.',
      'مستوى التأسيس: شرح عربي مبسط بمحاذاة المصطلح الإنجليزي مع نطق صوتي وحفظ التقدم محلياً.',
      'مستوى الاختبار: تصفية حسب الوحدة، ترجمة فورية عند الطلب، تلميحات، وإعادة الأسئلة الخاطئة فقط.',
      'يعمل مباشرة من أي متصفح على الهاتف أو الحاسوب دون الحاجة إلى خادم أو اتصال إنترنت.'
    ],
    pointsEn: [
      'Interactive visualizers for 8-Queens, Knight Tour, Stacks/Queues, Sorting, and Searching.',
      'Level 1 Foundation: Arabic explanations alongside original English terms with speech pronunciation.',
      'Level 2 Exam Mode: unit filters, on-demand Arabic translation toggle, hints, and retry-missed mode.',
      'Runs anywhere straight from a single file with zero server or internet required.'
    ]
  },
  {
    id: 'design-systems',
    enabled: true,
    liveUrl: './styles/',
    repoUrl: 'https://github.com/AhmadAlTalla',
    image: './assets/projects/styles.webp',
    previewable: true,
    idx: '04',
    cat: 'design',
    catLabelAr: 'أنظمة تصميم',
    catLabelEn: 'Design Systems',
    titleAr: 'مكتبة ستايلات وقوالب </ALTALLA SE>',
    titleEn: '</ALTALLA SE> Web Style Library',
    sumAr: 'أربعة أنظمة تصميم وهوية متكاملة وقابلة لإعادة الاستخدام الفوري لبناء المواقع والتطبيقات، مع دعم RTL/LTR، قوائم جانبية قابلة للطي، وحركات مدروسة عالية الأداء.',
    sumEn: 'Four reusable production design systems and starter templates built for rapid bilingual web app delivery, collapsible navigation, and smooth hardware-accelerated motion.',
    tech: ['Split-Tone Obsidian', 'Liquid Glass', 'Mono Glass', 'Classic Navy'],
    pointsAr: [
      'نظام Split-Tone Obsidian & Burnt Orange الجديد للبورتفوليو وصفحات الإطلاق الفخمة.',
      'نظام Liquid Glass Workspace المزود بوضع Lite التكيفي لاكتشاف الأجهزة الضعيفة تلقائياً.',
      'نظام Monochrome Glassmorphism الهادئ والمستوحى من iDraft لمنصات التركيز والإنتاجية.',
      'نظام Classic Navy & Burgundy الرسمي لبرامج الهوية المؤسسية والتعليمية.'
    ],
    pointsEn: [
      'Split-Tone Obsidian & Burnt Orange for luxury portfolios and product launches.',
      'Liquid Glass Workspace featuring automatic Adaptive Lite Mode for low-end devices.',
      'Monochrome Glassmorphism inspired by iDraft for clean focus-oriented workspaces.',
      'Classic Navy & Burgundy carrying the founding </ALTALLA SE> identity.'
    ]
  },
  {
    // Set enabled: true whenever you want Stadium Booking to appear in the portfolio grid
    id: 'stadium-booking',
    enabled: false,
    liveUrl: './projects/stadium-booking.html',
    repoUrl: 'https://github.com/AhmadAlTalla',
    image: './assets/projects/stadium-booking.webp',
    previewable: true,
    idx: '05',
    cat: 'system',
    catLabelAr: 'نظام حجز متكامل',
    catLabelEn: 'Full-Stack Booking System',
    titleAr: 'نظام حجز الملاعب — PHP & MySQL',
    titleEn: 'Stadium Booking System — PHP & MySQL',
    sumAr: 'نظام ويب كامل لحجز الملاعب الرياضية وإدارة الأوقات والصلاحيات، مبني بـ PHP وMySQL مع حماية PDO وواجهة داكنة متجاوبة.',
    sumEn: 'Full-stack sports stadium booking platform built with PHP and MySQL featuring PDO security, role-based access control, and a dark UI.',
    tech: ['PHP', 'MySQL', 'PDO Security', 'Role Auth', 'Dark UI'],
    pointsAr: [
      'استعلامات محمية بالكامل عبر PDO لمنع حقن SQL.',
      'إدارة الأدوار والصلاحيات للمستخدمين ومديري الملاعب.',
      'متابعة المواعيد المتاحة والحجوزات عبر واجهة داكنة واضحة وسريعة.'
    ],
    pointsEn: [
      'Prepared PDO database queries protecting against SQL injection.',
      'Role-based authentication for players and facility administrators.',
      'Clear scheduling and slot booking flow inside a responsive dark UI.'
    ]
  }
];
