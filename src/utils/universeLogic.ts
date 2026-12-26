/**
 * Pure, framework-independent logic for routing, form validation,
 * mailto handoff generation, popup session gating, and 3D scroll choreography.
 */

export type AppRoute =
  | '/'
  | '/study-zone'
  | '/kush-ai'
  | '/kush-ai-studio'
  | '/teamvb'
  | '/founders'
  | '/support'
  | '/privacy'
  | '/terms'
  | '/advertising';

export const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/study-zone',
  '/kush-ai',
  '/kush-ai-studio',
  '/teamvb',
  '/founders',
  '/support',
  '/privacy',
  '/terms',
  '/advertising',
] as const;

export function normalizeRouteFromHash(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withoutTrailing =
    withLeadingSlash.length > 1 && withLeadingSlash.endsWith('/')
      ? withLeadingSlash.slice(0, -1)
      : withLeadingSlash;
  const routePath = withoutTrailing.split('?')[0].toLowerCase();
  if ((VALID_ROUTES as readonly string[]).includes(routePath)) {
    return routePath as AppRoute;
  }
  return '/';
}

export interface RouteMeta {
  title: string;
  description: string;
}

export function getRouteMeta(route: AppRoute): RouteMeta {
  switch (route) {
    case '/study-zone':
      return {
        title: 'Study Zone App — Features, Books Store & UP Board Hub | TEAMVB',
        description:
          'Explore Study Zone Android app features: Home Dashboard, PDF Notes, Books Store, UP Board Study Hub, Live Chat, Focus Timer, Study Planner, and Settings.',
      };
    case '/kush-ai':
      return {
        title: 'Kush AI — Seven Guru Modes Study Assistant | TEAMVB',
        description:
          'Discover Kush AI inside Study Zone with seven Guru modes, Hindi & Hinglish assistance, image attachments, document reading, and voice input.',
      };
    case '/kush-ai-studio':
      return {
        title: 'Kush AI Studio — Creative Workspace Preview | TEAMVB',
        description:
          'Preview Kush AI Studio creative areas: AI Photo, Design, Study Studio, Slides, Documents, Photo Lab, 3D Lab, and Projects & Brand Kit.',
      };
    case '/teamvb':
      return {
        title: 'Meet TEAMVB — Build. Learn. Grow.',
        description:
          'Learn about TEAMVB, the development team behind Study Zone, Kush AI, and Kush AI Studio, including mission, vision, values, founders, and roadmap.',
      };
    case '/founders':
      return {
        title: 'Meet the Founders — Bhairamdeen Kushwaha & Vikas Vishwakarma | TEAMVB',
        description:
          'Meet the founders of TEAMVB, Bhairamdeen Kushwaha and Vikas Vishwakarma, building Study Zone, Kush AI, and Kush AI Studio with other team members.',
      };
    case '/support':
      return {
        title: 'Help & Support Centre — Study Zone & TEAMVB',
        description:
          'Get help installing Study Zone APK, troubleshooting PDFs, reading FAQs, or contacting TEAMVB support via email or Telegram.',
      };
    case '/privacy':
      return {
        title: 'Privacy Policy — TEAMVB & Study Zone',
        description:
          'Read how TEAMVB approaches privacy, local browser storage, support emails, and transparency across the Study Zone website and ecosystem.',
      };
    case '/terms':
      return {
        title: 'Terms & Conditions — TEAMVB & Study Zone',
        description:
          'Review Terms & Conditions, official APK release guidelines, and third-party educational content ownership disclaimers for Study Zone.',
      };
    case '/advertising':
      return {
        title: 'Advertising Disclosure — TEAMVB & Study Zone',
        description:
          'Understand how advertising supports ongoing development of Study Zone and how TEAMVB maintains clear separation between ads and editorial content.',
      };
    case '/':
    default:
      return {
        title: 'TEAMVB Digital Universe — Study Zone, Kush AI & Studio',
        description:
          'Explore Study Zone Android app, Kush AI learning assistant, and Kush AI Studio creative workspace in the TEAMVB 3D digital universe. Ratta nahi, concept clear.',
      };
  }
}

export interface SupportFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SupportFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateSupportForm(input: SupportFormInput): SupportFormErrors {
  const errors: SupportFormErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 4) {
    errors.subject = 'Please add a clear subject (at least 4 characters).';
  }
  if (message.length < 15) {
    errors.message = 'Please describe your question in at least 15 characters.';
  }
  return errors;
}

export function buildSupportMailtoHref(input: SupportFormInput, recipient: string): string {
  const subject = `[Study Zone Support] ${input.subject.trim()}`;
  const body = [
    `Name: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    '',
    input.message.trim(),
  ].join('\n');

  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export interface PopupEligibilityInput {
  dismissedThisSession: boolean;
  lastShownTimestamp: number | null;
  now: number;
  cooldownMs?: number;
  autoStartParam?: boolean;
}

export function shouldShowDownloadPopup(input: PopupEligibilityInput): boolean {
  if (input.autoStartParam) return false;
  if (input.dismissedThisSession) return false;
  const cooldown = input.cooldownMs ?? 24 * 60 * 60 * 1000;
  if (input.lastShownTimestamp !== null && input.now - input.lastShownTimestamp < cooldown) {
    return false;
  }
  return true;
}

export interface HeroStageState {
  bookRotY: number;
  bookRotX: number;
  phoneOffsetZ: number;
  phoneOffsetX: number;
  accentHueMix: number; // 0 = cyan (Study Zone), 0.5 = violet (Kush AI), 1 = magenta (Studio)
  stageLabel: 'Study Zone' | 'Kush AI' | 'Kush AI Studio';
}

export function computeHeroStage(scrollProgress: number): HeroStageState {
  const t = Math.max(0, Math.min(1, Number.isFinite(scrollProgress) ? scrollProgress : 0));
  const stageLabel: HeroStageState['stageLabel'] =
    t < 0.42 ? 'Study Zone' : t < 0.76 ? 'Kush AI' : 'Kush AI Studio';

  return {
    bookRotY: -0.35 + t * Math.PI * 0.9,
    bookRotX: 0.14 - t * 0.22,
    phoneOffsetZ: -0.6 + t * 2.1,
    phoneOffsetX: 1.95 - t * 0.45,
    accentHueMix: t,
    stageLabel,
  };
}
