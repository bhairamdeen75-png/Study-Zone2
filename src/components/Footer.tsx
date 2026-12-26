import { ArrowUpRight, Mail, Download } from 'lucide-react';
import { BRAND_ASSETS, OFFICIAL_LINKS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { AppRoute } from '../utils/universeLogic';
import {
  GitHubIcon,
  TelegramIcon,
  WhatsAppIcon,
  XBrandIcon,
} from './SocialIcons';

interface FooterProps {
  language: Language;
  onNavigate: (route: AppRoute) => void;
}

const SOCIAL_ITEMS = [
  {
    name: 'WhatsApp Community',
    handle: 'Official Group',
    href: OFFICIAL_LINKS.whatsappCommunity,
    Icon: WhatsAppIcon,
    brandClass:
      'text-[#25D366] hover:bg-[#25D366]/15 hover:border-[#25D366]/50 hover:shadow-[0_0_24px_rgba(37,211,102,0.28)]',
  },
  {
    name: 'Telegram',
    handle: '@theteamvb',
    href: OFFICIAL_LINKS.telegramChannel,
    Icon: TelegramIcon,
    brandClass:
      'text-[#26A5E4] hover:bg-[#26A5E4]/15 hover:border-[#26A5E4]/50 hover:shadow-[0_0_24px_rgba(38,165,228,0.28)]',
  },
  {
    name: 'X',
    handle: '@theteamvb',
    href: OFFICIAL_LINKS.xProfile,
    Icon: XBrandIcon,
    brandClass:
      'text-white hover:bg-white/15 hover:border-white/50 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)]',
  },
  {
    name: 'GitHub',
    handle: 'Study-Zone',
    href: OFFICIAL_LINKS.githubRepo,
    Icon: GitHubIcon,
    brandClass:
      'text-slate-100 hover:bg-slate-200/15 hover:border-slate-300/50 hover:shadow-[0_0_24px_rgba(226,232,240,0.22)]',
  },
];

export function Footer({ language, onNavigate }: FooterProps) {
  const t = COPY[language].footer;
  const nav = COPY[language].nav;

  const go = (route: AppRoute) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#03050e] text-slate-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-24 sm:pb-14">
        {/* Official Social Connections Strip */}
        <div className="pb-12 mb-12 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                {language === 'hi' ? 'TEAMVB से जुड़ें' : 'Connect with TEAMVB'}
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                {language === 'hi'
                  ? 'आधिकारिक अपडेट, छात्र समुदाय और सहायता चैनल।'
                  : 'Official release updates, student community discussions, and source repository.'}
              </p>
            </div>
            <a
              href={OFFICIAL_LINKS.telegramSupport}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Telegram Support"
              title="Telegram Support"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#26A5E4] hover:text-[#5bc0f8] transition-colors self-start md:self-auto"
            >
              <TelegramIcon className="w-4 h-4 shrink-0" />
              <span>Telegram Support</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            {SOCIAL_ITEMS.map(({ name, handle, href, Icon, brandClass }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} (${handle}) — opens in a new tab`}
                title={`${name} — ${handle}`}
                className={`group inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] ${brandClass}`}
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.06] shrink-0 transition-transform duration-200 group-hover:scale-110">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-sm font-medium text-white">{name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={go('/')}
              className="inline-flex items-center gap-3 text-white font-semibold text-lg"
            >
              <img
                src={assetUrl(BRAND_ASSETS.teamvbLogo)}
                alt="TEAMVB"
                className="w-10 h-10 rounded-xl object-cover border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="block leading-tight">TEAMVB</span>
                <span className="block text-xs font-normal text-cyan-300">
                  India ka Trusted Study Companion
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-slate-300 max-w-sm leading-relaxed">
              {t.motto} {t.tagline}
            </p>
            <p className="mt-3 text-xs text-slate-400 max-w-md leading-relaxed">
              Study Zone brings notes, lectures, Books Store, UP Board Study Hub, Focus Timer,
              Study Planner, Live Chat, and Kush AI together for everyday Android devices.
            </p>
            <p className="mt-3 text-xs text-slate-500 max-w-md leading-relaxed">
              {t.transparencyNote}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">{t.productsHeading}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/study-zone" onClick={go('/study-zone')} className="hover:text-cyan-300 transition-colors">
                  {nav.studyZone}
                </a>
              </li>
              <li>
                <a href="#/kush-ai" onClick={go('/kush-ai')} className="hover:text-cyan-300 transition-colors">
                  {nav.kushAi}
                </a>
              </li>
              <li>
                <a href="#/kush-ai-studio" onClick={go('/kush-ai-studio')} className="hover:text-cyan-300 transition-colors">
                  {nav.studio}
                </a>
              </li>
              <li>
                <a href="#/teamvb" onClick={go('/teamvb')} className="hover:text-cyan-300 transition-colors">
                  {nav.teamvb}
                </a>
              </li>
              <li>
                <a href="#/founders" onClick={go('/founders')} className="hover:text-cyan-300 transition-colors">
                  {nav.founders}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">{t.companyHeading}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/support" onClick={go('/support')} className="hover:text-cyan-300 transition-colors">
                  {nav.support}
                </a>
              </li>
              <li>
                <a href="#/privacy" onClick={go('/privacy')} className="hover:text-cyan-300 transition-colors">
                  {t.privacy}
                </a>
              </li>
              <li>
                <a href="#/terms" onClick={go('/terms')} className="hover:text-cyan-300 transition-colors">
                  {t.terms}
                </a>
              </li>
              <li>
                <a href="#/advertising" onClick={go('/advertising')} className="hover:text-cyan-300 transition-colors">
                  {t.advertising}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Support &amp; Releases</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-cyan-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>{OFFICIAL_LINKS.supportEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.telegramSupport}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Telegram Support"
                  title="Telegram Support"
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-[#26A5E4] transition-colors"
                >
                  <TelegramIcon className="w-4 h-4 text-[#26A5E4] shrink-0" />
                  <span>Telegram Support</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.apkRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download latest Study Zone APK release"
                  title="Official Study Zone APK Release"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-cyan-500/10 border border-cyan-400/35 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors mt-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Latest APK</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {t.rights}</p>
          <a
            href={OFFICIAL_LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open TEAMVB Study Zone GitHub repository"
            title="GitHub Repository"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
