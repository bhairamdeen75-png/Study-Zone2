export type Language = 'en' | 'hi';

export interface CopyBundle {
  nav: {
    studyZone: string;
    kushAi: string;
    studio: string;
    ecosystem: string;
    founders: string;
    support: string;
    download: string;
    home: string;
    teamvb: string;
  };
  hero: {
    kicker: string;
    headline: string;
    supporting: string;
    tagline: string;
    ctaPrimary: string;
    ctaDownload: string;
    ctaKushAi: string;
    ctaStudio: string;
    ctaTeamvb: string;
    scrollIndicator: string;
    mode3d: string;
    mode2d: string;
    reduceMotionOn: string;
    reduceMotionOff: string;
  };
  studyZone: {
    kicker: string;
    heading: string;
    subheading: string;
    phone1Label: string;
    phone1Caption: string;
    phone2Label: string;
    phone2Caption: string;
    enlargeBtn: string;
    explorePageBtn: string;
  };
  kushAi: {
    kicker: string;
    heading: string;
    subheading: string;
    previewNotice: string;
    modesHeading: string;
    capabilitiesHeading: string;
    openAppBtn: string;
    explorePageBtn: string;
  };
  studio: {
    kicker: string;
    heading: string;
    subheading: string;
    availabilityNotice: string;
    distinctionNote: string;
    explorePageBtn: string;
  };
  teamvb: {
    kicker: string;
    heading: string;
    tagline: string;
    description: string;
    philosophyTitle: string;
    philosophyBody: string;
    roadmapTitle: string;
    explorePageBtn: string;
  };
  ecosystem: {
    kicker: string;
    heading: string;
    subheading: string;
    hint: string;
    openSection: string;
  };
  download: {
    kicker: string;
    heading: string;
    body: string;
    primaryBtn: string;
    sourceNote: string;
    popupHeading: string;
    popupBody: string;
    exploreFeatures: string;
    maybeLater: string;
  };
  support: {
    kicker: string;
    heading: string;
    subheading: string;
    formTitle: string;
    formNote: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitBtn: string;
    faqHeading: string;
    directHeading: string;
  };
  footer: {
    motto: string;
    tagline: string;
    productsHeading: string;
    companyHeading: string;
    connectHeading: string;
    privacy: string;
    terms: string;
    advertising: string;
    rights: string;
    transparencyNote: string;
  };
}

export const COPY: Record<Language, CopyBundle> = {
  en: {
    nav: {
      studyZone: 'Study Zone',
      kushAi: 'Kush AI',
      studio: 'Studio',
      ecosystem: 'Ecosystem',
      founders: 'Founders',
      support: 'Support',
      download: 'Download App',
      home: 'Home',
      teamvb: 'TEAMVB',
    },
    hero: {
      kicker: 'Welcome to the Study Zone Universe',
      headline: 'Your World of Learning, AI & Creativity.',
      supporting: 'One ecosystem. Endless possibilities.',
      tagline: 'India ka Trusted Study Companion · Ratta nahi, concept clear.',
      ctaPrimary: 'Explore Study Zone',
      ctaDownload: 'Download the App',
      ctaKushAi: 'Meet Kush AI',
      ctaStudio: 'Enter Kush AI Studio',
      ctaTeamvb: 'Discover TEAMVB',
      scrollIndicator: 'Scroll to explore',
      mode3d: '3D View',
      mode2d: '2D Lite',
      reduceMotionOn: 'Motion Reduced',
      reduceMotionOff: 'Reduce Motion',
    },
    studyZone: {
      kicker: 'Flagship Product',
      heading: 'Study Smarter. Learn Better.',
      subheading: 'Everything a student needs, together in one place.',
      phone1Label: 'Actual App Screenshot',
      phone1Caption: 'Study Zone Home Dashboard — captured directly from the Android app.',
      phone2Label: 'Interactive Feature Preview',
      phone2Caption: 'Structure preview of the selected module. Select any card below to inspect.',
      enlargeBtn: 'Enlarge Screenshot',
      explorePageBtn: 'Explore Full Study Zone Page',
    },
    kushAi: {
      kicker: 'Intelligent Study Companion',
      heading: 'Meet Kush AI',
      subheading: 'Your intelligent companion for learning, thinking and creating.',
      previewNotice:
        'Product Preview Only: This site does not simulate AI answers with hardcoded replies. Download Study Zone to use Kush AI directly inside the app.',
      modesHeading: 'Supported Guru Modes',
      capabilitiesHeading: 'Supported Input Experience',
      openAppBtn: 'Get Study Zone to Use Kush AI',
      explorePageBtn: 'Open Kush AI Details',
    },
    studio: {
      kicker: 'Creative Universe',
      heading: 'Imagine It. Create It.',
      subheading: 'Your ideas deserve a powerful creative workspace.',
      availabilityNotice:
        'Availability Notice: Kush AI Studio is actively evolving. Individual areas are labeled honestly below as In Development, Planned Rollout, or Coming Soon.',
      distinctionNote:
        'AI Photo (original AI-assisted image creation) and Design (logos, posters, banners, certificates, and layouts) are intentionally separate workspaces.',
      explorePageBtn: 'Explore Kush AI Studio',
    },
    teamvb: {
      kicker: 'The Technology Identity',
      heading: 'Meet TEAMVB',
      tagline: 'Build. Learn. Grow.',
      description:
        'TEAMVB is the development identity behind Study Zone and its evolving AI-powered learning and creative ecosystem.',
      philosophyTitle: 'Concept-First Engineering',
      philosophyBody:
        'We focus on practical student utility, transparent release notes, honest product availability, and lightweight performance suited for everyday Android phones.',
      roadmapTitle: 'Ecosystem Direction',
      explorePageBtn: 'Discover TEAMVB Story',
    },
    ecosystem: {
      kicker: 'Interactive 3D Map',
      heading: 'One Connected Digital Ecosystem',
      subheading: 'Select any node in 3D space or below to inspect how Study Zone, Kush AI, and Kush AI Studio connect under TEAMVB.',
      hint: 'Click a product node to focus camera',
      openSection: 'Open Dedicated Page',
    },
    download: {
      kicker: 'Official Android Release',
      heading: 'Your Study Journey Starts Here',
      body: 'Download Study Zone directly from the official TEAMVB GitHub Releases repository and bring your notes, planner, focus timer, UP Board resources, and Kush AI together.',
      primaryBtn: 'Download Latest APK',
      sourceNote: 'Official Source: github.com/bhairamdeen75-png/studyzone-releases',
      popupHeading: 'Your Study Journey Starts Here',
      popupBody: 'Download Study Zone and bring your learning tools together.',
      exploreFeatures: 'Explore Features',
      maybeLater: 'Maybe Later',
    },
    support: {
      kicker: 'Help & Support Centre',
      heading: 'How can we help you?',
      subheading: 'Browse troubleshooting guides, reach official support on Telegram, or prepare an email directly to teamvb27@gmail.com.',
      formTitle: 'Email Support Builder',
      formNote:
        'Because this static site has no private mail server configured, submitting validates your message and opens your email client addressed to teamvb27@gmail.com.',
      nameLabel: 'Your Name',
      emailLabel: 'Email Address',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      submitBtn: 'Open in Email App',
      faqHeading: 'Frequently Asked Questions',
      directHeading: 'Direct Support Channels',
    },
    footer: {
      motto: 'Ratta nahi, concept clear.',
      tagline: 'Learn. Create. Explore. Build.',
      productsHeading: 'Ecosystem',
      companyHeading: 'Resources & Legal',
      connectHeading: 'Connect',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      advertising: 'Advertising Disclosure',
      rights: 'TEAMVB · Official Study Zone Digital Ecosystem',
      transparencyNote:
        'No fabricated ratings, user counts, or third-party ownership claims. Download APKs only from official TEAMVB GitHub Releases.',
    },
  },
  hi: {
    nav: {
      studyZone: 'स्टडी ज़ोन',
      kushAi: 'कुश एआई',
      studio: 'स्टूडियो',
      ecosystem: 'इकोसिस्टम',
      founders: 'फाउंडर्स',
      support: 'सहायता',
      download: 'ऐप डाउनलोड',
      home: 'होम',
      teamvb: 'TEAMVB',
    },
    hero: {
      kicker: 'स्टडी ज़ोन यूनिवर्स में आपका स्वागत है',
      headline: 'सीखने, एआई और रचनात्मकता की आपकी दुनिया।',
      supporting: 'एक इकोसिस्टम। अनंत संभावनाएं।',
      tagline: 'India ka Trusted Study Companion · रट्टा नहीं, कॉन्सेप्ट क्लियर।',
      ctaPrimary: 'Study Zone देखें',
      ctaDownload: 'ऐप डाउनलोड करें',
      ctaKushAi: 'Kush AI से मिलें',
      ctaStudio: 'Kush AI Studio',
      ctaTeamvb: 'TEAMVB को जानें',
      scrollIndicator: 'एक्सप्लोर करने के लिए स्क्रॉल करें',
      mode3d: '3D दृश्य',
      mode2d: '2D लाइट',
      reduceMotionOn: 'एनीमेशन कम है',
      reduceMotionOff: 'एनीमेशन कम करें',
    },
    studyZone: {
      kicker: 'प्रमुख उत्पाद',
      heading: 'बेहतर पढ़ें। समझकर सीखें।',
      subheading: 'एक विद्यार्थी को जो कुछ भी चाहिए, सब एक जगह।',
      phone1Label: 'असली ऐप स्क्रीनशॉट',
      phone1Caption: 'Study Zone होम डैशबोर्ड — सीधे एंड्रॉइड ऐप से लिया गया स्क्रीनशॉट।',
      phone2Label: 'इंटरैक्टिव फ़ीचर प्रीव्यू',
      phone2Caption: 'चुने गए मॉड्यूल की संरचना का प्रीव्यू। नीचे कोई भी कार्ड चुनें।',
      enlargeBtn: 'स्क्रीनशॉट बड़ा करें',
      explorePageBtn: 'पूरा Study Zone पृष्ठ देखें',
    },
    kushAi: {
      kicker: 'बुद्धिमान अध्ययन साथी',
      heading: 'Kush AI से मिलें',
      subheading: 'सीखने, सोचने और बनाने के लिए आपका बुद्धिमान साथी।',
      previewNotice:
        'केवल उत्पाद प्रीव्यू: यह वेबसाइट नकली उत्तर नहीं दिखाती। ऐप के भीतर Kush AI उपयोग करने के लिए Study Zone डाउनलोड करें।',
      modesHeading: 'समर्थित गुरु मोड्स',
      capabilitiesHeading: 'समर्थित इनपुट अनुभव',
      openAppBtn: 'Kush AI के लिए Study Zone डाउनलोड करें',
      explorePageBtn: 'Kush AI विवरण खोलें',
    },
    studio: {
      kicker: 'क्रिएटिव यूनिवर्स',
      heading: 'सोचिए। बनाइए।',
      subheading: 'आपके विचारों को चाहिए एक सशक्त रचनात्मक कार्यक्षेत्र।',
      availabilityNotice:
        'उपलब्धता सूचना: Kush AI Studio सक्रिय रूप से विकसित हो रहा है। प्रत्येक क्षेत्र की वास्तविक स्थिति स्पष्ट रूप से दिखाई गई है।',
      distinctionNote:
        'AI Photo (मौलिक एआई इमेज निर्माण) और Design (लोगो, पोस्टर, बैनर, प्रमाणपत्र) अलग-अलग कार्यक्षेत्र हैं।',
      explorePageBtn: 'Kush AI Studio देखें',
    },
    teamvb: {
      kicker: 'प्रौद्योगिकी पहचान',
      heading: 'TEAMVB से मिलें',
      tagline: 'Build. Learn. Grow.',
      description:
        'TEAMVB, Study Zone और इसके विकासशील एआई-सहायता प्राप्त लर्निंग व क्रिएटिव इकोसिस्टम के पीछे की डेवलपमेंट पहचान है।',
      philosophyTitle: 'कॉन्सेप्ट-फर्स्ट इंजीनियरिंग',
      philosophyBody:
        'हम छात्रों की वास्तविक उपयोगिता, पारदर्शी अपडेट, ईमानदार फ़ीचर स्थिति और सामान्य एंड्रॉइड फोन पर तेज़ प्रदर्शन पर ध्यान देते हैं।',
      roadmapTitle: 'इकोसिस्टम दिशा',
      explorePageBtn: 'TEAMVB कहानी पढ़ें',
    },
    ecosystem: {
      kicker: 'इंटरैक्टिव 3D मानचित्र',
      heading: 'एक जुड़ा हुआ डिजिटल इकोसिस्टम',
      subheading: 'किसी भी नोड को 3D में या नीचे चुनकर देखें कि Study Zone, Kush AI और Kush AI Studio कैसे TEAMVB से जुड़े हैं।',
      hint: 'कैमरा फोकस करने के लिए नोड चुनें',
      openSection: 'समर्पित पृष्ठ खोलें',
    },
    download: {
      kicker: 'आधिकारिक एंड्रॉइड रिलीज़',
      heading: 'आपकी पढ़ाई की यात्रा यहाँ से शुरू होती है',
      body: 'आधिकारिक TEAMVB GitHub Releases से सीधे Study Zone डाउनलोड करें और अपने नोट्स, प्लानर, फोकस टाइमर, यूपी बोर्ड संसाधन और Kush AI को एक साथ पाएं।',
      primaryBtn: 'नवीनतम APK डाउनलोड करें',
      sourceNote: 'आधिकारिक स्रोत: github.com/bhairamdeen75-png/studyzone-releases',
      popupHeading: 'आपकी पढ़ाई की यात्रा यहाँ से शुरू होती है',
      popupBody: 'Study Zone डाउनलोड करें और अपने सभी लर्निंग टूल एक साथ लाएं।',
      exploreFeatures: 'फ़ीचर्स देखें',
      maybeLater: 'बाद में',
    },
    support: {
      kicker: 'सहायता एवं समर्थन केंद्र',
      heading: 'हम आपकी क्या मदद कर सकते हैं?',
      subheading: 'सामान्य समस्या समाधान देखें, Telegram पर संपर्क करें या teamvb27@gmail.com को ईमेल भेजने के लिए संदेश तैयार करें।',
      formTitle: 'ईमेल सहायता फ़ॉर्म',
      formNote:
        'इस स्टैटिक वेबसाइट पर कोई निजी मेल सर्वर सेट नहीं है, इसलिए सबमिट करने पर संदेश सत्यापित होकर आपके ईमेल ऐप में teamvb27@gmail.com के लिए खुलता है।',
      nameLabel: 'आपका नाम',
      emailLabel: 'ईमेल पता',
      subjectLabel: 'विषय',
      messageLabel: 'संदेश',
      submitBtn: 'ईमेल ऐप में खोलें',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      directHeading: 'सीधे संपर्क माध्यम',
    },
    footer: {
      motto: 'रट्टा नहीं, कॉन्सेप्ट क्लियर।',
      tagline: 'Learn. Create. Explore. Build.',
      productsHeading: 'इकोसिस्टम',
      companyHeading: 'संसाधन एवं नियम',
      connectHeading: 'जुड़ें',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम एवं शर्तें',
      advertising: 'विज्ञापन प्रकटीकरण',
      rights: 'TEAMVB · आधिकारिक Study Zone डिजिटल इकोसिस्टम',
      transparencyNote:
        'कोई नकली रेटिंग, उपयोगकर्ता आँकड़े या तृतीय-पक्ष स्वामित्व दावे नहीं। APK केवल आधिकारिक TEAMVB GitHub Releases से ही डाउनलोड करें।',
    },
  },
};
