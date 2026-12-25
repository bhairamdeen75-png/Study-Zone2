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
  liveSite: 'https://bhairamdeen75-png.github.io/Study-Zone/',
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
  },
  {
    id: 'search-engine',
    name: 'Search Engine',
    nameHi: 'सर्च इंजन',
    summaryEn: 'Structured lookup mode built to help students discover facts, references, and clear summaries quickly.',
    summaryHi: 'तथ्य, संदर्भ और स्पष्ट सारांश जल्दी खोजने के लिए तैयार मोड।',
    capabilities: ['Topic lookups', 'Structured summaries', 'Study references'],
    accentHex: '#06b6d4',
  },
  {
    id: 'read-best',
    name: 'Read Best',
    nameHi: 'रीड बेस्ट',
    summaryEn: 'Designed for deep reading, simplifying dense chapters, and breaking down supported documents.',
    summaryHi: 'गहन पठन, कठिन अध्यायों को सरल करने और समर्थित दस्तावेज़ों को समझने के लिए।',
    capabilities: ['Document assistance', 'Chapter breakdown', 'Revision points'],
    accentHex: '#3b82f6',
  },
  {
    id: 'coding-reasoning',
    name: 'Coding & Reasoning',
    nameHi: 'कोडिंग और रीज़निंग',
    summaryEn: 'Step-by-step analytical thinking for logical problems, mathematics derivations, and algorithmic reasoning.',
    summaryHi: 'तार्किक प्रश्नों, गणितीय व्युत्पत्तियों और एल्गोरिदम समझ के लिए चरण-दर-चरण विश्लेषण।',
    capabilities: ['Step-by-step logic', 'Math derivations', 'Problem decomposition'],
    accentHex: '#8b5cf6',
  },
  {
    id: 'programming',
    name: 'Programming',
    nameHi: 'प्रोग्रामिंग',
    summaryEn: 'Focused coding support to learn syntax, understand errors, and write cleaner programs.',
    summaryHi: 'सिंटैक्स सीखने, त्रुटियों को समझने और बेहतर कोड लिखने के लिए केंद्रित सहायता।',
    capabilities: ['Code walkthroughs', 'Error debugging', 'Language fundamentals'],
    accentHex: '#2563eb',
  },
  {
    id: 'fast-response',
    name: 'Fast Response',
    nameHi: 'फास्ट रिस्पॉन्स',
    summaryEn: 'Concise, direct answers tailored for quick revisions right before tests or study blocks.',
    summaryHi: 'परीक्षा या अध्ययन सत्र से ठीक पहले त्वरित पुनरावृत्ति के लिए संक्षिप्त उत्तर।',
    capabilities: ['Rapid recap', 'Concise answers', 'Voice input ready'],
    accentHex: '#ec4899',
  },
  {
    id: 'photo-understanding',
    name: 'Photo and Image Understanding',
    nameHi: 'फोटो और इमेज समझ',
    summaryEn: 'Attach question photos or diagrams to explore explanations of visual problems directly.',
    summaryHi: 'दृश्य प्रश्नों की व्याख्या के लिए प्रश्न की फोटो या आरेख संलग्न करें।',
    capabilities: ['Image attachments', 'Diagram reading', 'Visual doubt help'],
    accentHex: '#06b6d4',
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
