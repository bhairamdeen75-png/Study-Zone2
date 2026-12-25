/**
 * Expanded, honest product documentation content for dedicated pages.
 * Strictly zero invented statistics, company registrations, revenues,
 * testimonials, partnerships, or third-party ownership claims.
 */

export interface DetailedFeature {
  index: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  benefitEn: string;
  benefitHi: string;
  category: 'Core' | 'Store' | 'Community' | 'Productivity' | 'Account';
}

export const STUDY_ZONE_FULL_FEATURES: DetailedFeature[] = [
  {
    index: '01',
    titleEn: 'About Study Zone',
    titleHi: 'Study Zone के बारे में',
    summaryEn:
      'Study Zone is the flagship Android learning companion developed under TEAMVB to bring everyday study resources, planning tools, and AI-assisted doubt support into one focused app.',
    summaryHi:
      'Study Zone, TEAMVB का प्रमुख एंड्रॉइड लर्निंग ऐप है जो दैनिक अध्ययन संसाधन, प्लानिंग टूल और एआई-सहायता प्राप्त शंका समाधान को एक जगह लाता है।',
    benefitEn: 'Reduces app switching so students stay focused on concepts rather than searching across scattered links.',
    benefitHi: 'अलग-अलग ऐप बदलने की झंझट कम करता है ताकि छात्र सीधे कॉन्सेप्ट पर ध्यान दे सकें।',
    category: 'Core',
  },
  {
    index: '02',
    titleEn: 'Student Learning Experience',
    titleHi: 'छात्र लर्निंग अनुभव',
    summaryEn:
      'Built around the motto "Ratta nahi, concept clear," Study Zone balances reading, visual learning, practice questions, and revision habits with clean bilingual English and Hindi switching.',
    summaryHi:
      '"रट्टा नहीं, कॉन्सेप्ट क्लियर" विचार पर आधारित Study Zone अंग्रेज़ी और हिंदी भाषा स्विच के साथ पढ़ने, अभ्यास और दोहराव को सरल बनाता है।',
    benefitEn: 'Comfortable dark theme interface suited for long evening study sessions on everyday Android phones.',
    benefitHi: 'शाम और रात की लंबी पढ़ाई के लिए सामान्य एंड्रॉइड फोन पर आरामदायक डार्क इंटरफ़ेस।',
    category: 'Core',
  },
  {
    index: '03',
    titleEn: 'Home Dashboard',
    titleHi: 'होम डैशबोर्ड',
    summaryEn:
      'The landing screen brings together Study Mode, daily prep guidance, the direct Kush AI question bar, subject doubt shortcuts (Physics, Maths, Chemistry), and Quick Access icons.',
    summaryHi:
      'होम स्क्रीन पर स्टडी मोड, दैनिक तैयारी कार्ड, सीधा Kush AI प्रश्न बार, विषय शॉर्टकट और क्विक एक्सेस आइकन एक साथ मिलते हैं।',
    benefitEn: 'Start any study session in a single tap without digging through nested menus.',
    benefitHi: 'जटिल मेनू में गए बिना एक टैप में अपना अध्ययन सत्र शुरू करें।',
    category: 'Core',
  },
  {
    index: '04',
    titleEn: 'PDF Notes',
    titleHi: 'पीडीएफ नोट्स',
    summaryEn:
      'Structured chapter notes and revision sheets organized so students can inspect, download, and read documents inside the app whenever needed.',
    summaryHi:
      'अध्याय-वार नोट्स और रिवीज़न शीट जिन्हें आवश्यकता पड़ने पर ऐप में डाउनलोड कर पढ़ा जा सकता है।',
    benefitEn: 'Keeps core study notes organized locally for quick revision before class tests.',
    benefitHi: 'टेस्ट से पहले तेज़ दोहराव के लिए महत्वपूर्ण नोट्स स्थानीय रूप से व्यवस्थित रहते हैं।',
    category: 'Core',
  },
  {
    index: '05',
    titleEn: 'Video Lectures',
    titleHi: 'वीडियो लेक्चर',
    summaryEn:
      'Concept-oriented video learning resources paired alongside notes and practice sets for clearer visual understanding.',
    summaryHi:
      'स्पष्ट दृश्य समझ के लिए नोट्स और अभ्यास प्रश्नों के साथ जुड़े वीडियो अध्ययन संसाधन।',
    benefitEn: 'Helpful when written definitions alone feel abstract or difficult to visualize.',
    benefitHi: 'जब केवल पढ़कर समझना कठिन लगे तो वीडियो व्याख्या कॉन्सेप्ट स्पष्ट करती है।',
    category: 'Core',
  },
  {
    index: '06',
    titleEn: 'Practice Tests',
    titleHi: 'अभ्यास टेस्ट',
    summaryEn:
      'Self-check question practice designed to reinforce comprehension after reading a chapter or watching a lecture.',
    summaryHi:
      'अध्याय पढ़ने या लेक्चर देखने के बाद समझ की जाँच करने के लिए अभ्यास प्रश्न।',
    benefitEn: 'Turns passive reading into active recall and highlights topics needing revision.',
    benefitHi: 'निष्क्रिय पढ़ने को सक्रिय अभ्यास में बदलता है और कमज़ोर विषय पहचानने में मदद करता है।',
    category: 'Core',
  },
  {
    index: '07',
    titleEn: 'Books Store',
    titleHi: 'बुक्स स्टोर',
    summaryEn:
      'Browse books, modules, and test series with search, detailed descriptions, ratings where available, download controls, and direct access to the built-in PDF reader.',
    summaryHi:
      'खोज, विस्तृत जानकारी, उपलब्ध रेटिंग, डाउनलोड विकल्प और इन-बिल्ट पीडीएफ रीडर के साथ किताबें, मॉड्यूल और टेस्ट सीरीज़ देखें।',
    benefitEn: 'Discover and open study books without leaving the Study Zone workspace.',
    benefitHi: 'Study Zone छोड़े बिना अध्ययन पुस्तकें खोजें और खोलें।',
    category: 'Store',
  },
  {
    index: '08',
    titleEn: 'Modules',
    titleHi: 'मॉड्यूल',
    summaryEn:
      'Topic-grouped study modules inside the Store that bundle structured explanations, key formulas, and exam-oriented practice.',
    summaryHi:
      'स्टोर में विषय-आधारित मॉड्यूल जो संरचित व्याख्या, मुख्य सूत्र और परीक्षा-केंद्रित अभ्यास एक साथ देते हैं।',
    benefitEn: 'Easier to track progress unit by unit instead of managing loose files.',
    benefitHi: 'अलग-अलग फ़ाइलों की तुलना में यूनिट के अनुसार प्रगति ट्रैक करना आसान होता है।',
    category: 'Store',
  },
  {
    index: '09',
    titleEn: 'Test Series',
    titleHi: 'टेस्ट सीरीज़',
    summaryEn:
      'Organized test series collections aimed at helping students prepare systematically across full syllabi.',
    summaryHi:
      'संपूर्ण पाठ्यक्रम की व्यवस्थित तैयारी के लिए तैयार टेस्ट सीरीज़ संग्रह।',
    benefitEn: 'Builds familiarity with timed question formats ahead of board and school exams.',
    benefitHi: 'बोर्ड और स्कूल परीक्षाओं से पहले समयबद्ध प्रश्न पैटर्न का अभ्यास कराता है।',
    category: 'Store',
  },
  {
    index: '10',
    titleEn: 'Downloads',
    titleHi: 'डाउनलोड्स',
    summaryEn:
      'Dedicated offline library listing downloaded PDFs, books, and modules with quick resume access and clean file management.',
    summaryHi:
      'डाउनलोड की गई पीडीएफ, किताबों और मॉड्यूल की ऑफ़लाइन लाइब्रेरी ताकि तुरंत पढ़ना शुरू किया जा सके।',
    benefitEn: 'Read saved materials even when mobile connectivity is weak or turned off.',
    benefitHi: 'कम या बंद इंटरनेट में भी सहेजी गई सामग्री आसानी से पढ़ें।',
    category: 'Store',
  },
  {
    index: '11',
    titleEn: 'UP Board Study Hub',
    titleHi: 'यूपी बोर्ड स्टडी हब',
    summaryEn:
      'Dedicated space for UP Board Class 10 and Class 12 learners featuring exam time tables, short notes, books, model papers, unsolved papers, and transparent point-based unlocking.',
    summaryHi:
      'यूपी बोर्ड कक्षा 10 और 12 के छात्रों के लिए टाइम टेबल, शॉर्ट नोट्स, किताबें, मॉडल पेपर, अनसॉल्व्ड पेपर और पारदर्शी पॉइंट-आधारित अनलॉक।',
    benefitEn: 'Everything required for board revision grouped clearly by class and subject.',
    benefitHi: 'बोर्ड पुनरावृत्ति की सभी आवश्यक सामग्री कक्षा और विषय के अनुसार एक जगह।',
    category: 'Core',
  },
  {
    index: '12',
    titleEn: 'Points and Referral System',
    titleHi: 'पॉइंट्स और रेफरल सिस्टम',
    summaryEn:
      'Transparent in-app balance system enabling students to track earned points inside My Balance and unlock eligible bonus resources without hidden steps.',
    summaryHi:
      'पारदर्शी इन-ऐप बैलेंस सिस्टम जिससे छात्र My Balance में अपने पॉइंट्स देख सकते हैं और योग्य अतिरिक्त संसाधन अनलॉक कर सकते हैं।',
    benefitEn: 'Gives students a clear way to engage with optional extras inside the ecosystem.',
    benefitHi: 'इकोसिस्टम में अतिरिक्त संसाधनों तक पहुँचने का स्पष्ट तरीका प्रदान करता है।',
    category: 'Account',
  },
  {
    index: '13',
    titleEn: 'Live Chat',
    titleHi: 'लाइव चैट',
    summaryEn:
      'Student community messaging interface featuring profile management, threaded replies, and available message delivery status indicators.',
    summaryHi:
      'प्रोफ़ाइल प्रबंधन, रिप्लाई और उपलब्ध मैसेज डिलीवरी स्थिति के साथ छात्र समुदाय चैट इंटरफ़ेस।',
    benefitEn: 'Encourages peer discussion and collaborative doubt clearing among students.',
    benefitHi: 'छात्रों के बीच विषय चर्चा और सहयोगी शंका समाधान को बढ़ावा देता है।',
    category: 'Community',
  },
  {
    index: '14',
    titleEn: 'Focus Timer',
    titleHi: 'फोकस टाइमर',
    summaryEn:
      'Pomodoro-style timer combining focused study blocks, short breaks, long breaks, study statistics, and daily study streaks.',
    summaryHi:
      'पोमोडोरो-आधारित टाइमर जिसमें फोकस सत्र, छोटे/लंबे ब्रेक, अध्ययन आँकड़े और दैनिक स्ट्रीक्स शामिल हैं।',
    benefitEn: 'Helps curb phone distractions and builds sustainable study stamina.',
    benefitHi: 'फोन से होने वाला भटकाव कम करता है और नियमित अध्ययन की आदत बनाता है।',
    category: 'Productivity',
  },
  {
    index: '15',
    titleEn: 'Study Planner',
    titleHi: 'स्टडी प्लानर',
    summaryEn:
      'Subject-based task manager supporting schedules, recurring revision routines, and study reminders.',
    summaryHi:
      'शेड्यूल, नियमित रिवीज़न कार्यों और रिमाइंडर के समर्थन वाला विषयवार कार्य प्रबंधक।',
    benefitEn: 'Breaks large exam syllabi into achievable daily checklists.',
    benefitHi: 'बड़े पाठ्यक्रम को छोटे, पूरे किए जा सकने वाले दैनिक लक्ष्यों में बांटता है।',
    category: 'Productivity',
  },
  {
    index: '16',
    titleEn: 'Widgets',
    titleHi: 'विजेट्स',
    summaryEn:
      'Quick-glance home helpers designed to surface key study routines, reminders, or focus tools faster on supported screens.',
    summaryHi:
      'समर्थित स्क्रीन पर मुख्य अध्ययन रूटीन, रिमाइंडर और फोकस टूल जल्दी दिखाने वाले सहायक विजेट्स।',
    benefitEn: 'Keeps daily study goals visible at a glance.',
    benefitHi: 'दैनिक अध्ययन लक्ष्य एक नज़र में सामने रखता है।',
    category: 'Productivity',
  },
  {
    index: '17',
    titleEn: 'Privacy and Security',
    titleHi: 'गोपनीयता और सुरक्षा',
    summaryEn:
      'Dedicated Settings controls covering app privacy details, transparent disclosures, and secure handling of user preferences.',
    summaryHi:
      'सेटिंग्स में गोपनीयता जानकारी, पारदर्शी प्रकटीकरण और उपयोगकर्ता प्राथमिकताओं की सुरक्षित व्यवस्था।',
    benefitEn: 'Helps students understand how app features and permissions operate.',
    benefitHi: 'छात्रों को यह समझने में मदद करता है कि ऐप फ़ीचर्स और अनुमतियाँ कैसे काम करती हैं।',
    category: 'Account',
  },
  {
    index: '18',
    titleEn: 'Account Settings',
    titleHi: 'अकाउंट सेटिंग्स',
    summaryEn:
      'Manage profile information, My Balance, My Downloads, notifications, language switching, and app preferences from one organized menu.',
    summaryHi:
      'एक ही व्यवस्थित मेनू से प्रोफ़ाइल, माय बैलेंस, माय डाउनलोड, सूचनाएं, भाषा और ऐप प्राथमिकताएं प्रबंधित करें।',
    benefitEn: 'Gives full everyday control over how Study Zone behaves on your device.',
    benefitHi: 'आपके डिवाइस पर Study Zone के उपयोग पर पूरा नियंत्रण देता है।',
    category: 'Account',
  },
];

export const BOOKS_STORE_HIGHLIGHTS = [
  {
    titleEn: 'Search & Filter Catalog',
    titleHi: 'कैटलॉग खोज और फ़िल्टर',
    bodyEn: 'Quickly locate books, modules, and test series by subject or title without endlessly scrolling.',
    bodyHi: 'बिना लंबी स्क्रॉलिंग के विषय या शीर्षक के आधार पर किताबें, मॉड्यूल और टेस्ट सीरीज़ खोजें।',
  },
  {
    titleEn: 'Book Details & Available Ratings',
    titleHi: 'पुस्तक विवरण और उपलब्ध रेटिंग',
    bodyEn: 'Review clear metadata, descriptions, file details, and ratings where available before downloading.',
    bodyHi: 'डाउनलोड करने से पहले स्पष्ट विवरण, फ़ाइल जानकारी और जहाँ उपलब्ध हो वहाँ रेटिंग देखें।',
  },
  {
    titleEn: 'Built-in PDF Reader',
    titleHi: 'इन-बिल्ट पीडीएफ रीडर',
    bodyEn: 'Read downloaded PDFs directly inside Study Zone with smooth page navigation, pinch/button zoom, and resume reading.',
    bodyHi: 'पेज नेविगेशन, ज़ूम और वहीं से दोबारा पढ़ने की सुविधा के साथ सीधे Study Zone में पीडीएफ पढ़ें।',
  },
  {
    titleEn: 'Offline Downloads Library',
    titleHi: 'ऑफ़लाइन डाउनलोड लाइब्रेरी',
    bodyEn: 'Every downloaded book, module, and paper stays neatly organized inside My Downloads for offline access.',
    bodyHi: 'हर डाउनलोड की गई किताब, मॉड्यूल और पेपर ऑफ़लाइन पढ़ने के लिए My Downloads में सुरक्षित रहता है।',
  },
];

export const STUDIO_FULL_AREAS = [
  {
    id: 'ai-photo',
    index: '01',
    title: 'AI Photo',
    titleHi: 'एआई फोटो',
    statusEn: 'In Development',
    statusHi: 'विकास में',
    summaryEn:
      'A dedicated creative workspace for generating original visual concepts via AI assistance, cleanly separated from manual layout tools so ideas stay uncluttered.',
    summaryHi:
      'मौलिक दृश्य विचारों के लिए एआई-सहायता प्राप्त निर्माण क्षेत्र, जिसे मैनुअल डिज़ाइन टूल से स्पष्ट रूप से अलग रखा गया है।',
    points: ['Original concept exploration', 'Prompt-based image ideation', 'Distinct from Design workspace'],
    accentHex: '#d946ef',
  },
  {
    id: 'design',
    index: '02',
    title: 'Design',
    titleHi: 'डिज़ाइन',
    statusEn: 'Planned Rollout',
    statusHi: 'क्रमिक लॉन्च',
    summaryEn:
      'Structured layout editor focused on logos, posters, banners, event certificates, and social graphics with clean visual hierarchy.',
    summaryHi:
      'लोगो, पोस्टर, बैनर, प्रमाणपत्र और सोशल ग्राफिक्स बनाने के लिए संरचित लेआउट एडिटर।',
    points: ['Logos & Marks', 'Posters & Banners', 'Certificates', 'Custom Graphics'],
    accentHex: '#06b6d4',
  },
  {
    id: 'study-studio',
    index: '03',
    title: 'Study Studio',
    titleHi: 'स्टडी स्टूडियो',
    statusEn: 'In Development',
    statusHi: 'विकास में',
    summaryEn:
      'Visual education toolkit helping students transform dense chapters into clear diagrams, mind maps, historical timelines, and quick formula sheets.',
    summaryHi:
      'कठिन अध्यायों को स्पष्ट आरेख, माइंड मैप, टाइमलाइन और फ़ॉर्मूला शीट में बदलने का शैक्षिक टूलकिट।',
    points: ['Concept Diagrams', 'Mind Maps', 'Study Timelines', 'Formula Sheets'],
    accentHex: '#3b82f6',
  },
  {
    id: 'slides',
    index: '04',
    title: 'Slides',
    titleHi: 'स्लाइड्स',
    statusEn: 'Planned Rollout',
    statusHi: 'क्रमिक लॉन्च',
    summaryEn:
      'Create and arrange clean presentation decks for school seminars, science projects, and revision summaries.',
    summaryHi:
      'स्कूल सेमिनार, विज्ञान प्रोजेक्ट और रिवीज़न सारांश के लिए स्पष्ट प्रेजेंटेशन डेक बनाएं।',
    points: ['Structured slide templates', 'Typography presets', 'Easy deck editing'],
    accentHex: '#8b5cf6',
  },
  {
    id: 'documents',
    index: '05',
    title: 'Documents',
    titleHi: 'डॉक्यूमेंट्स',
    statusEn: 'Planned Rollout',
    statusHi: 'क्रमिक लॉन्च',
    summaryEn:
      'Document-first workspace built for clean project reports, structured handwritten-style notes, and printable revision sheets.',
    summaryHi:
      'प्रोजेक्ट रिपोर्ट, व्यवस्थित नोट्स और प्रिंट करने योग्य रिवीज़न शीट के लिए दस्तावेज़ कार्यक्षेत्र।',
    points: ['Clean report drafting', 'Structured headings', 'Export-friendly layouts'],
    accentHex: '#2563eb',
  },
  {
    id: 'photo-lab',
    index: '06',
    title: 'Photo Lab',
    titleHi: 'फोटो लैब',
    statusEn: 'Coming Soon',
    statusHi: 'जल्द आ रहा है',
    summaryEn:
      'Focused editing controls for sharpening clarity, adjusting framing, and refining visual assets created inside Studio.',
    summaryHi:
      'स्पष्टता बढ़ाने, फ्रेमिंग सुधारने और दृश्य एसेट निखारने के लिए केंद्रित एडिटिंग टूल।',
    points: ['Clarity & tone tuning', 'Crop & framing presets', 'Asset polish utilities'],
    accentHex: '#ec4899',
  },
  {
    id: '3d-lab',
    index: '07',
    title: '3D Lab',
    titleHi: '3D लैब',
    statusEn: 'Coming Soon',
    statusHi: 'जल्द आ रहा है',
    summaryEn:
      'Interactive space for exploring three-dimensional shapes, spatial ideas, and visual models directly in the workspace.',
    summaryHi:
      'कार्यक्षेत्र में ही त्रि-आयामी आकृतियों, स्थानिक विचारों और विज़ुअल मॉडल्स का अन्वेषण करने की जगह।',
    points: ['Interactive 3D previews', 'Geometric exploration', 'Spatial concept learning'],
    accentHex: '#06b6d4',
  },
  {
    id: 'projects',
    index: '08',
    title: 'Projects',
    titleHi: 'प्रोजेक्ट्स',
    statusEn: 'Planned Rollout',
    statusHi: 'क्रमिक लॉन्च',
    summaryEn:
      'Central organizer where saved posters, presentations, diagrams, and drafts stay sorted by subject or creative goal.',
    summaryHi:
      'केंद्रीय लाइब्रेरी जहाँ सहेजे गए पोस्टर, स्लाइड्स, आरेख और ड्राफ्ट विषय के अनुसार व्यवस्थित रहते हैं।',
    points: ['Unified creative library', 'Quick draft reopening', 'Subject folders'],
    accentHex: '#a855f7',
  },
  {
    id: 'brand-kit',
    index: '09',
    title: 'Brand Kit',
    titleHi: 'ब्रांड किट',
    statusEn: 'Planned Rollout',
    statusHi: 'क्रमिक लॉन्च',
    summaryEn:
      'Save reusable color palettes, logo marks, and font pairings so clubs, student teams, and creators stay visually consistent.',
    summaryHi:
      'पुनः उपयोग किए जा सकने वाले रंग पैलेट, लोगो और फ़ॉन्ट पेयरिंग सुरक्षित रखें।',
    points: ['Reusable color palettes', 'Stored logo marks', 'Consistent font pairings'],
    accentHex: '#7c3aed',
  },
];

export const MISSING_SCREENSHOT_NOTES = [
  'Kush AI chat screenshot',
  'Kush AI attachment menu screenshot',
  'Books Store screenshot',
  'Book details screenshot',
  'Settings screenshot',
];
