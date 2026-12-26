/**
 * Verified brand constants, official links, and original uploaded asset paths.
 * Zero fabricated statistics, user counts, company registrations, or testimonials.
 */

export const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';

export function assetUrl(path: string): string {
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export const BRAND_ASSETS = {
  teamvbLogo: '/assets/aistudio/IMG_20260927_180200_413_a7d72195.jpg',
  studyZoneLogo: '/assets/aistudio/favicon_7a9d4f19.png',
  studyZoneScreenshot:
    '/assets/aistudio/Screenshot_2026-12-25-11-14-37-43_9a5c664ce0ebb98532f174df6e8d67f2_dc71596d.jpg',
  kushAiLogo: '/assets/aistudio/ai_1c81cbd2.jpg',
  kushAiStudioLogo: '/assets/aistudio/file_0000000061f09211b920572a3f01b6ca_5e79f28a.png',
} as const;

export const OFFICIAL_LINKS = {
  apkRelease: 'https://github.com/bhairamdeen75-png/studyzone-releases/releases/latest',
  githubRepo: 'https://github.com/bhairamdeen75-png/Study-Zone',
  liveSite: 'https://YOUR-VERCEL-DOMAIN.vercel.app/',
  supportEmail: 'teamvb27@gmail.com',
  telegramSupport: 'https://t.me/bkstudyzone',
  telegramChannel: 'https://t.me/theteamvb',
  whatsappCommunity:
    'https://chat.whatsapp.com/FMwaF18mpAt3hbp2JpV8MX?s=cl&p=a&iam=2',
  xProfile: 'https://x.com/theteamvb',
} as const;

export interface StudyZoneModule {
  id: string;
  index: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  benefitEn: string;
  benefitHi: string;
  howToUseEn: [string, string, string];
  howToUseHi: [string, string, string];
  itemsEn: string[];
  itemsHi: string[];
  accent: 'cyan' | 'blue' | 'violet' | 'magenta';
  previewScreen: {
    heading: string;
    caption: string;
    rows: Array<{ label: string; meta: string }>;
  };
}

export const STUDY_ZONE_MODULES: StudyZoneModule[] = [
  {
    id: 'home-dashboard',
    index: '01',
    titleEn: 'Home Dashboard',
    titleHi: 'होम डैशबोर्ड',
    subtitleEn: 'Personalized daily prep hub with instant shortcuts to every study tool.',
    subtitleHi: 'हर अध्ययन टूल के त्वरित शॉर्टकट के साथ व्यक्तिगत दैनिक तैयारी केंद्र।',
    benefitEn: 'Saves time by keeping daily focus, shortcuts, and Kush AI right on the first screen.',
    benefitHi: 'डेली फोकस, क्विक शॉर्टकट और Kush AI पहली स्क्रीन पर रखकर समय बचाता है।',
    howToUseEn: [
      'Open Study Zone and switch EN / हिंदी at the top if needed.',
      'Turn on Study Mode or tap a Quick Access shortcut.',
      'Use the Kush AI bar or subject shortcuts to ask a doubt fast.',
    ],
    howToUseHi: [
      'Study Zone खोलें और ज़रूरत हो तो ऊपर से EN / हिंदी चुनें।',
      'Study Mode ऑन करें या Quick Access शॉर्टकट पर टैप करें।',
      'तुरंत डाउट पूछने के लिए Kush AI बार या विषय शॉर्टकट दबाएं।',
    ],
    itemsEn: ['Personalized study dashboard', 'Study Mode', 'Quick Access', 'Study shortcuts', 'Kush AI entry point'],
    itemsHi: ['व्यक्तिगत स्टडी डैशबोर्ड', 'स्टडी मोड', 'क्विक एक्सेस', 'स्टडी शॉर्टकट्स', 'कुश एआई प्रवेश द्वार'],
    accent: 'cyan',
    previewScreen: {
      heading: 'Home Dashboard',
      caption: 'Real interface captured on the left phone',
      rows: [
        { label: 'Study Mode', meta: 'One-tap focus launch' },
        { label: 'Quick Access', meta: 'Focus · Planner · Books · Live Chat' },
        { label: 'Kush AI Shortcut', meta: 'Physics, Maths & Chemistry doubts' },
        { label: 'EN / हिंदी Toggle', meta: 'Instant bilingual experience' },
      ],
    },
  },
  {
    id: 'learning-resources',
    index: '02',
    titleEn: 'Learning Resources',
    titleHi: 'लर्निंग संसाधन',
    subtitleEn: 'Structured notes, lectures, and practice tests organized for clarity.',
    subtitleHi: 'स्पष्ट समझ के लिए व्यवस्थित नोट्स, लेक्चर और अभ्यास टेस्ट।',
    benefitEn: 'Replaces scattered links with chapter-wise notes, videos, and self-checks in one place.',
    benefitHi: 'बिखरे लिंक की जगह चैप्टर-वाइज़ नोट्स, वीडियो और प्रैक्टिस टेस्ट एक जगह मिलते हैं।',
    howToUseEn: [
      'Choose your subject and chapter folder.',
      'Read PDF Notes or watch concept-first Video Lectures.',
      'Attempt Practice Tests and Test Series to verify understanding.',
    ],
    howToUseHi: [
      'अपना विषय और अध्याय फ़ोल्डर चुनें।',
      'PDF Notes पढ़ें या कॉन्सेप्ट-फर्स्ट Video Lectures देखें।',
      'समझ पक्की करने के लिए Practice Tests और Test Series हल करें।',
    ],
    itemsEn: ['PDF Notes', 'Video Lectures', 'Practice Tests', 'Test Series', 'Organized resources'],
    itemsHi: ['पीडीएफ नोट्स', 'वीडियो लेक्चर', 'अभ्यास टेस्ट', 'टेस्ट सीरीज़', 'व्यवस्थित संसाधन'],
    accent: 'blue',
    previewScreen: {
      heading: 'Learning Resources',
      caption: 'Interface structure preview',
      rows: [
        { label: 'PDF Notes', meta: 'Chapter-wise downloadable sheets' },
        { label: 'Video Lectures', meta: 'Concept-first explanations' },
        { label: 'Practice Tests', meta: 'Self-check question sets' },
        { label: 'Test Series', meta: 'Structured exam readiness' },
      ],
    },
  },
  {
    id: 'books-store',
    index: '03',
    titleEn: 'Books Store',
    titleHi: 'बुक्स स्टोर',
    subtitleEn: 'Search, inspect, download, and read study books and modules in-app.',
    subtitleHi: 'ऐप के भीतर किताबें व मॉड्यूल खोजें, डाउनलोड करें और पढ़ें।',
    benefitEn: 'Download once and study offline inside My Downloads using the built-in PDF reader.',
    benefitHi: 'एक बार डाउनलोड करके My Downloads और इन-बिल्ट PDF रीडर में ऑफ़लाइन पढ़ें।',
    howToUseEn: [
      'Search for a book, guide, or study module.',
      'Check book details and start the download option.',
      'Open the saved file offline from My Downloads.',
    ],
    howToUseHi: [
      'किताब, गाइड या स्टडी मॉड्यूल खोजें।',
      'पुस्तक विवरण देखें और डाउनलोड शुरू करें।',
      'My Downloads से फ़ाइल ऑफ़लाइन खोलकर पढ़ें।',
    ],
    itemsEn: ['Books & Modules', 'Test Series', 'Book search & details', 'Download options', 'Built-in PDF reader'],
    itemsHi: ['किताबें और मॉड्यूल', 'टेस्ट सीरीज़', 'पुस्तक खोज और विवरण', 'डाउनलोड विकल्प', 'इन-बिल्ट पीडीएफ रीडर'],
    accent: 'cyan',
    previewScreen: {
      heading: 'Books Store',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Search Catalog', meta: 'Find books, modules & guides' },
        { label: 'Book Details', meta: 'Edition info & download options' },
        { label: 'My Downloads', meta: 'Offline access inside the app' },
        { label: 'Built-in PDF Reader', meta: 'Read without switching apps' },
      ],
    },
  },
  {
    id: 'up-board-hub',
    index: '04',
    titleEn: 'UP Board Study Hub',
    titleHi: 'यूपी बोर्ड स्टडी हब',
    subtitleEn: 'Dedicated exam hub for Class 10 and Class 12 students.',
    subtitleHi: 'कक्षा 10 और कक्षा 12 के विद्यार्थियों के लिए समर्पित परीक्षा केंद्र।',
    benefitEn: 'Groups Class 10 & 12 board prep — time tables, short notes, and papers — clearly together.',
    benefitHi: 'कक्षा 10 और 12 की बोर्ड तैयारी — टाइम टेबल, नोट्स और पेपर — एक साफ जगह पर।',
    howToUseEn: [
      'Select Class 10 or Class 12 inside the UP Board Hub.',
      'Check Time Table, Short Notes, and Books for your exam track.',
      'Practice Model Papers and unlock extra Unsolved Papers using points.',
    ],
    howToUseHi: [
      'UP Board Hub में कक्षा 10 या कक्षा 12 चुनें।',
      'टाइम टेबल, शॉर्ट नोट्स और किताबें देखें।',
      'मॉडल पेपर हल करें और पॉइंट्स से अनसॉल्व्ड पेपर अनलॉक करें।',
    ],
    itemsEn: ['Class 10 & Class 12', 'Time Table', 'Short Notes & Books', 'Model Papers', 'Unsolved Papers · Point-based unlock'],
    itemsHi: ['कक्षा 10 और कक्षा 12', 'टाइम टेबल', 'शॉर्ट नोट्स और किताबें', 'मॉडल पेपर', 'अनसॉल्व्ड पेपर · पॉइंट अनलॉक'],
    accent: 'violet',
    previewScreen: {
      heading: 'UP Board Hub',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Class 10 & 12 Tracks', meta: 'Subject-aligned board folders' },
        { label: 'Exam Time Table', meta: 'Keep preparation on schedule' },
        { label: 'Model & Unsolved Papers', meta: 'Practice real board formats' },
        { label: 'Point-Based Unlocking', meta: 'Access extra resources transparently' },
      ],
    },
  },
  {
    id: 'live-chat',
    index: '05',
    titleEn: 'Live Chat',
    titleHi: 'लाइव चैट',
    subtitleEn: 'Connect with the student community with replies and profile management.',
    subtitleHi: 'प्रोफ़ाइल प्रबंधन और रिप्लाई के साथ छात्र समुदाय से जुड़ें।',
    benefitEn: 'Helps students share doubts and discuss exam topics together with clear reply threads.',
    benefitHi: 'छात्रों को थ्रेडेड रिप्लाई के साथ डाउट साझा करने और चर्चा करने में मदद करता है।',
    howToUseEn: [
      'Open Live Chat from Quick Access or the bottom tab.',
      'Set up your visible student profile name cleanly.',
      'Post a question or use threaded replies with delivery status.',
    ],
    howToUseHi: [
      'Quick Access या नीचे वाले टैब से Live Chat खोलें।',
      'अपनी प्रोफ़ाइल जानकारी व्यवस्थित करें।',
      'सवाल पूछें या डिलीवरी स्टेटस के साथ रिप्लाई करें।',
    ],
    itemsEn: ['Student community', 'Profile management', 'Message interface', 'Replies & message status'],
    itemsHi: ['छात्र समुदाय', 'प्रोफ़ाइल प्रबंधन', 'मैसेज इंटरफ़ेस', 'रिप्लाई व मैसेज स्थिति'],
    accent: 'blue',
    previewScreen: {
      heading: 'Live Chat',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Community Rooms', meta: 'Discuss subjects with peers' },
        { label: 'Threaded Replies', meta: 'Clear doubt follow-ups' },
        { label: 'Message Status', meta: 'Delivery state feedback' },
        { label: 'Profile Controls', meta: 'Manage your visible profile' },
      ],
    },
  },
  {
    id: 'focus-timer',
    index: '06',
    titleEn: 'Focus Timer',
    titleHi: 'फोकस टाइमर',
    subtitleEn: 'Structured Pomodoro sessions paired with breaks and study streaks.',
    subtitleHi: 'ब्रेक और स्टडी स्ट्रीक्स के साथ संतुलित पोमोडोरो सत्र।',
    benefitEn: 'Builds distraction-free study stamina using timed 25-minute blocks and recovery breaks.',
    benefitHi: '25 मिनट के फोकस ब्लॉक और संतुलित ब्रेक से बिना भटकाव पढ़ाई की आदत बनाता है।',
    howToUseEn: [
      'Start a 25-minute Pomodoro session before reading or solving.',
      'Take the short or long break prompt when the ring completes.',
      'Review completed study statistics and daily streaks.',
    ],
    howToUseHi: [
      'पढ़ाई शुरू करने से पहले 25 मिनट का पोमोडोरो सत्र चालू करें।',
      'रिंग पूरी होने पर छोटा या लंबा ब्रेक लें।',
      'पूरे हुए सत्र, आँकड़े और स्टडी स्ट्रीक देखें।',
    ],
    itemsEn: ['Pomodoro sessions', 'Short breaks', 'Long breaks', 'Study statistics', 'Study streaks'],
    itemsHi: ['पोमोडोरो सत्र', 'छोटे ब्रेक', 'लंबे ब्रेक', 'अध्ययन आँकड़े', 'स्टडी स्ट्रीक्स'],
    accent: 'cyan',
    previewScreen: {
      heading: 'Focus Timer',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Focus Session', meta: '25-minute distraction-free block' },
        { label: 'Short & Long Breaks', meta: 'Scheduled mental recovery' },
        { label: 'Study Statistics', meta: 'Track completed sessions' },
        { label: 'Daily Streaks', meta: 'Build steady study habits' },
      ],
    },
  },
  {
    id: 'study-planner',
    index: '07',
    titleEn: 'Study Planner',
    titleHi: 'स्टडी प्लानर',
    subtitleEn: 'Plan subject-based tasks, recurring routines, and reminders.',
    subtitleHi: 'विषयवार कार्य, नियमित दिनचर्या और रिमाइंडर की योजना बनाएं।',
    benefitEn: 'Breaks overwhelming exam syllabi into simple daily checklists and recurring routines.',
    benefitHi: 'बड़े सिलेबस को आसान दैनिक चेकलिस्ट और नियमित रूटीन में बांटता है।',
    howToUseEn: [
      'Create subject-wise tasks for the chapters you plan to finish.',
      'Mark daily revision blocks as recurring routines.',
      'Check schedule view and enable reminders so nothing is missed.',
    ],
    howToUseHi: [
      'जिन अध्यायों को पूरा करना है, उनके विषयवार कार्य जोड़ें।',
      'दैनिक रिवीज़न को नियमित रूटीन के रूप में सेट करें।',
      'शेड्यूल व्यू और रिमाइंडर चालू रखें।',
    ],
    itemsEn: ['Subject-based tasks', 'Schedule view', 'Recurring tasks', 'Reminders'],
    itemsHi: ['विषयवार कार्य', 'शेड्यूल व्यू', 'नियमित कार्य', 'रिमाइंडर'],
    accent: 'violet',
    previewScreen: {
      heading: 'Study Planner',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Subject Tasks', meta: 'Organize by Physics, Maths & more' },
        { label: 'Recurring Routines', meta: 'Daily revision checkpoints' },
        { label: 'Reminders', meta: 'Stay consistent before exams' },
        { label: 'Schedule Overview', meta: 'See upcoming prep clearly' },
      ],
    },
  },
  {
    id: 'settings',
    index: '08',
    titleEn: 'Settings',
    titleHi: 'सेटिंग्स',
    subtitleEn: 'Manage your account, balance, downloads, privacy, and app preferences.',
    subtitleHi: 'अपना खाता, बैलेंस, डाउनलोड, गोपनीयता और ऐप प्राथमिकताएं प्रबंधित करें।',
    benefitEn: 'Keeps account controls, My Balance points, offline storage, and privacy settings transparent.',
    benefitHi: 'अकाउंट, My Balance पॉइंट्स, ऑफ़लाइन डाउनलोड और प्राइवेसी सेटिंग्स को पारदर्शी रखता है।',
    howToUseEn: [
      'Open Settings to switch language or notification preferences.',
      'Check My Balance for earned points and My Downloads for saved files.',
      'Review privacy and security controls anytime you need.',
    ],
    howToUseHi: [
      'भाषा या नोटिफिकेशन बदलने के लिए Settings खोलें।',
      'पॉइंट्स के लिए My Balance और फ़ाइलों के लिए My Downloads देखें।',
      'कभी भी प्राइवेसी और सुरक्षा विकल्प जाँचें।',
    ],
    itemsEn: ['Account & My Balance', 'My Downloads', 'Privacy and Security', 'Notifications & preferences'],
    itemsHi: ['खाता और मेरा बैलेंस', 'मेरे डाउनलोड', 'गोपनीयता और सुरक्षा', 'सूचनाएं और प्राथमिकताएं'],
    accent: 'magenta',
    previewScreen: {
      heading: 'Settings',
      caption: 'Interface structure preview',
      rows: [
        { label: 'Account', meta: 'Profile & language choices' },
        { label: 'My Balance', meta: 'View available points transparently' },
        { label: 'My Downloads', meta: 'Manage stored offline files' },
        { label: 'Privacy & Notifications', meta: 'Control security & alerts' },
      ],
    },
  },
];

export interface GuruMode {
  id: string;
  name: string;
  nameHi: string;
  summaryEn: string;
  summaryHi: string;
  capabilities: string[];
  accentHex: string;
  shapeVariant:
    | 'orb'
    | 'radar'
    | 'book-crystal'
    | 'knot'
    | 'octa'
    | 'prism'
    | 'lens';
}

export const KUSH_AI_GURU_MODES: GuruMode[] = [
  {
    id: 'all-help',
    name: 'All Help',
    nameHi: 'ऑल हेल्प',
    summaryEn: 'General-purpose learning companion for doubts, explanations, and daily study guidance in Hindi, Hinglish, or English.',
    summaryHi: 'हिंदी, हिंग्लिश या अंग्रेज़ी में शंका समाधान, व्याख्या और दैनिक पढ़ाई मार्गदर्शन।',
    capabilities: ['Text questions', 'Hindi & Hinglish', 'Concept clarity'],
    accentHex: '#a855f7',
    shapeVariant: 'orb',
  },
  {
    id: 'search-engine',
    name: 'Search Engine',
    nameHi: 'सर्च इंजन',
    summaryEn: 'Structured lookup mode built to help students discover facts, references, and clear summaries quickly.',
    summaryHi: 'तथ्य, संदर्भ और स्पष्ट सारांश जल्दी खोजने के लिए तैयार मोड।',
    capabilities: ['Topic lookups', 'Structured summaries', 'Study references'],
    accentHex: '#06b6d4',
    shapeVariant: 'radar',
  },
  {
    id: 'read-best',
    name: 'Read Best',
    nameHi: 'रीड बेस्ट',
    summaryEn: 'Designed for deep reading, simplifying dense chapters, and breaking down supported documents.',
    summaryHi: 'गहन पठन, कठिन अध्यायों को सरल करने और समर्थित दस्तावेज़ों को समझने के लिए।',
    capabilities: ['Document assistance', 'Chapter breakdown', 'Revision points'],
    accentHex: '#3b82f6',
    shapeVariant: 'book-crystal',
  },
  {
    id: 'coding-reasoning',
    name: 'Coding & Reasoning',
    nameHi: 'कोडिंग और रीज़निंग',
    summaryEn: 'Step-by-step analytical thinking for logical problems, mathematics derivations, and algorithmic reasoning.',
    summaryHi: 'तार्किक प्रश्नों, गणितीय व्युत्पत्तियों और एल्गोरिदम समझ के लिए चरण-दर-चरण विश्लेषण।',
    capabilities: ['Step-by-step logic', 'Math derivations', 'Problem decomposition'],
    accentHex: '#8b5cf6',
    shapeVariant: 'knot',
  },
  {
    id: 'programming',
    name: 'Programming',
    nameHi: 'प्रोग्रामिंग',
    summaryEn: 'Focused coding support to learn syntax, understand errors, and write cleaner programs.',
    summaryHi: 'सिंटैक्स सीखने, त्रुटियों को समझने और बेहतर कोड लिखने के लिए केंद्रित सहायता।',
    capabilities: ['Code walkthroughs', 'Error debugging', 'Language fundamentals'],
    accentHex: '#2563eb',
    shapeVariant: 'octa',
  },
  {
    id: 'fast-response',
    name: 'Fast Response',
    nameHi: 'फास्ट रिस्पॉन्स',
    summaryEn: 'Concise, direct answers tailored for quick revisions right before tests or study blocks.',
    summaryHi: 'परीक्षा या अध्ययन सत्र से ठीक पहले त्वरित पुनरावृत्ति के लिए संक्षिप्त उत्तर।',
    capabilities: ['Rapid recap', 'Concise answers', 'Voice input ready'],
    accentHex: '#ec4899',
    shapeVariant: 'prism',
  },
  {
    id: 'photo-understanding',
    name: 'Photo and Image Understanding',
    nameHi: 'फोटो और इमेज समझ',
    summaryEn: 'Attach question photos or diagrams to explore explanations of visual problems directly.',
    summaryHi: 'दृश्य प्रश्नों की व्याख्या के लिए प्रश्न की फोटो या आरेख संलग्न करें।',
    capabilities: ['Image attachments', 'Diagram reading', 'Visual doubt help'],
    accentHex: '#22d3ee',
    shapeVariant: 'lens',
  },
];

export interface StudioArea {
  id: string;
  index: string;
  title: string;
  titleHi: string;
  category: 'Creation' | 'Education' | 'Workspace';
  descriptionEn: string;
  descriptionHi: string;
  items: string[];
  statusLabelEn: string;
  statusLabelHi: string;
}

export const STUDIO_AREAS: StudioArea[] = [
  {
    id: 'ai-photo',
    index: '01',
    title: 'AI Photo',
    titleHi: 'एआई फोटो',
    category: 'Creation',
    descriptionEn: 'AI-assisted image creation workspace dedicated to exploring original visual ideas separately from layout design.',
    descriptionHi: 'लेआउट डिज़ाइन से अलग, मौलिक दृश्य विचारों के लिए एआई-सहायता प्राप्त इमेज निर्माण कार्यक्षेत्र।',
    items: ['Original visual concepts', 'Prompt-driven exploration', 'Separated from Design canvas'],
    statusLabelEn: 'In Development',
    statusLabelHi: 'विकास में',
  },
  {
    id: 'design',
    index: '02',
    title: 'Design',
    titleHi: 'डिज़ाइन',
    category: 'Creation',
    descriptionEn: 'Structured graphic design area tailored for logos, posters, banners, certificates, and everyday visuals.',
    descriptionHi: 'लोगो, पोस्टर, बैनर, प्रमाणपत्र और ग्राफिक्स बनाने के लिए संरचित डिज़ाइन क्षेत्र।',
    items: ['Logos', 'Posters & Banners', 'Certificates', 'Custom Graphics'],
    statusLabelEn: 'Planned Rollout',
    statusLabelHi: 'क्रमिक लॉन्च',
  },
  {
    id: 'study-studio',
    index: '03',
    title: 'Study Studio',
    titleHi: 'स्टडी स्टूडियो',
    category: 'Education',
    descriptionEn: 'Visual learning workspace built for clear educational diagrams, mind maps, timelines, and formula sheets.',
    descriptionHi: 'शैक्षिक आरेख, माइंड मैप, टाइमलाइन और फ़ॉर्मूला शीट के लिए दृश्य अध्ययन कार्यक्षेत्र।',
    items: ['Diagrams', 'Mind maps', 'Timelines', 'Formula sheets'],
    statusLabelEn: 'In Development',
    statusLabelHi: 'विकास में',
  },
  {
    id: 'slides',
    index: '04',
    title: 'Slides',
    titleHi: 'स्लाइड्स',
    category: 'Education',
    descriptionEn: 'Presentation creation and editing tools for student projects, seminars, and structured notes.',
    descriptionHi: 'छात्र प्रोजेक्ट, सेमिनार और संरचित नोट्स के लिए प्रेजेंटेशन निर्माण और संपादन टूल।',
    items: ['Slide layouts', 'Visual hierarchy', 'Topic decks'],
    statusLabelEn: 'Planned Rollout',
    statusLabelHi: 'क्रमिक लॉन्च',
  },
  {
    id: 'documents',
    index: '05',
    title: 'Documents',
    titleHi: 'डॉक्यूमेंट्स',
    category: 'Workspace',
    descriptionEn: 'Document-oriented creative workspace for organizing structured written guides and visual sheets.',
    descriptionHi: 'लिखित मार्गदर्शिकाओं और दृश्य शीट्स को व्यवस्थित करने के लिए दस्तावेज़-आधारित कार्यक्षेत्र।',
    items: ['Structured notes', 'Clean formatting', 'Project drafts'],
    statusLabelEn: 'Planned Rollout',
    statusLabelHi: 'क्रमिक लॉन्च',
  },
  {
    id: 'photo-lab',
    index: '06',
    title: 'Photo Lab',
    titleHi: 'फोटो लैब',
    category: 'Creation',
    descriptionEn: 'Dedicated image-editing utilities for refining clarity, tone, framing, and visual balance.',
    descriptionHi: 'स्पष्टता, टोन, फ्रेमिंग और दृश्य संतुलन सुधारने के लिए समर्पित इमेज-एडिटिंग उपयोगिताएं।',
    items: ['Visual adjustments', 'Framing tools', 'Asset refinement'],
    statusLabelEn: 'Coming Soon',
    statusLabelHi: 'जल्द आ रहा है',
  },
  {
    id: '3d-lab',
    index: '07',
    title: '3D Lab',
    titleHi: '3D लैब',
    category: 'Creation',
    descriptionEn: 'Exploratory space for viewing and learning with three-dimensional objects and spatial concepts.',
    descriptionHi: 'त्रि-आयामी वस्तुओं और स्थानिक अवधारणाओं के साथ देखने व सीखने के लिए अन्वेषण स्थल।',
    items: ['3D object previews', 'Spatial learning', 'Interactive inspection'],
    statusLabelEn: 'Coming Soon',
    statusLabelHi: 'जल्द आ रहा है',
  },
  {
    id: 'projects-brand-kit',
    index: '08',
    title: 'Projects & Brand Kit',
    titleHi: 'प्रोजेक्ट्स और ब्रांड किट',
    category: 'Workspace',
    descriptionEn: 'Organize saved creative work alongside reusable palettes, logos, and typography choices.',
    descriptionHi: 'पुनः प्रयोज्य रंग पैलेट, लोगो और टाइपोग्राफी विकल्पों के साथ रचनात्मक कार्यों को व्यवस्थित करें।',
    items: ['Project library', 'Color palettes', 'Reusable brand assets'],
    statusLabelEn: 'Planned Rollout',
    statusLabelHi: 'क्रमिक लॉन्च',
  },
];

export interface EcosystemNode {
  id: 'teamvb' | 'study-zone' | 'kush-ai' | 'kush-ai-studio';
  name: string;
  roleEn: string;
  roleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  statusEn: string;
  statusHi: string;
  color: string;
  logo: string;
  route: string;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'teamvb',
    name: 'TEAMVB',
    roleEn: 'Technology Identity · Ecosystem Core',
    roleHi: 'प्रौद्योगिकी पहचान · इकोसिस्टम केंद्र',
    descriptionEn: 'TEAMVB is the development identity connecting Study Zone, Kush AI, and Kush AI Studio under a unified student-first philosophy: Build. Learn. Grow.',
    descriptionHi: 'TEAMVB वह डेवलपमेंट पहचान है जो Study Zone, Kush AI और Kush AI Studio को एक साझा उद्देश्य के साथ जोड़ती है: Build. Learn. Grow.',
    statusEn: 'Active Ecosystem',
    statusHi: 'सक्रिय इकोसिस्टम',
    color: '#38bdf8',
    logo: BRAND_ASSETS.teamvbLogo,
    route: '/teamvb',
  },
  {
    id: 'study-zone',
    name: 'Study Zone',
    roleEn: 'Flagship Android Learning App',
    roleHi: 'प्रमुख एंड्रॉइड लर्निंग ऐप',
    descriptionEn: 'The all-in-one student learning companion combining PDF notes, video lectures, Books Store, UP Board Study Hub, Live Chat, Focus Timer, and Study Planner.',
    descriptionHi: 'ऑल-इन-वन छात्र लर्निंग साथी — पीडीएफ नोट्स, वीडियो लेक्चर, बुक्स स्टोर, यूपी बोर्ड स्टडी हब, लाइव चैट, फोकस टाइमर और स्टडी प्लानर।',
    statusEn: 'Available on GitHub Releases',
    statusHi: 'GitHub Releases पर उपलब्ध',
    color: '#06b6d4',
    logo: BRAND_ASSETS.studyZoneLogo,
    route: '/study-zone',
  },
  {
    id: 'kush-ai',
    name: 'Kush AI',
    roleEn: 'Intelligent Study Assistant',
    roleHi: 'बुद्धिमान अध्ययन सहायक',
    descriptionEn: 'Integrated AI learning experience with seven Guru modes supporting Hindi, Hinglish, text, image, document, and voice workflows.',
    descriptionHi: 'सात गुरु मोड्स के साथ एकीकृत एआई लर्निंग अनुभव — हिंदी, हिंग्लिश, टेक्स्ट, इमेज, दस्तावेज़ और वॉइस सहायता।',
    statusEn: 'Integrated inside Study Zone',
    statusHi: 'Study Zone में एकीकृत',
    color: '#8b5cf6',
    logo: BRAND_ASSETS.kushAiLogo,
    route: '/kush-ai',
  },
  {
    id: 'kush-ai-studio',
    name: 'Kush AI Studio',
    roleEn: 'Creative Workspace',
    roleHi: 'क्रिएटिव कार्यक्षेत्र',
    descriptionEn: 'An evolving workspace uniting AI Photo, Design, Study Studio, Slides, Documents, Photo Lab, 3D Lab, and Projects & Brand Kit.',
    descriptionHi: 'AI Photo, Design, Study Studio, Slides, Documents, Photo Lab, 3D Lab और Projects & Brand Kit का विकासशील कार्यक्षेत्र।',
    statusEn: 'Limited Rollout / Coming Soon',
    statusHi: 'सीमित रोलआउट / जल्द आ रहा है',
    color: '#d946ef',
    logo: BRAND_ASSETS.kushAiStudioLogo,
    route: '/kush-ai-studio',
  },
];

export interface FaqItem {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export const SUPPORT_FAQS: FaqItem[] = [
  {
    id: 'download',
    questionEn: 'Where should I download the official Study Zone Android APK?',
    questionHi: 'मुझे आधिकारिक Study Zone Android APK कहाँ से डाउनलोड करना चाहिए?',
    answerEn: 'Always download from the official TEAMVB GitHub Releases link listed on this site. Avoid unofficial third-party APK mirrors.',
    answerHi: 'हमेशा इसी वेबसाइट पर दिए गए आधिकारिक TEAMVB GitHub Releases लिंक से डाउनलोड करें। अनधिकृत थर्ड-पार्टी वेबसाइट से बचें।',
  },
  {
    id: 'install-apk',
    questionEn: 'Android warns about installing an APK outside the Play Store. Is that normal?',
    questionHi: 'प्ले स्टोर के बाहर से APK इंस्टॉल करने पर एंड्रॉइड चेतावनी देता है, क्या यह सामान्य है?',
    answerEn: 'Yes, Android shows a standard prompt for any direct APK installation. Enable "Install unknown apps" only for your browser or file manager, install the official release file, and disable it again afterward if preferred.',
    answerHi: 'हाँ, किसी भी सीधे APK इंस्टॉलेशन पर एंड्रॉइड यह सामान्य सूचना दिखाता है। केवल अपने ब्राउज़र या फ़ाइल मैनेजर के लिए अनुमति दें और इंस्टॉल के बाद उसे बंद कर सकते हैं।',
  },
  {
    id: 'kush-ai-live',
    questionEn: 'Can I chat with Kush AI directly on this website?',
    questionHi: 'क्या मैं सीधे इस वेबसाइट पर Kush AI से चैट कर सकता हूँ?',
    answerEn: 'This website only shows an honest product preview of Kush AI and its seven Guru modes so we never fake AI responses. Download Study Zone to use Kush AI directly inside the app.',
    answerHi: 'यह वेबसाइट केवल Kush AI और उसके सात गुरु मोड्स का वास्तविक प्रीव्यू दिखाती है ताकि कोई नकली उत्तर न दिया जाए। लाइव उपयोग के लिए Study Zone ऐप डाउनलोड करें।',
  },
  {
    id: 'studio-release',
    questionEn: 'Is Kush AI Studio publicly available right now?',
    questionHi: 'क्या Kush AI Studio अभी सभी के लिए उपलब्ध है?',
    answerEn: 'Kush AI Studio is actively evolving. Some areas are in development, planned rollout, or coming soon. We label every module honestly rather than advertising unreleased tools as live.',
    answerHi: 'Kush AI Studio लगातार विकसित हो रहा है। कुछ भाग विकास में हैं या जल्द आने वाले हैं। हम प्रत्येक मॉड्यूल की वास्तविक स्थिति स्पष्ट रूप से दिखाते हैं।',
  },
  {
    id: 'pdf-downloads',
    questionEn: 'My downloaded PDFs or notes are not opening properly. What should I check?',
    questionHi: 'मेरे डाउनलोड किए गए PDF या नोट्स नहीं खुल रहे हैं, क्या जाँचें?',
    answerEn: 'Confirm you have enough free storage on your phone, verify the download finished completely inside My Downloads, and try reopening using the built-in PDF reader. Contact support if a specific file remains broken.',
    answerHi: 'फोन में पर्याप्त स्टोरेज जाँचें, सुनिश्चित करें कि My Downloads में फ़ाइल पूरी डाउनलोड हुई है, और इन-बिल्ट PDF रीडर से पुनः खोलें। समस्या जारी रहने पर सपोर्ट से संपर्क करें।',
  },
  {
    id: 'ownership',
    questionEn: 'Does TEAMVB own all books and educational publications in Study Zone?',
    questionHi: 'क्या TEAMVB Study Zone में मौजूद सभी पुस्तकों और प्रकाशनों का मालिक है?',
    answerEn: 'No. Third-party textbooks, board publications, and external reference materials belong strictly to their respective publishers and authors. See our Terms & Conditions for full transparency.',
    answerHi: 'नहीं। तृतीय-पक्ष पुस्तकें, बोर्ड प्रकाशन और बाहरी संदर्भ सामग्री अपने-अपने प्रकाशकों और लेखकों की संपत्ति हैं। पूरी जानकारी नियम एवं शर्तें पृष्ठ पर उपलब्ध है।',
  },
];

export interface FounderProfile {
  id: string;
  name: string;
  initials: string;
  roleEn: string;
  roleHi: string;
  accentHex: string;
  /** Optional real photo path — keep empty until provided; never fabricate. */
  photoUrl: string;
  /** Optional fields — keep empty until supplied by the founders; hidden if empty. */
  bioEn: string;
  bioHi: string;
  messageEn: string;
  messageHi: string;
  socialLinks: {
    telegram?: string;
    x?: string;
    github?: string;
    email?: string;
  };
}

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'bhairamdeen-kushwaha',
    name: 'Bhairamdeen Kushwaha',
    initials: 'BK',
    roleEn: 'Founder, TEAMVB',
    roleHi: 'संस्थापक, TEAMVB',
    accentHex: '#06b6d4',
    photoUrl: '',
    bioEn: '',
    bioHi: '',
    messageEn: '',
    messageHi: '',
    socialLinks: {},
  },
  {
    id: 'vikas-vishwakarma',
    name: 'Vikas Vishwakarma',
    initials: 'VV',
    roleEn: 'Founder, TEAMVB',
    roleHi: 'संस्थापक, TEAMVB',
    accentHex: '#a855f7',
    photoUrl: '',
    bioEn: '',
    bioHi: '',
    messageEn: '',
    messageHi: '',
    socialLinks: {},
  },
];

export interface DayInLifeStep {
  step: string;
  timeEn: string;
  timeHi: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

/** Illustrative example routine — NOT a real student review or testimonial. */
export const DAY_IN_LIFE_STEPS: DayInLifeStep[] = [
  {
    step: '01',
    timeEn: 'Morning',
    timeHi: 'सुबह',
    titleEn: 'Check Study Planner',
    titleHi: 'Study Planner देखें',
    descEn: 'Pick today’s subject goals and recurring revision tasks so the day feels clear.',
    descHi: 'आज के विषय लक्ष्य और नियमित रिवीज़न टास्क सेट करके दिन की शुरुआत करें।',
  },
  {
    step: '02',
    timeEn: 'Study Block',
    timeHi: 'पढ़ाई का समय',
    titleEn: 'Notes & Offline PDFs',
    titleHi: 'नोट्स और ऑफ़लाइन PDF',
    descEn: 'Open chapter-wise notes or saved Books Store files in the built-in PDF reader.',
    descHi: 'चैप्टर-वाइज़ नोट्स या My Downloads की किताबें इन-बिल्ट PDF रीडर में पढ़ें।',
  },
  {
    step: '03',
    timeEn: 'Deep Focus',
    timeHi: 'डीप फोकस',
    titleEn: 'Run Focus Timer',
    titleHi: 'Focus Timer चलाएं',
    descEn: 'Complete 25-minute Pomodoro blocks with short breaks to avoid phone distractions.',
    descHi: '25 मिनट के पोमोडोरो सत्र और छोटे ब्रेक के साथ बिना भटकाव पढ़ाई करें।',
  },
  {
    step: '04',
    timeEn: 'Doubt Time',
    timeHi: 'डाउट समाधान',
    titleEn: 'Ask Kush AI',
    titleHi: 'Kush AI से पूछें',
    descEn: 'Send a text question, photo, or document inside Study Zone to clear tricky concepts.',
    descHi: 'कठिन कॉन्सेप्ट समझने के लिए ऐप में टेक्स्ट, फोटो या डॉक्यूमेंट से डाउट पूछें।',
  },
  {
    step: '05',
    timeEn: 'Night',
    timeHi: 'रात',
    titleEn: 'Quick Revision',
    titleHi: 'तेज़ दोहराव',
    descEn: 'Check Practice Tests, UP Board short notes, or streaks and plan tomorrow calmly.',
    descHi: 'प्रैक्टिस टेस्ट, UP Board शॉर्ट नोट्स और स्ट्रीक देखकर अगले दिन की योजना बनाएं।',
  },
];

export const APK_INSTALL_STEPS = [
  {
    index: '01',
    titleEn: 'Download Official APK',
    titleHi: 'आधिकारिक APK डाउनलोड करें',
    bodyEn: 'Tap "Download Latest APK" to get the verified release directly from TEAMVB GitHub Releases.',
    bodyHi: 'TEAMVB GitHub Releases से सीधे नवीनतम रिलीज़ डाउनलोड करने के लिए बटन दबाएं।',
  },
  {
    index: '02',
    titleEn: 'Allow Browser Only',
    titleHi: 'सिर्फ ब्राउज़र को अनुमति दें',
    bodyEn: 'When Android prompts for "Install unknown apps," turn it on only for your browser or file manager.',
    bodyHi: 'जब Android पूछे, तो "Install unknown apps" केवल अपने ब्राउज़र या फ़ाइल मैनेजर के लिए ऑन करें।',
  },
  {
    index: '03',
    titleEn: 'Install & Turn Off Again',
    titleHi: 'इंस्टॉल के बाद ऑफ़ करें',
    bodyEn: 'Finish installing Study Zone, and optionally turn that browser permission back off anytime afterward.',
    bodyHi: 'Study Zone इंस्टॉल हो जाने के बाद आप उस अनुमति को दोबारा बंद कर सकते हैं।',
  },
];

export const TEAMVB_PROFILE = {
  whoWeAreEn:
    'TEAMVB is the development team behind Study Zone, Kush AI, and Kush AI Studio—connecting everyday learning, AI study help, and creative tools inside one student-first ecosystem.',
  whoWeAreHi:
    'TEAMVB वह डेवलपमेंट टीम है जो Study Zone, Kush AI और Kush AI Studio को एक student-first इकोसिस्टम में जोड़ती है।',
  storyEn:
    'Built around one simple belief—"Ratta nahi, concept clear"—TEAMVB started with the goal of giving students one reliable Android companion instead of scattering notes, books, planners, and doubts across dozens of apps and broken links.',
  storyHi:
    'एक सरल सोच—"रट्टा नहीं, कॉन्सेप्ट क्लियर"—के साथ TEAMVB का उद्देश्य छात्रों को बिखरे हुए ऐप और लिंक की जगह एक भरोसेमंद एंड्रॉइड साथी देना है।',
  missionEn:
    'To make concept-first learning, structured revision, and helpful AI study workflows simple, bilingual (Hindi & English), and smooth on everyday Android phones.',
  missionHi:
    'कॉन्सेप्ट-फर्स्ट पढ़ाई, व्यवस्थित रिवीज़न और उपयोगी AI सहायता को सरल, हिंदी-अंग्रेज़ी और सामान्य एंड्रॉइड फोन के अनुकूल बनाना।',
  visionEn:
    'A connected digital universe where students can learn, clear doubts, stay focused, and explore creative projects honestly—without clutter or misleading promises.',
  visionHi:
    'एक जुड़ा हुआ डिजिटल यूनिवर्स जहाँ छात्र सीखें, डाउट क्लियर करें, फोकस बनाए रखें और रचनात्मक प्रोजेक्ट्स बिना किसी भ्रम या दिखावे के एक्सप्लोर कर सकें।',
  values: [
    {
      titleEn: 'Concept Clarity',
      titleHi: 'कॉन्सेप्ट स्पष्टता',
      bodyEn: 'Understanding why something works matters more than rote memorization.',
      bodyHi: 'रटने से कहीं ज़्यादा ज़रूरी है कि कॉन्सेप्ट जड़ से समझ आए।',
    },
    {
      titleEn: 'Honesty',
      titleHi: 'ईमानदारी',
      bodyEn: 'Unfinished modules are clearly marked; no fake numbers, reviews, or live-chat illusions.',
      bodyHi: 'अधूरे फ़ीचर साफ-साफ दिखाए जाते हैं; कोई नकली नंबर, रिव्यू या झूठी चैट नहीं।',
    },
    {
      titleEn: 'Student-First',
      titleHi: 'छात्र सर्वोपरि',
      bodyEn: 'Clean dark readability, bilingual support, and lightweight performance for everyday devices.',
      bodyHi: 'साफ डार्क इंटरफ़ेस, हिंदी-अंग्रेज़ी विकल्प और सामान्य फोन पर तेज़ अनुभव।',
    },
    {
      titleEn: 'Privacy',
      titleHi: 'गोपनीयता',
      bodyEn: 'Clear settings, official APK distribution, and transparent third-party ownership notices.',
      bodyHi: 'पारदर्शी सेटिंग्स, आधिकारिक APK स्रोत और स्पष्ट थर्ड-पार्टी स्वामित्व सूचना।',
    },
  ],
  roadmap: [
    {
      index: '01',
      titleEn: 'Study Zone Core Reliability',
      titleHi: 'Study Zone कोर मजबूती',
      bodyEn: 'Improving offline PDFs, UP Board hub resources, planner consistency, and smooth WebView performance.',
      bodyHi: 'ऑफ़लाइन PDF, UP Board संसाधन, प्लानर और हल्के प्रदर्शन को लगातार बेहतर बनाना।',
    },
    {
      index: '02',
      titleEn: 'Kush AI Bilingual Workflows',
      titleHi: 'Kush AI हिंदी-हिंग्लिश अनुभव',
      bodyEn: 'Refining all seven Guru modes across text, image, document, and voice learning workflows.',
      bodyHi: 'सात गुरु मोड्स में टेक्स्ट, इमेज, डॉक्यूमेंट और वॉइस पढ़ाई अनुभव को और स्पष्ट बनाना।',
    },
    {
      index: '03',
      titleEn: 'Kush AI Studio Gradual Rollout',
      titleHi: 'Kush AI Studio क्रमिक लॉन्च',
      bodyEn: 'Building AI Photo, Study Studio, Design, Slides, Documents, Photo Lab, and 3D Lab step by step.',
      bodyHi: 'AI Photo, Study Studio, Design, Slides, Documents, Photo Lab और 3D Lab को चरण-दर-चरण तैयार करना।',
    },
  ],
};

