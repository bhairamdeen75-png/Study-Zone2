export type PrivacyBlock =
  | { type: "p"; text: string }
  | { type: "subheading"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  blocks: PrivacyBlock[];
}

export interface PrivacyPolicyDocument {
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  version: string;
  website: string;
  supportEmail: string;
  primaryBrand: string;
  application: string;
  sections: PrivacySection[];
  closingSignature: string[];
}

export const PRIVACY_POLICY: PrivacyPolicyDocument = {
  "title": "PRIVACY POLICY",
  "subtitle": "TEAMVB – Study Zone, Kush AI, Kush AI Studio and Related Digital Services",
  "effectiveDate": "26 December 2026",
  "lastUpdated": "26 December 2026",
  "version": "1.0",
  "website": "https://teamvbstudyzone.vercel.app/",
  "supportEmail": "teamvb27@gmail.com",
  "primaryBrand": "TEAMVB",
  "application": "Study Zone – Your Smart Study Companion",
  "sections": [
    {
      "id": "section-1",
      "number": "1",
      "title": "INTRODUCTION",
      "blocks": [
        {
          "type": "p",
          "text": "Welcome to TEAMVB."
        },
        {
          "type": "p",
          "text": "TEAMVB is the development identity behind Study Zone and its related educational, artificial intelligence, creative and digital services. Our objective is to make learning resources, AI-assisted educational tools and useful digital experiences accessible through a unified ecosystem."
        },
        {
          "type": "p",
          "text": "This Privacy Policy explains how information may be accessed, collected, received, stored, processed, used, disclosed, transferred and deleted when people visit our websites, download or use the Study Zone Android application, communicate through our support channels, use Kush AI, explore Kush AI Studio or interact with other TEAMVB services."
        },
        {
          "type": "p",
          "text": "We believe that privacy should be understandable, transparent and considered throughout the development of digital products. Users should be able to understand what information is required to use a feature, why that information is needed, how it may be processed, which third parties may receive it and what choices are available."
        },
        {
          "type": "p",
          "text": "Our services may include account registration, educational content, AI-assisted conversations, image and document inputs, community communication, study planning, advertisements, referrals, downloads and other interactive tools. Different services may process different categories of information. A user who visits our website without signing in may have a different data experience from a person who registers an account and uses the application."
        },
        {
          "type": "p",
          "text": "This Policy is intended to describe the privacy practices associated with the TEAMVB ecosystem as accurately as possible. It should be read together with any separate notices, permission explanations, consent screens, application settings and third-party provider policies shown when a particular feature is used."
        },
        {
          "type": "p",
          "text": "This document does not mean that every feature described is available in every version of every service. Some functionality may be introduced gradually, changed, restricted or discontinued. Where a feature is not available, the corresponding processing should not take place merely because it is described as a future possibility."
        },
        {
          "type": "p",
          "text": "Privacy practices also depend on the actual technical configuration of the released application. If a provider, SDK, analytics service, hosting service or AI model is added or removed, this Policy and the relevant disclosures must be reviewed and updated."
        },
        {
          "type": "p",
          "text": "By accessing or using a TEAMVB service, you acknowledge that you have had an opportunity to read this Policy. Where applicable law requires consent, the appropriate consent must be obtained through the relevant consent mechanism. Simply visiting a website or installing an application does not replace a consent requirement imposed by law."
        },
        {
          "type": "p",
          "text": "Our guiding principle is simple: collect only information that is reasonably necessary for a disclosed purpose, explain the role of service providers, protect information through reasonable safeguards and provide appropriate ways to contact us about privacy questions."
        }
      ]
    },
    {
      "id": "section-2",
      "number": "2",
      "title": "ABOUT TEAMVB",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB is the brand and development identity associated with Study Zone and related products."
        },
        {
          "type": "p",
          "text": "The TEAMVB ecosystem may include:"
        },
        {
          "type": "ul",
          "items": [
            "Study Zone, an Android application for learning and study productivity.",
            "Kush AI, an AI-assisted learning and question-answering experience.",
            "Kush AI Studio, a creative workspace intended to support visual and educational creation.",
            "TEAMVB websites and public product information pages.",
            "Related documentation, support channels and community resources."
          ]
        },
        {
          "type": "p",
          "text": "TEAMVB aims to develop products that bring learning, productivity and creative tools together. The services may evolve over time, and additional features may become available through application updates or website releases."
        },
        {
          "type": "p",
          "text": "TEAMVB should not be interpreted as a representation that a particular registered company, incorporated entity, office or legal structure exists unless such details are separately and accurately disclosed."
        },
        {
          "type": "p",
          "text": "The legal person or entity responsible for operating the services must be identified in the final published policy before it is treated as a complete legal notice."
        },
        {
          "type": "p",
          "text": "Legal operator name: [INSERT THE ACTUAL LEGAL NAME OF THE PERSON OR ENTITY OPERATING THE SERVICES]"
        },
        {
          "type": "p",
          "text": "Registered or business address: [INSERT A VALID BUSINESS OR CONTACT ADDRESS, WHERE REQUIRED]"
        },
        {
          "type": "p",
          "text": "Privacy contact: teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "The public brand name and the legal identity of the operator may be different. Where applicable law requires the legal identity of the data controller or responsible organisation, that information should be supplied accurately."
        }
      ]
    },
    {
      "id": "section-3",
      "number": "3",
      "title": "SERVICES COVERED BY THIS POLICY",
      "blocks": [
        {
          "type": "p",
          "text": "This Policy applies to the following services where they are operated by TEAMVB or provided on its behalf."
        },
        {
          "type": "subheading",
          "text": "3.1 Study Zone Android Application"
        },
        {
          "type": "p",
          "text": "Study Zone is an Android application designed as a student learning and productivity companion."
        },
        {
          "type": "p",
          "text": "Depending on the installed version and enabled features, the application may offer educational resources, PDF reading, video learning links, test resources, account management, AI assistance, community communication, a focus timer, study planning, referrals, points, downloads and settings."
        },
        {
          "type": "subheading",
          "text": "3.2 Kush AI"
        },
        {
          "type": "p",
          "text": "Kush AI is an AI-assisted feature intended to help users ask questions, understand concepts, explore explanations and work with supported text, images, diagrams or documents."
        },
        {
          "type": "p",
          "text": "AI services may rely on third-party model or search providers. The provider used may depend on the feature, the available technical configuration and service availability."
        },
        {
          "type": "subheading",
          "text": "3.3 Kush AI Studio"
        },
        {
          "type": "p",
          "text": "Kush AI Studio is a creative workspace associated with the Study Zone ecosystem."
        },
        {
          "type": "p",
          "text": "Depending on the publicly released version, it may provide tools for AI-assisted image creation, vector-style design, educational diagrams, mind maps, slides, documents, image editing, 3D experiments or project organisation."
        },
        {
          "type": "p",
          "text": "Only tools that are actually enabled in a particular release should process user information."
        },
        {
          "type": "subheading",
          "text": "3.4 TEAMVB Websites"
        },
        {
          "type": "p",
          "text": "This Policy also covers the websites used to explain, promote, support or distribute information about TEAMVB products, including:"
        },
        {
          "type": "p",
          "text": "https://teamvbstudyzone.vercel.app/"
        },
        {
          "type": "p",
          "text": "It may also cover other official TEAMVB web properties that link to this Policy."
        },
        {
          "type": "subheading",
          "text": "3.5 Support and Communication Channels"
        },
        {
          "type": "p",
          "text": "This Policy applies when users contact TEAMVB through the support email, website contact forms, Telegram support channels or other official communication methods under TEAMVB's control."
        },
        {
          "type": "p",
          "text": "External platforms have their own independent privacy policies."
        }
      ]
    },
    {
      "id": "section-4",
      "number": "4",
      "title": "PRIVACY PRINCIPLES",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB intends to follow the following principles when handling personal information."
        },
        {
          "type": "p",
          "text": "Transparency: We aim to tell users what information is collected and why it is needed."
        },
        {
          "type": "p",
          "text": "Purpose limitation: Information should be used for the purpose disclosed at the time of collection or another lawful and compatible purpose."
        },
        {
          "type": "p",
          "text": "Data minimisation: Features should request only the information reasonably required for their operation."
        },
        {
          "type": "p",
          "text": "Accuracy: Users should have a reasonable opportunity to correct inaccurate account information where the service supports profile editing."
        },
        {
          "type": "p",
          "text": "Storage limitation: Information should not be retained indefinitely when it is no longer required for the purpose for which it was collected, subject to legal, security and operational retention requirements."
        },
        {
          "type": "p",
          "text": "Security: Appropriate technical and organisational safeguards should be applied to information handled by the service."
        },
        {
          "type": "p",
          "text": "Accountability: Privacy questions and complaints should have a clearly identified contact mechanism."
        },
        {
          "type": "p",
          "text": "These principles guide the intended operation of the TEAMVB ecosystem. Actual technical implementation must be checked regularly to ensure that the application and its service providers follow the disclosures in this Policy."
        }
      ]
    },
    {
      "id": "section-5",
      "number": "5",
      "title": "INFORMATION WE MAY COLLECT",
      "blocks": [
        {
          "type": "p",
          "text": "The information handled by TEAMVB depends on how a person uses the services."
        },
        {
          "type": "p",
          "text": "Not every user provides every category of information."
        },
        {
          "type": "subheading",
          "text": "5.1 Account and Registration Information"
        },
        {
          "type": "p",
          "text": "When a person registers or signs in, the application may process information needed to create and manage an account."
        },
        {
          "type": "p",
          "text": "This may include:"
        },
        {
          "type": "ul",
          "items": [
            "Name or display name.",
            "Email address.",
            "Mobile phone number.",
            "Account identifier.",
            "Authentication provider identifier.",
            "Profile picture, if provided.",
            "Account creation details.",
            "Login and session information.",
            "Account status.",
            "Password reset or authentication events."
          ]
        },
        {
          "type": "p",
          "text": "Study Zone supports or has been designed to support Google sign-in, mobile OTP authentication and email/password authentication, depending on the available release."
        },
        {
          "type": "p",
          "text": "When a user chooses Google sign-in, Google may provide the profile information that the user has authorised to share, such as their name, email address and profile image where requested."
        },
        {
          "type": "p",
          "text": "When mobile OTP authentication is used, the phone number is processed by the authentication service to verify the account."
        },
        {
          "type": "p",
          "text": "When email/password authentication is used, authentication credentials are handled by the configured authentication system. Passwords should never be displayed publicly or included in support messages."
        },
        {
          "type": "subheading",
          "text": "5.2 Profile Information"
        },
        {
          "type": "p",
          "text": "Users may choose to add or change profile details."
        },
        {
          "type": "p",
          "text": "Depending on the available account settings, this may include:"
        },
        {
          "type": "ul",
          "items": [
            "Display name.",
            "Profile image.",
            "Class or educational level.",
            "Study preferences.",
            "Selected examination.",
            "Other profile information voluntarily provided by the user."
          ]
        },
        {
          "type": "p",
          "text": "Profile information helps identify an account within the application and may be visible to other users in community features where those features display public or community profiles."
        },
        {
          "type": "p",
          "text": "Users should avoid placing phone numbers, home addresses, personal identification documents or other sensitive information in publicly visible profile fields."
        },
        {
          "type": "subheading",
          "text": "5.3 Educational and Study Information"
        },
        {
          "type": "p",
          "text": "Study Zone may process information necessary to provide learning and productivity features."
        },
        {
          "type": "p",
          "text": "Depending on the feature, this information may include:"
        },
        {
          "type": "ul",
          "items": [
            "Selected class.",
            "Selected examination.",
            "Chosen subjects.",
            "Study tasks.",
            "Planner entries.",
            "Focus timer sessions.",
            "Study duration.",
            "Streak information.",
            "Test activity.",
            "Resource unlock history.",
            "Download history.",
            "Points balance.",
            "Referral activity."
          ]
        },
        {
          "type": "p",
          "text": "This information may be used to display a user's progress, organise study resources, maintain account features and provide requested application functionality."
        },
        {
          "type": "p",
          "text": "The actual storage location of individual study records depends on whether the corresponding feature stores its information locally on the device or within the configured online account service."
        },
        {
          "type": "p",
          "text": "TEAMVB should identify the storage method for each feature before making a specific claim that information is stored exclusively on the device or exclusively on a server."
        },
        {
          "type": "subheading",
          "text": "5.4 Messages and Community Information"
        },
        {
          "type": "p",
          "text": "When users participate in Live Chat or another community communication feature, information may include:"
        },
        {
          "type": "ul",
          "items": [
            "Message text.",
            "Sender account identifier.",
            "Recipient or conversation identifier.",
            "Display name.",
            "Profile image.",
            "Message timestamps.",
            "Reply relationships.",
            "Message delivery or read status, where available.",
            "Technical records necessary to operate the chat service."
          ]
        },
        {
          "type": "p",
          "text": "Messages are processed to provide the communication feature, display conversations and maintain message ownership and functionality."
        },
        {
          "type": "p",
          "text": "Users should not share passwords, OTPs, banking information, government identification documents or confidential personal information in community conversations."
        },
        {
          "type": "p",
          "text": "Live Chat is not currently represented as an end-to-end encrypted messaging service. Users should not assume that only the sender and recipient can technically access message content."
        },
        {
          "type": "p",
          "text": "Where authorised access is necessary for security, moderation, technical troubleshooting or legal compliance, access should be restricted to the appropriate purpose and handled through suitable safeguards."
        }
      ]
    },
    {
      "id": "section-6",
      "number": "6",
      "title": "KUSH AI AND AI-ASSISTED PROCESSING",
      "blocks": [
        {
          "type": "p",
          "text": "Kush AI allows users to submit questions and receive AI-generated assistance."
        },
        {
          "type": "p",
          "text": "AI processing may require information to be transmitted to a model provider or another service provider that performs the requested task."
        },
        {
          "type": "subheading",
          "text": "6.1 Information Submitted to Kush AI"
        },
        {
          "type": "p",
          "text": "Depending on the features enabled, the information submitted may include:"
        },
        {
          "type": "ul",
          "items": [
            "Text prompts.",
            "Questions.",
            "Follow-up messages.",
            "Images.",
            "Screenshots.",
            "Diagrams.",
            "Charts.",
            "Tables.",
            "Supported documents.",
            "Audio input where voice features are enabled.",
            "Context required to continue a conversation."
          ]
        },
        {
          "type": "p",
          "text": "A user should assume that information deliberately submitted to an AI feature may be processed by the service provider selected for that request."
        },
        {
          "type": "p",
          "text": "Users should not submit highly sensitive personal information, passwords, OTPs, payment credentials, private medical records or confidential third-party information unless the service specifically requires it and a suitable privacy notice is provided."
        },
        {
          "type": "subheading",
          "text": "6.2 How AI Requests May Be Used"
        },
        {
          "type": "p",
          "text": "AI requests may be processed to:"
        },
        {
          "type": "ul",
          "items": [
            "Generate an answer to a question.",
            "Explain an academic concept.",
            "Summarise submitted material.",
            "Interpret an image or diagram.",
            "Assist with coding or programming.",
            "Provide educational suggestions.",
            "Retrieve information through an enabled search feature.",
            "Maintain conversational context.",
            "Troubleshoot a failed AI request."
          ]
        },
        {
          "type": "p",
          "text": "The provider may receive the prompt, relevant attachments, limited request context and technical information required to process the request."
        },
        {
          "type": "subheading",
          "text": "6.3 Third-Party AI Providers"
        },
        {
          "type": "p",
          "text": "Kush AI may use third-party AI models, APIs, search systems or cloud services."
        },
        {
          "type": "p",
          "text": "The specific provider may vary according to the feature and the production routing configuration."
        },
        {
          "type": "p",
          "text": "Production AI provider register: [INSERT THE ACTUAL AI PROVIDERS CURRENTLY USED IN THE RELEASED APP]"
        },
        {
          "type": "p",
          "text": "Possible provider categories include:"
        },
        {
          "type": "ul",
          "items": [
            "Large language model providers.",
            "Vision or image-understanding providers.",
            "Search providers.",
            "AI image-generation providers.",
            "Cloud inference providers.",
            "Infrastructure and request-routing providers."
          ]
        },
        {
          "type": "p",
          "text": "The above categories are explanatory. They do not mean that every provider is currently connected or used."
        },
        {
          "type": "p",
          "text": "TEAMVB must maintain a current list of actual production providers and review their privacy terms, data-processing arrangements, retention settings and international processing arrangements."
        },
        {
          "type": "subheading",
          "text": "6.4 Third-Party AI Retention"
        },
        {
          "type": "p",
          "text": "A provider may temporarily process requests or maintain limited records under its own service terms."
        },
        {
          "type": "p",
          "text": "Provider practices may differ regarding:"
        },
        {
          "type": "ul",
          "items": [
            "Request logging.",
            "Abuse prevention.",
            "Technical diagnostics.",
            "Data retention.",
            "Human review.",
            "Model improvement.",
            "Training use.",
            "Data deletion."
          ]
        },
        {
          "type": "p",
          "text": "TEAMVB does not control every independent provider's internal processing systems."
        },
        {
          "type": "p",
          "text": "Before enabling a provider for public use, TEAMVB should review whether the provider uses submitted information for model training or improvement and configure available privacy controls appropriately."
        },
        {
          "type": "p",
          "text": "No statement that AI requests are never stored, never reviewed or never used for model improvement should be made unless it is supported by the actual provider agreement and configuration."
        },
        {
          "type": "subheading",
          "text": "6.5 AI Responses and Accuracy"
        },
        {
          "type": "p",
          "text": "AI-generated answers may be incomplete, outdated, misleading or incorrect."
        },
        {
          "type": "p",
          "text": "Users should verify important academic, legal, financial, health or safety-related information using reliable sources."
        },
        {
          "type": "p",
          "text": "Kush AI is a learning-support tool. It should not be treated as a substitute for teachers, professional advisers, official examination instructions or qualified specialists."
        }
      ]
    },
    {
      "id": "section-7",
      "number": "7",
      "title": "KUSH AI STUDIO AND CREATIVE CONTENT",
      "blocks": [
        {
          "type": "p",
          "text": "Kush AI Studio is intended to support creative and educational work."
        },
        {
          "type": "p",
          "text": "Depending on the released version, users may be able to create or edit visual content, arrange design elements, generate images, prepare educational diagrams, build presentations or explore 3D objects."
        },
        {
          "type": "subheading",
          "text": "7.1 User-Provided Creative Inputs"
        },
        {
          "type": "p",
          "text": "Creative tools may process:"
        },
        {
          "type": "ul",
          "items": [
            "Prompts.",
            "Text content.",
            "Uploaded images.",
            "Design references.",
            "Canvas elements.",
            "Project names.",
            "Document content.",
            "Visual preferences.",
            "Output format and size.",
            "Other information required to complete the requested task."
          ]
        },
        {
          "type": "p",
          "text": "The specific data processed depends on the selected tool."
        },
        {
          "type": "subheading",
          "text": "7.2 Generated Content"
        },
        {
          "type": "p",
          "text": "AI-generated or user-created output may be stored locally, saved in a project area or transmitted to a service provider for generation, rendering or delivery."
        },
        {
          "type": "p",
          "text": "TEAMVB should disclose the actual storage method used in each released tool."
        },
        {
          "type": "p",
          "text": "Users are responsible for ensuring that they have appropriate rights to upload images, logos, photographs and other source material."
        },
        {
          "type": "p",
          "text": "Users should not upload personal photographs or private documents belonging to another person without appropriate permission."
        },
        {
          "type": "subheading",
          "text": "7.3 Third-Party Generative Services"
        },
        {
          "type": "p",
          "text": "If Studio uses an external image-generation, document, design or 3D rendering provider, that provider may process the information submitted for the requested output."
        },
        {
          "type": "p",
          "text": "The actual production providers must be listed in an updated provider notice."
        },
        {
          "type": "p",
          "text": "Features described as planned, experimental or coming soon should not be represented as active data-processing services until they are publicly enabled."
        }
      ]
    },
    {
      "id": "section-8",
      "number": "8",
      "title": "STUDY MATERIALS, BOOKS AND EDUCATIONAL RESOURCES",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone may provide access to PDFs, notes, learning resources, books, modules, video links, practice material, test series and examination resources."
        },
        {
          "type": "p",
          "text": "Some resources may be created by TEAMVB, while others may be supplied by an external publisher, educator, authorised content provider or another third party."
        },
        {
          "type": "p",
          "text": "The source and distribution rights of each resource must be checked independently."
        },
        {
          "type": "p",
          "text": "The presence of an educational resource inside Study Zone does not automatically mean TEAMVB owns the copyright or distribution rights for that resource."
        },
        {
          "type": "p",
          "text": "Where applicable, third-party ownership and attribution should be displayed."
        },
        {
          "type": "p",
          "text": "Users should use downloaded material only in accordance with applicable copyright law and the terms associated with the relevant resource."
        },
        {
          "type": "p",
          "text": "Study Zone may process information relating to the resource a user views, searches for, downloads or unlocks to provide the requested functionality and maintain account records."
        },
        {
          "type": "p",
          "text": "This Policy does not grant users rights to redistribute copyrighted books, lectures, test papers or other content."
        }
      ]
    },
    {
      "id": "section-9",
      "number": "9",
      "title": "BOOKS STORE AND PDF READER",
      "blocks": [
        {
          "type": "p",
          "text": "The Books Store provides an organised interface for browsing available learning materials."
        },
        {
          "type": "p",
          "text": "Depending on the installed version, it may contain Books, Modules, Test Series and Downloads sections."
        },
        {
          "type": "p",
          "text": "Information processed through these features may include:"
        },
        {
          "type": "ul",
          "items": [
            "Search terms entered in the Store.",
            "Resource identifiers.",
            "Selected book or module.",
            "Download requests.",
            "Unlock history.",
            "PDF reading state.",
            "Last opened page, where saved.",
            "User account identifier.",
            "Download status.",
            "Technical error information."
          ]
        },
        {
          "type": "p",
          "text": "The PDF reader may use locally stored files or content delivered through online requests."
        },
        {
          "type": "p",
          "text": "If a document is downloaded to the device, the downloaded copy may remain in the relevant device storage until the user deletes it or the application removes it through its own storage-management function."
        },
        {
          "type": "p",
          "text": "Deleting an account does not automatically guarantee the deletion of a file that the user has independently copied to another device folder or shared outside the application."
        }
      ]
    },
    {
      "id": "section-10",
      "number": "10",
      "title": "UP BOARD STUDY HUB",
      "blocks": [
        {
          "type": "p",
          "text": "The UP Board Study Hub is designed to provide educational resources for supported classes and examinations."
        },
        {
          "type": "p",
          "text": "Depending on the release, features may include:"
        },
        {
          "type": "ul",
          "items": [
            "Class selection.",
            "Time Tables.",
            "Short Notes.",
            "Books.",
            "Model Papers.",
            "Unsolved Papers.",
            "Resource unlocking.",
            "Points balance.",
            "My Downloads.",
            "Unlock history."
          ]
        },
        {
          "type": "p",
          "text": "When users access these features, Study Zone may process information about their selected class, resource selection, points balance, download requests and unlock history."
        },
        {
          "type": "p",
          "text": "Points are application rewards. They are not represented as cash, bank deposits, investment balances or withdrawable money."
        },
        {
          "type": "p",
          "text": "Some resources may require eligible points to unlock."
        },
        {
          "type": "p",
          "text": "Information about resource access may be associated with the account to prevent repeated unlocking where the application rules provide that functionality."
        }
      ]
    },
    {
      "id": "section-11",
      "number": "11",
      "title": "POINTS, REFERRALS AND REWARDS",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone may provide a referral programme."
        },
        {
          "type": "p",
          "text": "Where enabled, the system may process:"
        },
        {
          "type": "ul",
          "items": [
            "Referral codes.",
            "Referring account identifier.",
            "Referred account identifier.",
            "Referral status.",
            "Successful referral records.",
            "Points awarded.",
            "Points used.",
            "Unlock history.",
            "Fraud-prevention records."
          ]
        },
        {
          "type": "p",
          "text": "Referral information is used to determine eligibility and maintain an accurate points balance."
        },
        {
          "type": "p",
          "text": "Users must not create false identities, manipulate referral records, abuse referral functionality or attempt to obtain rewards through deceptive activity."
        },
        {
          "type": "p",
          "text": "Referral codes should be shared responsibly and should not be used to expose another person's private information."
        },
        {
          "type": "p",
          "text": "TEAMVB may investigate suspected abuse, invalid referrals or technical manipulation to protect users and the integrity of the reward system."
        },
        {
          "type": "p",
          "text": "Points should not be shared as an alternative to transferring money or purchasing a financial product."
        }
      ]
    },
    {
      "id": "section-12",
      "number": "12",
      "title": "LIVE CHAT AND COMMUNITY FEATURES",
      "blocks": [
        {
          "type": "p",
          "text": "Live Chat is intended to help students communicate within the Study Zone application."
        },
        {
          "type": "p",
          "text": "The feature may process messages, display names, profile photos, conversation identifiers, timestamps and message-status information."
        },
        {
          "type": "p",
          "text": "Users should communicate respectfully and avoid sharing sensitive information."
        },
        {
          "type": "p",
          "text": "The community feature is not designed to be a private financial, medical or confidential messaging service."
        },
        {
          "type": "p",
          "text": "Unless a separate feature notice expressly states otherwise, Live Chat should not be described as end-to-end encrypted."
        },
        {
          "type": "p",
          "text": "Users should assume that messages may be processed by the underlying application infrastructure and authorised personnel when necessary for support, security, moderation, abuse prevention or legal compliance."
        },
        {
          "type": "p",
          "text": "TEAMVB may restrict or remove content that violates applicable laws, threatens user safety, infringes intellectual property rights, contains abusive material or harms the functioning of the community."
        },
        {
          "type": "p",
          "text": "Any report, block, automatic deletion or other moderation functionality should be described as active only after it has been implemented in the released version."
        }
      ]
    },
    {
      "id": "section-13",
      "number": "13",
      "title": "FOCUS TIMER AND STUDY PLANNER",
      "blocks": [
        {
          "type": "p",
          "text": "The Study Zone Focus Timer and Planner are designed to help users organise their learning routines."
        },
        {
          "type": "p",
          "text": "Depending on the release, the Focus Timer may process:"
        },
        {
          "type": "ul",
          "items": [
            "Timer settings.",
            "Session durations.",
            "Break preferences.",
            "Daily activity.",
            "Session completion.",
            "Streak information."
          ]
        },
        {
          "type": "p",
          "text": "The Planner may process:"
        },
        {
          "type": "ul",
          "items": [
            "Subject names.",
            "Task descriptions.",
            "Scheduled times.",
            "Repeated schedules.",
            "Reminder settings.",
            "Optional notes.",
            "Task completion status."
          ]
        },
        {
          "type": "p",
          "text": "Some information may be held locally on the device and some may be associated with the user's account if synchronisation is enabled."
        },
        {
          "type": "p",
          "text": "Notifications may be generated when the user grants notification permission and enables the relevant reminders."
        },
        {
          "type": "p",
          "text": "Users should avoid placing highly sensitive personal information in planner notes."
        }
      ]
    },
    {
      "id": "section-14",
      "number": "14",
      "title": "DEVICE PERMISSIONS",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone may request Android permissions when the user activates a feature that requires them."
        },
        {
          "type": "p",
          "text": "Permissions should be requested only for a clearly explained purpose."
        },
        {
          "type": "subheading",
          "text": "14.1 Camera"
        },
        {
          "type": "p",
          "text": "Camera access may be requested when the user chooses to capture an image for an AI question, document attachment or another supported feature."
        },
        {
          "type": "p",
          "text": "Camera permission should not be interpreted as permission for continuous recording or unrelated access."
        },
        {
          "type": "p",
          "text": "The user should be informed when a feature needs to capture an image."
        },
        {
          "type": "subheading",
          "text": "14.2 Photos and Media"
        },
        {
          "type": "p",
          "text": "Photo or media access may be requested when the user chooses an image, screenshot or file from the device."
        },
        {
          "type": "p",
          "text": "The selected item may be transmitted to a relevant AI or cloud service if required by the requested feature."
        },
        {
          "type": "p",
          "text": "Users should review the contents of an image before submitting it."
        },
        {
          "type": "subheading",
          "text": "14.3 Microphone"
        },
        {
          "type": "p",
          "text": "Microphone permission may be requested for voice input or other explicitly enabled voice features."
        },
        {
          "type": "p",
          "text": "Audio may be processed to convert speech into text or provide the requested voice functionality."
        },
        {
          "type": "p",
          "text": "Users should not assume that the microphone remains active after the feature has stopped."
        },
        {
          "type": "subheading",
          "text": "14.4 Notifications"
        },
        {
          "type": "p",
          "text": "Notification permission may be requested for reminders, study schedules, relevant messages or application updates."
        },
        {
          "type": "p",
          "text": "Users can manage notification permission through Android settings."
        },
        {
          "type": "p",
          "text": "If push notification infrastructure is used, a device token or similar delivery identifier may be processed to send notifications to the relevant installation."
        },
        {
          "type": "subheading",
          "text": "14.5 Location"
        },
        {
          "type": "p",
          "text": "Study Zone does not intentionally request precise device location for its current InMobi advertising configuration as described in the publisher setup."
        },
        {
          "type": "p",
          "text": "However, third-party advertising or network providers may infer broad location information, such as approximate city or country, from an IP address in accordance with their own privacy policies."
        },
        {
          "type": "p",
          "text": "If a future feature requires precise location, it must explain the purpose and request permission where required."
        },
        {
          "type": "p",
          "text": "Users should not assume that disabling a location permission prevents every service provider from processing approximate network-derived location."
        },
        {
          "type": "subheading",
          "text": "14.6 Optional Permissions"
        },
        {
          "type": "p",
          "text": "A user may decline an optional permission."
        },
        {
          "type": "p",
          "text": "A feature that depends on that permission may not work until the permission is granted."
        },
        {
          "type": "p",
          "text": "Declining an optional permission should not be used as a reason to collect the same information through an undisclosed method."
        }
      ]
    },
    {
      "id": "section-15",
      "number": "15",
      "title": "TECHNICAL AND DEVICE INFORMATION",
      "blocks": [
        {
          "type": "p",
          "text": "When users access the application or website, service infrastructure and third-party providers may process technical information required to deliver the service."
        },
        {
          "type": "p",
          "text": "This may include:"
        },
        {
          "type": "ul",
          "items": [
            "Device type.",
            "Device model.",
            "Operating system.",
            "Application version.",
            "Browser type.",
            "Screen dimensions.",
            "Language settings.",
            "Network type.",
            "IP address.",
            "Request timestamps.",
            "Error logs.",
            "Diagnostic records.",
            "Application identifiers.",
            "Session or security tokens.",
            "Advertising identifiers where an advertising SDK is enabled."
          ]
        },
        {
          "type": "p",
          "text": "Technical information may be used to diagnose errors, maintain security, prevent abuse, improve compatibility and deliver requested features."
        },
        {
          "type": "p",
          "text": "The exact categories depend on the installed application, operating system, configured SDKs and service providers."
        }
      ]
    },
    {
      "id": "section-16",
      "number": "16",
      "title": "ADVERTISING AND INMOBI",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone may display advertisements to support the continued operation and maintenance of the application."
        },
        {
          "type": "p",
          "text": "Depending on the released build and ad-network configuration, advertising formats may include:"
        },
        {
          "type": "ul",
          "items": [
            "Banner advertisements.",
            "Native advertisements.",
            "Interstitial advertisements.",
            "Rewarded video advertisements."
          ]
        },
        {
          "type": "p",
          "text": "The appearance of a particular format depends on the actual application implementation and advertising inventory."
        },
        {
          "type": "subheading",
          "text": "16.1 Advertising Service Providers"
        },
        {
          "type": "p",
          "text": "Study Zone has been configured for integration with InMobi advertising services."
        },
        {
          "type": "p",
          "text": "When InMobi SDK functionality is active, InMobi may process certain information from the device and interactions with advertisements."
        },
        {
          "type": "p",
          "text": "According to InMobi's published Privacy Policy, categories may include:"
        },
        {
          "type": "ul",
          "items": [
            "Advertising identifiers.",
            "Device identifiers.",
            "IP address.",
            "Network information.",
            "App name and version.",
            "SDK version.",
            "Device type and operating system.",
            "Screen characteristics.",
            "Advertisement identifiers and formats.",
            "Whether an advertisement was displayed, viewed or interacted with."
          ]
        },
        {
          "type": "p",
          "text": "The exact information processed depends on the SDK configuration, device settings, permissions and applicable consent choices."
        },
        {
          "type": "p",
          "text": "InMobi may share information with advertisers, demand partners, marketing partners and service providers as described in its own privacy documentation."
        },
        {
          "type": "p",
          "text": "Users should review the InMobi Privacy Policy:"
        },
        {
          "type": "p",
          "text": "https://advertising.inmobi.com/privacy-policy"
        },
        {
          "type": "subheading",
          "text": "16.2 Advertising and Location"
        },
        {
          "type": "p",
          "text": "The current publisher configuration has been set to avoid granting InMobi access to device location collected through the app's location permission."
        },
        {
          "type": "p",
          "text": "This does not necessarily prevent all approximate location processing."
        },
        {
          "type": "p",
          "text": "For example, an advertising service may derive city-level or country-level information from an IP address, subject to its privacy policy and applicable law."
        },
        {
          "type": "subheading",
          "text": "16.3 Advertising Choices"
        },
        {
          "type": "p",
          "text": "Where supported by Android and the advertising provider, users may have controls over advertising identifiers and personalised advertising preferences."
        },
        {
          "type": "p",
          "text": "The availability of these choices depends on the device and provider."
        },
        {
          "type": "p",
          "text": "The application should respect legally required advertising consent and age-related advertising restrictions."
        },
        {
          "type": "subheading",
          "text": "16.4 Rewarded Advertisements"
        },
        {
          "type": "p",
          "text": "Where rewarded advertising is enabled, a user may voluntarily choose to view an advertisement in exchange for a disclosed in-app benefit."
        },
        {
          "type": "p",
          "text": "The conditions of the reward should be displayed before the user chooses to participate."
        },
        {
          "type": "p",
          "text": "A reward should not require the user to click an advertisement."
        },
        {
          "type": "p",
          "text": "Users should not be instructed or encouraged to click advertisements artificially."
        },
        {
          "type": "subheading",
          "text": "16.5 Third-Party Advertising Responsibility"
        },
        {
          "type": "p",
          "text": "Third-party advertising providers operate under their own privacy policies and contractual terms."
        },
        {
          "type": "p",
          "text": "TEAMVB should review the current SDK documentation, consent configuration and advertising-provider requirements before releasing an update."
        },
        {
          "type": "p",
          "text": "The app's Privacy Policy should be updated if a new advertising network or mediation provider is added."
        }
      ]
    },
    {
      "id": "section-17",
      "number": "17",
      "title": "WEBSITE PRIVACY",
      "blocks": [
        {
          "type": "p",
          "text": "The TEAMVB website may be accessed without creating an application account."
        },
        {
          "type": "p",
          "text": "When a visitor accesses the website, the hosting and delivery infrastructure may process technical request information."
        },
        {
          "type": "p",
          "text": "The supplied TEAMVB website is deployed through Vercel. Vercel's Privacy Notice explains that its infrastructure may process website traffic information, IP addresses, device information, logs and diagnostic information."
        },
        {
          "type": "p",
          "text": "Vercel's Privacy Notice is available at:"
        },
        {
          "type": "p",
          "text": "https://vercel.com/legal/privacy-notice"
        },
        {
          "type": "p",
          "text": "The exact information available to TEAMVB depends on the hosting configuration and enabled website tools."
        },
        {
          "type": "p",
          "text": "The website may contain product pages, information about Study Zone, Kush AI, Kush AI Studio, download links, help resources and social-media links."
        },
        {
          "type": "p",
          "text": "If the website uses a separate analytics, cookie, advertising or form-processing service, that service should be listed in this Policy before the relevant feature is activated."
        }
      ]
    },
    {
      "id": "section-18",
      "number": "18",
      "title": "COOKIES, LOCAL STORAGE AND SIMILAR TECHNOLOGIES",
      "blocks": [
        {
          "type": "p",
          "text": "A website may use cookies, local storage, session storage or similar browser technologies for functionality."
        },
        {
          "type": "p",
          "text": "Depending on the actual implementation, these technologies may be used to:"
        },
        {
          "type": "ul",
          "items": [
            "Remember language preferences.",
            "Maintain a website session.",
            "Remember whether a download popup has already appeared.",
            "Preserve interface settings.",
            "Support security.",
            "Maintain a temporary form state.",
            "Improve navigation."
          ]
        },
        {
          "type": "p",
          "text": "The actual storage technologies used by the website must be verified from the deployed source code."
        },
        {
          "type": "p",
          "text": "If analytics or advertising cookies are introduced, the website should provide the relevant disclosure and consent controls where required."
        },
        {
          "type": "p",
          "text": "Clearing browser storage may remove saved preferences and temporary settings."
        },
        {
          "type": "p",
          "text": "A browser cookie is not necessarily the same as an application account record."
        }
      ]
    },
    {
      "id": "section-19",
      "number": "19",
      "title": "HOW INFORMATION IS USED",
      "blocks": [
        {
          "type": "p",
          "text": "Information may be processed for the following purposes, where relevant to the feature used:"
        },
        {
          "type": "p",
          "text": "Account Management: To create, authenticate, maintain and secure user accounts."
        },
        {
          "type": "p",
          "text": "Application Delivery: To provide the features selected by the user."
        },
        {
          "type": "p",
          "text": "Educational Access: To display learning resources, documents, study tools and educational information."
        },
        {
          "type": "p",
          "text": "AI Assistance: To transmit requests to the applicable AI service and return responses."
        },
        {
          "type": "p",
          "text": "Creative Services: To process prompts and creative inputs for enabled Kush AI Studio functionality."
        },
        {
          "type": "p",
          "text": "Community Communication: To deliver messages and maintain the operation of Live Chat."
        },
        {
          "type": "p",
          "text": "Study Productivity: To maintain requested timer, planner, reminder and progress functions."
        },
        {
          "type": "p",
          "text": "Downloads: To deliver files and maintain relevant download records."
        },
        {
          "type": "p",
          "text": "Points and Referrals: To calculate eligible rewards and prevent misuse."
        },
        {
          "type": "p",
          "text": "Advertisements: To request, display and measure advertisements through the configured advertising provider."
        },
        {
          "type": "p",
          "text": "Security: To identify suspicious activity, prevent fraud and protect accounts."
        },
        {
          "type": "p",
          "text": "Support: To respond to user questions, complaints and requests."
        },
        {
          "type": "p",
          "text": "Maintenance: To investigate application failures and improve reliability."
        },
        {
          "type": "p",
          "text": "Legal Compliance: To respond to lawful requirements, protect rights and address disputes."
        },
        {
          "type": "p",
          "text": "A feature should not use information for an unrelated purpose without an appropriate disclosure or lawful basis."
        }
      ]
    },
    {
      "id": "section-20",
      "number": "20",
      "title": "LEGAL BASIS AND USER CHOICES",
      "blocks": [
        {
          "type": "p",
          "text": "The legal basis for processing depends on the user's location, the feature used and applicable law."
        },
        {
          "type": "p",
          "text": "Depending on the circumstances, information may be processed:"
        },
        {
          "type": "ul",
          "items": [
            "To provide a service requested by the user.",
            "With the user's consent.",
            "To maintain account and application security.",
            "To comply with legal obligations.",
            "To establish, exercise or defend legal claims where permitted.",
            "For other lawful purposes recognised by applicable law."
          ]
        },
        {
          "type": "p",
          "text": "Where consent is required, it should be specific, informed and obtained through an appropriate mechanism."
        },
        {
          "type": "p",
          "text": "Users should be able to withdraw consent where the relevant law provides that right."
        },
        {
          "type": "p",
          "text": "Withdrawal of consent may affect the features that depend on the information."
        },
        {
          "type": "p",
          "text": "A request to withdraw consent should not affect processing that must lawfully continue for a separate legal obligation or permitted purpose."
        }
      ]
    },
    {
      "id": "section-21",
      "number": "21",
      "title": "SHARING OF INFORMATION",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB may need to share limited information with service providers to operate requested functionality."
        },
        {
          "type": "p",
          "text": "Information should be shared only to the extent reasonably necessary for the relevant purpose and subject to applicable legal requirements."
        },
        {
          "type": "subheading",
          "text": "21.1 Hosting and Infrastructure Providers"
        },
        {
          "type": "p",
          "text": "Website and application infrastructure providers may process technical request information, logs, device details or other operational information."
        },
        {
          "type": "p",
          "text": "The provider's role depends on the service being used."
        },
        {
          "type": "subheading",
          "text": "21.2 Authentication Providers"
        },
        {
          "type": "p",
          "text": "Authentication providers may process email addresses, phone numbers, passwords, user-agent information, IP addresses and account identifiers."
        },
        {
          "type": "p",
          "text": "Firebase Authentication may process these categories when used by the application."
        },
        {
          "type": "p",
          "text": "Firebase's published privacy documentation is available at:"
        },
        {
          "type": "p",
          "text": "https://firebase.google.com/support/privacy"
        },
        {
          "type": "subheading",
          "text": "21.3 AI and Search Providers"
        },
        {
          "type": "p",
          "text": "AI or search providers may receive user prompts, selected attachments and request context to process a query."
        },
        {
          "type": "p",
          "text": "Their own privacy notices and service terms govern their independent processing activities."
        },
        {
          "type": "subheading",
          "text": "21.4 Advertising Providers"
        },
        {
          "type": "p",
          "text": "Advertising providers may receive device and advertising information as described in their respective policies."
        },
        {
          "type": "subheading",
          "text": "21.5 Support Providers"
        },
        {
          "type": "p",
          "text": "A service provider used to receive contact-form submissions or support emails may process the information entered into the form."
        },
        {
          "type": "subheading",
          "text": "21.6 Legal and Safety Disclosures"
        },
        {
          "type": "p",
          "text": "Information may be disclosed where required by a valid legal process or where disclosure is reasonably necessary to protect users, the public, the application or the rights of TEAMVB."
        },
        {
          "type": "p",
          "text": "Any such disclosure should be limited to the applicable lawful purpose."
        },
        {
          "type": "subheading",
          "text": "21.7 Business or Service Changes"
        },
        {
          "type": "p",
          "text": "If TEAMVB's services or operating arrangements change, information may need to be transferred to a successor service provider or lawful operator."
        },
        {
          "type": "p",
          "text": "Any transfer should be handled in accordance with applicable law and appropriate privacy safeguards."
        }
      ]
    },
    {
      "id": "section-22",
      "number": "22",
      "title": "DATA NOT INTENDED TO BE SOLD",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB does not intend to operate a business that sells user account records or private conversations as a standalone data-broker product."
        },
        {
          "type": "p",
          "text": "This statement does not mean that advertising SDKs, authentication providers, hosting providers or AI service providers never receive information."
        },
        {
          "type": "p",
          "text": "Their respective processing and sharing activities are described in their own notices and in the relevant sections of this Policy."
        },
        {
          "type": "p",
          "text": "TEAMVB should review any new commercial partnership to ensure that information is not shared for an undisclosed or incompatible purpose."
        },
        {
          "type": "p",
          "text": "If the service's commercial model changes in a way that affects personal information, this Policy and any required consent mechanism should be updated."
        }
      ]
    },
    {
      "id": "section-23",
      "number": "23",
      "title": "INTERNATIONAL DATA PROCESSING",
      "blocks": [
        {
          "type": "p",
          "text": "Some service providers may process information through infrastructure located outside the user's country."
        },
        {
          "type": "p",
          "text": "For example, cloud authentication, hosting, AI processing, search and advertising services may use global infrastructure."
        },
        {
          "type": "p",
          "text": "The country in which information is processed depends on the provider, the particular service and its configuration."
        },
        {
          "type": "p",
          "text": "The user should review relevant third-party privacy notices to understand the provider's own data-processing arrangements."
        },
        {
          "type": "p",
          "text": "TEAMVB should select providers that offer appropriate contractual and security protections and should follow applicable cross-border transfer requirements."
        },
        {
          "type": "p",
          "text": "No specific data residency or country-only storage guarantee should be made unless the relevant service configuration and contract support it."
        }
      ]
    },
    {
      "id": "section-24",
      "number": "24",
      "title": "DATA RETENTION",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB intends to retain information only for as long as reasonably necessary for the purpose for which it was collected, subject to applicable legal and security requirements."
        },
        {
          "type": "p",
          "text": "Different categories of information may have different retention periods."
        },
        {
          "type": "subheading",
          "text": "24.1 Account Information"
        },
        {
          "type": "p",
          "text": "Account information may be retained while the account remains active and for a limited period afterward where needed for deletion processing, security, legal compliance or dispute resolution."
        },
        {
          "type": "subheading",
          "text": "24.2 Authentication Information"
        },
        {
          "type": "p",
          "text": "Authentication providers apply their own retention rules."
        },
        {
          "type": "p",
          "text": "Firebase publishes information about the retention of authentication data and the deletion of associated records. Its exact retention schedule is governed by its service and privacy documentation."
        },
        {
          "type": "subheading",
          "text": "24.3 Chat Messages"
        },
        {
          "type": "p",
          "text": "Messages may remain available while the conversation feature and applicable account records remain active."
        },
        {
          "type": "p",
          "text": "The actual deletion and retention behaviour should be verified against the live database configuration."
        },
        {
          "type": "subheading",
          "text": "24.4 AI Requests"
        },
        {
          "type": "p",
          "text": "AI providers may apply their own temporary processing and request-retention rules."
        },
        {
          "type": "p",
          "text": "TEAMVB should not promise a fixed AI prompt deletion period until the production provider configuration has been checked."
        },
        {
          "type": "subheading",
          "text": "24.5 Advertising Information"
        },
        {
          "type": "p",
          "text": "Advertising providers apply their own retention rules."
        },
        {
          "type": "p",
          "text": "InMobi's October 2026 Privacy Policy describes retention of marketing-platform information for up to thirteen months, subject to the exceptions and conditions set out in that policy."
        },
        {
          "type": "p",
          "text": "This is an InMobi policy statement, not a blanket retention period for every category of information held by TEAMVB."
        },
        {
          "type": "subheading",
          "text": "24.6 Technical and Security Records"
        },
        {
          "type": "p",
          "text": "Technical records may be retained for the time necessary to investigate errors, maintain security, prevent abuse and meet applicable legal requirements."
        },
        {
          "type": "subheading",
          "text": "24.7 Deletion and Backups"
        },
        {
          "type": "p",
          "text": "Deleting information from an active service does not necessarily remove every backup copy immediately."
        },
        {
          "type": "p",
          "text": "Some service providers may maintain backups for a limited period under their own data-management schedules."
        },
        {
          "type": "p",
          "text": "Where a provider controls a backup-retention period, TEAMVB cannot promise immediate removal from every backup system."
        },
        {
          "type": "p",
          "text": "The actual retention periods and deletion schedules for TEAMVB-controlled databases must be documented and reviewed before publication of this Policy."
        }
      ]
    },
    {
      "id": "section-25",
      "number": "25",
      "title": "ACCOUNT DELETION",
      "blocks": [
        {
          "type": "p",
          "text": "Users with a Study Zone account may request permanent account deletion through the available account-management settings."
        },
        {
          "type": "p",
          "text": "Where implemented, the available method is:"
        },
        {
          "type": "p",
          "text": "Study Zone → Settings → Account → Delete Account."
        },
        {
          "type": "p",
          "text": "Users may also contact:"
        },
        {
          "type": "p",
          "text": "teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "When an account deletion request is received, the responsible service operator should verify the request and begin the applicable deletion process."
        },
        {
          "type": "p",
          "text": "Deletion may involve:"
        },
        {
          "type": "ul",
          "items": [
            "Account identifiers.",
            "Profile information.",
            "Authentication records.",
            "User-associated content.",
            "Chat records.",
            "Study records.",
            "Points and referral records.",
            "Account-associated downloads or saved information."
          ]
        },
        {
          "type": "p",
          "text": "The exact information that can be deleted depends on the technical architecture and applicable legal requirements."
        },
        {
          "type": "p",
          "text": "Some records may need to be retained for legal compliance, account-security investigations, prevention of fraud, dispute resolution or the enforcement of lawful obligations."
        },
        {
          "type": "p",
          "text": "Where a service provider controls authentication or backup data, deletion may also depend on that provider's deletion and backup schedules."
        },
        {
          "type": "p",
          "text": "The operator must not treat account deactivation or temporary suspension as a substitute for a genuine deletion request where deletion is required by law."
        },
        {
          "type": "p",
          "text": "The user should receive a reasonable acknowledgement and appropriate information about the completion or status of a deletion request."
        },
        {
          "type": "p",
          "text": "Account deletion processing target: [INSERT THE ACTUAL INTERNAL PROCESSING TIMEFRAME]"
        },
        {
          "type": "p",
          "text": "A user should be warned before deletion if the action permanently removes access to account-associated points, unlock history or other information that cannot be recovered."
        },
        {
          "type": "p",
          "text": "Downloaded copies that have already been saved outside the application may remain on the user's device or in places to which the user previously copied them."
        }
      ]
    },
    {
      "id": "section-26",
      "number": "26",
      "title": "SECURITY SAFEGUARDS",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB intends to use reasonable technical and organisational safeguards to protect information from unauthorised access, alteration, disclosure, loss or misuse."
        },
        {
          "type": "p",
          "text": "Depending on the actual implementation, safeguards may include:"
        },
        {
          "type": "ul",
          "items": [
            "Secure authentication.",
            "Access controls.",
            "Restricted administrative access.",
            "HTTPS for network communication.",
            "Secure API configuration.",
            "Application permission controls.",
            "Database access restrictions.",
            "Monitoring for suspicious activity.",
            "Software updates.",
            "Error investigation.",
            "Credential-management procedures.",
            "Backup and recovery procedures."
          ]
        },
        {
          "type": "p",
          "text": "Security practices should be reviewed whenever the application, server, SDK or third-party provider changes."
        },
        {
          "type": "p",
          "text": "Access to user information should be limited to persons and services that require it for authorised purposes."
        },
        {
          "type": "p",
          "text": "API keys and secret credentials should not be exposed in publicly accessible source code or application logs."
        },
        {
          "type": "p",
          "text": "Administrative tools should use appropriate access controls."
        },
        {
          "type": "p",
          "text": "Sensitive information should not be sent through public support channels unless the user is specifically instructed to use an appropriate secure process."
        },
        {
          "type": "p",
          "text": "No software, application, internet connection or database can be guaranteed to be completely secure."
        },
        {
          "type": "p",
          "text": "TEAMVB does not claim that the application provides end-to-end encryption for Live Chat unless that feature is actually implemented and independently verified."
        }
      ]
    },
    {
      "id": "section-27",
      "number": "27",
      "title": "CHILDREN, TEENAGERS AND STUDENT PRIVACY",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone is designed as a student-oriented application. Students may include people below the age of eighteen."
        },
        {
          "type": "p",
          "text": "Protecting the personal information of younger users is particularly important."
        },
        {
          "type": "p",
          "text": "The applicable legal definition of a child may depend on the country and relevant legislation."
        },
        {
          "type": "p",
          "text": "Under India's Digital Personal Data Protection Act, 2023, a child is generally a person who has not completed eighteen years of age."
        },
        {
          "type": "p",
          "text": "Where applicable law requires verifiable parental or lawful guardian consent before processing a child's personal data, the service must obtain that consent through a compliant mechanism."
        },
        {
          "type": "p",
          "text": "The service must also comply with restrictions on harmful processing, behavioural monitoring and targeted advertising directed at children where those requirements apply."
        },
        {
          "type": "p",
          "text": "TEAMVB should not treat a user's simple confirmation that they are old enough as a substitute for verifiable parental consent when the law requires a verification mechanism."
        },
        {
          "type": "p",
          "text": "Where required, TEAMVB must configure the account and consent flow to ensure that the appropriate parent or lawful guardian is involved before collecting or using a child's personal information."
        },
        {
          "type": "p",
          "text": "A parent or lawful guardian who believes that a child has provided personal information without the required consent may contact:"
        },
        {
          "type": "p",
          "text": "teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "The contact message should identify the relevant account or issue without unnecessarily including sensitive identification documents."
        },
        {
          "type": "p",
          "text": "TEAMVB should review the report, take appropriate steps and restrict or delete information where required by law."
        },
        {
          "type": "p",
          "text": "Younger users should be encouraged to ask a parent or guardian for assistance before sharing personal information, uploading files, using community features or submitting content to external AI services."
        },
        {
          "type": "p",
          "text": "Users should never share passwords, OTPs, banking details, private documents, home addresses or sensitive family information in public chats."
        },
        {
          "type": "p",
          "text": "The application should not knowingly encourage minors to disclose information unrelated to the feature they are using."
        },
        {
          "type": "p",
          "text": "Age-related advertising restrictions must be implemented according to the requirements that apply to the service and the advertising provider."
        },
        {
          "type": "p",
          "text": "Where child-directed advertising or behavioural targeting is prohibited, the application and its advertising configuration must be set up accordingly."
        },
        {
          "type": "p",
          "text": "The existence of this section does not, by itself, establish that a technical parental-consent mechanism has already been implemented. TEAMVB must verify and implement the necessary technical and operational measures before processing children's data where the law requires them."
        }
      ]
    },
    {
      "id": "section-28",
      "number": "28",
      "title": "USER PRIVACY RIGHTS",
      "blocks": [
        {
          "type": "p",
          "text": "Subject to applicable law, users may have rights relating to their personal information."
        },
        {
          "type": "p",
          "text": "These rights may include:"
        },
        {
          "type": "ul",
          "items": [
            "The right to request information about personal data processing.",
            "The right to request correction of inaccurate information.",
            "The right to request deletion of personal information.",
            "The right to withdraw consent where consent is the relevant legal basis.",
            "The right to raise a privacy complaint.",
            "The right to nominate another person where the law provides such a right.",
            "The right to receive information about relevant processing and service providers."
          ]
        },
        {
          "type": "p",
          "text": "The availability and scope of these rights depend on the user's location and applicable legal requirements."
        },
        {
          "type": "subheading",
          "text": "28.1 Requests for Access"
        },
        {
          "type": "p",
          "text": "A user may ask whether TEAMVB processes information associated with their account."
        },
        {
          "type": "p",
          "text": "The request should contain enough information to identify the account without requiring unnecessary sensitive information."
        },
        {
          "type": "subheading",
          "text": "28.2 Requests for Correction"
        },
        {
          "type": "p",
          "text": "Where the application allows profile editing, users may update information through the relevant account settings."
        },
        {
          "type": "p",
          "text": "For other corrections, users may contact the privacy address."
        },
        {
          "type": "subheading",
          "text": "28.3 Requests for Deletion"
        },
        {
          "type": "p",
          "text": "Users may use the account-deletion option or send a request by email."
        },
        {
          "type": "p",
          "text": "TEAMVB may request reasonable information to confirm that the request relates to the correct account."
        },
        {
          "type": "subheading",
          "text": "28.4 Consent Withdrawal"
        },
        {
          "type": "p",
          "text": "Where a feature relies on consent, the user may withdraw consent through the available control or by contacting TEAMVB where no direct control is available."
        },
        {
          "type": "p",
          "text": "Withdrawal may prevent the relevant feature from continuing to operate."
        },
        {
          "type": "subheading",
          "text": "28.5 Grievances and Complaints"
        },
        {
          "type": "p",
          "text": "Privacy questions and complaints may be submitted using:"
        },
        {
          "type": "p",
          "text": "teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "The message should include a clear description of the issue and the relevant service."
        },
        {
          "type": "p",
          "text": "TEAMVB should acknowledge and handle the complaint through an appropriate review process and within applicable legal timeframes."
        }
      ]
    },
    {
      "id": "section-29",
      "number": "29",
      "title": "DATA ACCURACY AND ACCOUNT RESPONSIBILITY",
      "blocks": [
        {
          "type": "p",
          "text": "Users should provide accurate account information when creating or updating an account."
        },
        {
          "type": "p",
          "text": "Incorrect or outdated information may affect account recovery, communication, verification or access to particular features."
        },
        {
          "type": "p",
          "text": "Users should not create an account using another person's identity or impersonate another student."
        },
        {
          "type": "p",
          "text": "Users are responsible for keeping their account credentials confidential."
        },
        {
          "type": "p",
          "text": "Passwords and OTPs should never be shared with another user or sent to an unofficial support contact."
        },
        {
          "type": "p",
          "text": "If a user suspects unauthorised access, they should use the available account-security controls and contact TEAMVB."
        },
        {
          "type": "p",
          "text": "TEAMVB may investigate suspicious account activity and take appropriate steps to protect the account and other users."
        }
      ]
    },
    {
      "id": "section-30",
      "number": "30",
      "title": "THIRD-PARTY LINKS AND EXTERNAL SERVICES",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB websites and the Study Zone application may contain links to external websites, educational platforms, video platforms, social networks, repositories, cloud services or third-party content providers."
        },
        {
          "type": "p",
          "text": "Examples may include:"
        },
        {
          "type": "ul",
          "items": [
            "WhatsApp.",
            "Telegram.",
            "X.",
            "GitHub.",
            "Educational content platforms.",
            "External document or video services.",
            "Third-party publisher websites.",
            "AI provider services."
          ]
        },
        {
          "type": "p",
          "text": "When a user follows an external link, the user may leave the TEAMVB website or application environment."
        },
        {
          "type": "p",
          "text": "The external provider's own privacy policy and terms govern its handling of information."
        },
        {
          "type": "p",
          "text": "TEAMVB does not control every external service's privacy practices, security measures, content or availability."
        },
        {
          "type": "p",
          "text": "Users should review an external service's privacy policy before submitting personal information or uploading documents."
        }
      ]
    },
    {
      "id": "section-31",
      "number": "31",
      "title": "SOCIAL MEDIA AND COMMUNITY CONTACT",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB may maintain public social-media and community channels for announcements, support information and product updates."
        },
        {
          "type": "p",
          "text": "These channels may include WhatsApp, Telegram and X."
        },
        {
          "type": "p",
          "text": "Information a user posts publicly on an external social platform may be visible to other users according to that platform's settings."
        },
        {
          "type": "p",
          "text": "A direct message or support request sent through an external platform may be processed under that platform's privacy policy."
        },
        {
          "type": "p",
          "text": "Users should not post personal identification numbers, passwords, OTPs, bank information or private account information in a public social-media comment."
        },
        {
          "type": "p",
          "text": "For account-related privacy requests, users should use the official support email where appropriate."
        }
      ]
    },
    {
      "id": "section-32",
      "number": "32",
      "title": "WEBSITE CONTACT FORMS",
      "blocks": [
        {
          "type": "p",
          "text": "The TEAMVB website may provide a contact or Help & Support form."
        },
        {
          "type": "p",
          "text": "A contact form may ask for:"
        },
        {
          "type": "ul",
          "items": [
            "Name.",
            "Email address.",
            "Subject.",
            "Message.",
            "Information voluntarily included in the request."
          ]
        },
        {
          "type": "p",
          "text": "This information is used to understand and respond to the request."
        },
        {
          "type": "p",
          "text": "The form-processing provider, email provider or hosting infrastructure may also process technical information required to transmit or protect the submission."
        },
        {
          "type": "p",
          "text": "Users should not upload passwords, OTPs, banking details, identity documents or confidential third-party files through a general support form."
        },
        {
          "type": "p",
          "text": "Actual form processor: [INSERT THE REAL FORM PROVIDER USED BY THE LIVE WEBSITE]"
        },
        {
          "type": "p",
          "text": "The support form should display a clear notice explaining how the submitted information will be used."
        },
        {
          "type": "p",
          "text": "If the form is not available, users may contact teamvb27@gmail.com."
        }
      ]
    },
    {
      "id": "section-33",
      "number": "33",
      "title": "EMAIL COMMUNICATION",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB may use the email address supplied by a user to respond to a support request, provide account-related information or communicate about a specific service issue."
        },
        {
          "type": "p",
          "text": "Messages should be limited to the relevant purpose."
        },
        {
          "type": "p",
          "text": "Users should distinguish official TEAMVB contact methods from unsolicited messages pretending to represent TEAMVB."
        },
        {
          "type": "p",
          "text": "TEAMVB should not request a user's password or OTP through email."
        },
        {
          "type": "p",
          "text": "If a support request involves sensitive information, the support process should use an appropriately protected method."
        }
      ]
    },
    {
      "id": "section-34",
      "number": "34",
      "title": "ANALYTICS, DIAGNOSTICS AND PERFORMANCE",
      "blocks": [
        {
          "type": "p",
          "text": "The application or website may use technical diagnostics or analytics tools if they are enabled in the released version."
        },
        {
          "type": "p",
          "text": "Such tools may process information such as:"
        },
        {
          "type": "ul",
          "items": [
            "App version.",
            "Device type.",
            "Browser.",
            "Performance information.",
            "Crash reports.",
            "Error codes.",
            "Interaction events.",
            "Page response information.",
            "Technical timestamps."
          ]
        },
        {
          "type": "p",
          "text": "Analytics may help identify failures, understand feature reliability and improve application performance."
        },
        {
          "type": "p",
          "text": "Actual analytics and diagnostic tools: [LIST EVERY ENABLED TOOL, OR REMOVE THIS PLACEHOLDER AND STATE THAT NO ADDITIONAL ANALYTICS TOOL IS USED AFTER VERIFYING THE BUILD]"
        },
        {
          "type": "p",
          "text": "A third-party analytics SDK must not be omitted from the Privacy Policy simply because it is included indirectly through another software library."
        },
        {
          "type": "p",
          "text": "TEAMVB should maintain an inventory of third-party SDKs in the Android application."
        }
      ]
    },
    {
      "id": "section-35",
      "number": "35",
      "title": "APP UPDATES AND VERSION CHANGES",
      "blocks": [
        {
          "type": "p",
          "text": "Study Zone may receive updates to add features, fix problems, improve security or change the way particular services operate."
        },
        {
          "type": "p",
          "text": "An update may change:"
        },
        {
          "type": "ul",
          "items": [
            "Permissions.",
            "Data-processing requirements.",
            "Authentication methods.",
            "AI providers.",
            "Advertising SDKs.",
            "Storage methods.",
            "Third-party integrations.",
            "Account settings."
          ]
        },
        {
          "type": "p",
          "text": "If an update materially changes the processing of personal information, the relevant disclosures and consent mechanisms should be reviewed before or when the update is released."
        },
        {
          "type": "p",
          "text": "Users should install application updates from official and trusted distribution channels."
        }
      ]
    },
    {
      "id": "section-36",
      "number": "36",
      "title": "INFORMATION USERS SHOULD NOT SUBMIT",
      "blocks": [
        {
          "type": "p",
          "text": "For their own safety, users should avoid submitting information that is not required by the service."
        },
        {
          "type": "p",
          "text": "Examples include:"
        },
        {
          "type": "ul",
          "items": [
            "Passwords.",
            "OTPs.",
            "Bank account credentials.",
            "Payment card security codes.",
            "Government identification numbers.",
            "Private family documents.",
            "Medical records.",
            "Confidential school records belonging to another person.",
            "Private photographs of other people without permission.",
            "Home addresses in public chat.",
            "Another person's login details."
          ]
        },
        {
          "type": "p",
          "text": "AI and community features may involve processing by external systems."
        },
        {
          "type": "p",
          "text": "Before submitting a file, users should consider whether the file contains private information and whether the relevant service needs that information to complete the requested task."
        }
      ]
    },
    {
      "id": "section-37",
      "number": "37",
      "title": "COPYRIGHT AND USER-SUBMITTED CONTENT",
      "blocks": [
        {
          "type": "p",
          "text": "Users may submit images, text, prompts, documents and other materials to supported features."
        },
        {
          "type": "p",
          "text": "Users remain responsible for ensuring that they have the right to submit such material."
        },
        {
          "type": "p",
          "text": "Uploading content does not automatically transfer ownership of that content to TEAMVB."
        },
        {
          "type": "p",
          "text": "Where processing requires a temporary technical licence to receive, store, transmit, convert or generate the requested result, that processing should be limited to the disclosed service purpose and applicable legal requirements."
        },
        {
          "type": "p",
          "text": "Users must not use the service to distribute private information, impersonate another person, infringe intellectual property rights or violate applicable laws."
        },
        {
          "type": "p",
          "text": "This section does not replace separate Terms and Conditions or content-use rules."
        }
      ]
    },
    {
      "id": "section-38",
      "number": "38",
      "title": "SECURITY INCIDENTS",
      "blocks": [
        {
          "type": "p",
          "text": "If TEAMVB becomes aware of a security incident involving personal information, the incident should be assessed and handled according to the applicable incident-response process."
        },
        {
          "type": "p",
          "text": "Depending on the nature and legal requirements of the incident, appropriate action may include:"
        },
        {
          "type": "ul",
          "items": [
            "Investigating the event.",
            "Restricting affected access.",
            "Securing compromised credentials.",
            "Fixing the relevant vulnerability.",
            "Contacting affected service providers.",
            "Preserving relevant evidence.",
            "Notifying affected users or authorities where required.",
            "Reviewing safeguards to reduce the likelihood of recurrence."
          ]
        },
        {
          "type": "p",
          "text": "TEAMVB should not conceal a reportable breach where applicable law requires notification."
        },
        {
          "type": "p",
          "text": "The handling of a security incident may require cooperation with infrastructure or authentication providers."
        }
      ]
    },
    {
      "id": "section-39",
      "number": "39",
      "title": "INTERNATIONAL USERS",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB products may be accessed by people outside India."
        },
        {
          "type": "p",
          "text": "Users accessing the service from another country may be subject to local privacy and consumer-protection laws."
        },
        {
          "type": "p",
          "text": "The availability of a feature does not mean that every feature is lawfully available in every country."
        },
        {
          "type": "p",
          "text": "Where local law requires additional disclosures, consent, age verification or user controls, the service should provide those requirements where applicable."
        },
        {
          "type": "p",
          "text": "Users are responsible for understanding any local restrictions that apply to their use of external services and downloadable content."
        }
      ]
    },
    {
      "id": "section-40",
      "number": "40",
      "title": "LEGAL COMPLIANCE",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB aims to operate its services in accordance with applicable privacy, security, consumer-protection, intellectual-property and digital-service laws."
        },
        {
          "type": "p",
          "text": "Relevant legal frameworks may include:"
        },
        {
          "type": "ul",
          "items": [
            "Information Technology Act, 2000 and applicable rules.",
            "Digital Personal Data Protection Act, 2023.",
            "Digital Personal Data Protection Rules, 2025.",
            "Applicable consumer-protection legislation.",
            "Applicable advertising and telecommunications requirements.",
            "Other privacy laws that apply to users in their respective jurisdictions."
          ]
        },
        {
          "type": "p",
          "text": "The application of a particular law depends on the nature of the service, the relevant processing and the commencement and scope of the legal provision."
        },
        {
          "type": "p",
          "text": "TEAMVB should review changes in applicable law and update its practices, notices and technical systems as necessary."
        },
        {
          "type": "p",
          "text": "This Policy does not state that TEAMVB has received a government certification, regulatory approval or third-party compliance audit unless such status has actually been obtained."
        }
      ]
    },
    {
      "id": "section-41",
      "number": "41",
      "title": "CHANGES TO THIS PRIVACY POLICY",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB may update this Policy when:"
        },
        {
          "type": "ul",
          "items": [
            "A new feature is introduced.",
            "A current feature changes.",
            "A service provider is added or removed.",
            "An advertising or analytics SDK changes.",
            "The storage or retention method changes.",
            "Applicable laws change.",
            "A privacy or security process is improved.",
            "A user-rights process changes."
          ]
        },
        {
          "type": "p",
          "text": "The latest version should be published on the official website."
        },
        {
          "type": "p",
          "text": "The effective date and last-updated date should be revised whenever a material change is made."
        },
        {
          "type": "p",
          "text": "Where applicable law requires notice or fresh consent, TEAMVB should provide the required notice or consent mechanism."
        },
        {
          "type": "p",
          "text": "A user should not be expected to discover a material change only by searching through an old email or an unrelated social-media post."
        },
        {
          "type": "p",
          "text": "If a change significantly affects a user's ability to use a service, the relevant explanation should be provided in a clear and accessible manner."
        }
      ]
    },
    {
      "id": "section-42",
      "number": "42",
      "title": "HOW TO CONTACT TEAMVB",
      "blocks": [
        {
          "type": "p",
          "text": "For privacy questions, account information requests, corrections, deletion requests, security concerns or complaints, contact:"
        },
        {
          "type": "p",
          "text": "TEAMVB – Privacy and Support"
        },
        {
          "type": "p",
          "text": "Email: teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "Official Website:"
        },
        {
          "type": "p",
          "text": "https://teamvbstudyzone.vercel.app/"
        },
        {
          "type": "p",
          "text": "Study Zone Website:"
        },
        {
          "type": "p",
          "text": "https://bhairamdeen75-png.github.io/Study-Zone/"
        },
        {
          "type": "p",
          "text": "Telegram Support:"
        },
        {
          "type": "p",
          "text": "https://t.me/bkstudyzone"
        },
        {
          "type": "p",
          "text": "Official Telegram:"
        },
        {
          "type": "p",
          "text": "https://t.me/theteamvb"
        },
        {
          "type": "p",
          "text": "WhatsApp Community:"
        },
        {
          "type": "p",
          "text": "https://chat.whatsapp.com/FMwaF18mpAt3hbp2JpV8MX?s=cl&p=a&iam=2"
        },
        {
          "type": "p",
          "text": "X:"
        },
        {
          "type": "p",
          "text": "https://x.com/theteamvb"
        },
        {
          "type": "p",
          "text": "Please use the email address for account-specific privacy requests."
        },
        {
          "type": "p",
          "text": "Do not send passwords, OTPs, full payment credentials or unnecessary identity documents."
        },
        {
          "type": "p",
          "text": "TEAMVB will review privacy-related enquiries through the available support process and respond as reasonably possible."
        },
        {
          "type": "p",
          "text": "Privacy Contact Email: teamvb27@gmail.com"
        },
        {
          "type": "p",
          "text": "Grievance or privacy officer, if formally appointed: [INSERT NAME AND CONTACT DETAILS, OR REMOVE THIS LINE IF NOT APPLICABLE]"
        }
      ]
    },
    {
      "id": "section-43",
      "number": "43",
      "title": "THIRD-PARTY PRIVACY POLICIES",
      "blocks": [
        {
          "type": "p",
          "text": "The following policies may help users understand how relevant external service providers handle information."
        },
        {
          "type": "p",
          "text": "Google Privacy Policy:"
        },
        {
          "type": "p",
          "text": "https://policies.google.com/privacy"
        },
        {
          "type": "p",
          "text": "Firebase Privacy and Security:"
        },
        {
          "type": "p",
          "text": "https://firebase.google.com/support/privacy"
        },
        {
          "type": "p",
          "text": "InMobi Privacy Policy:"
        },
        {
          "type": "p",
          "text": "https://advertising.inmobi.com/privacy-policy"
        },
        {
          "type": "p",
          "text": "Vercel Privacy Notice:"
        },
        {
          "type": "p",
          "text": "https://vercel.com/legal/privacy-notice"
        },
        {
          "type": "p",
          "text": "Google's Sign in with Google documentation:"
        },
        {
          "type": "p",
          "text": "https://developers.google.com/identity/gsi/web/guides/overview"
        },
        {
          "type": "p",
          "text": "These links are provided for transparency. They do not mean that every service or integration described by those providers is necessarily enabled in every TEAMVB product."
        }
      ]
    },
    {
      "id": "section-44",
      "number": "44",
      "title": "IMPORTANT PRIVACY NOTICE FOR USERS",
      "blocks": [
        {
          "type": "p",
          "text": "Before using Study Zone, Kush AI or Kush AI Studio, users should understand the following:"
        },
        {
          "type": "ol",
          "items": [
            "Account registration may require personal information such as an email address or phone number.",
            "Profile details may appear in community features where the application displays them.",
            "AI prompts, images and supported files may be sent to external processing providers.",
            "Live Chat should not be treated as end-to-end encrypted unless an applicable feature notice specifically confirms it.",
            "Advertising providers may process device identifiers, network information and advertisement interaction data.",
            "Device permissions should be granted only when the corresponding feature is needed.",
            "External links open services that have their own policies.",
            "Account deletion should be requested through the available account settings or privacy contact.",
            "Underage users should involve a parent or lawful guardian wherever required by applicable law.",
            "Users should not share passwords, OTPs or confidential documents in public community areas."
          ]
        },
        {
          "type": "p",
          "text": "Privacy depends on the actual technical behaviour of the application and its connected providers. TEAMVB should keep this Policy aligned with every public release."
        }
      ]
    },
    {
      "id": "section-45",
      "number": "45",
      "title": "FINAL STATEMENT",
      "blocks": [
        {
          "type": "p",
          "text": "TEAMVB believes that technology should help people learn, create and communicate without making privacy unnecessarily complicated."
        },
        {
          "type": "p",
          "text": "Study Zone, Kush AI and Kush AI Studio are part of an evolving product ecosystem. As these services develop, the privacy practices and technical safeguards must also develop."
        },
        {
          "type": "p",
          "text": "We aim to explain our information practices clearly, use information for appropriate purposes, maintain reasonable safeguards, work with responsible service providers and provide a meaningful way for users to contact us about their privacy."
        },
        {
          "type": "p",
          "text": "Users are encouraged to read this Policy before creating an account, submitting content to AI services, participating in Live Chat or using advertising-supported features."
        },
        {
          "type": "p",
          "text": "Thank you for being part of the TEAMVB and Study Zone community."
        }
      ]
    }
  ],
  "closingSignature": [
    "TEAMVB",
    "Study Zone – Your Smart Study Companion",
    "Ratta nahi, concept clear!",
    "Email: teamvb27@gmail.com",
    "Website: https://teamvbstudyzone.vercel.app/"
  ]
};
