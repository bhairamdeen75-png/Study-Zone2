import { useState } from 'react';
import { ArrowLeft, Mail, RotateCw, Users } from 'lucide-react';
import {
  FOUNDERS,
  FounderProfile,
  OFFICIAL_LINKS,
} from '../data/brand';
import { Language } from '../data/translations';
import { TeamVbBrandCanvas } from '../scenes/TeamVbBrandCanvas';
import { AppRoute } from '../utils/universeLogic';
import { MagneticButton, TiltCard3D } from '../components/InteractiveUI';
import {
  GitHubIcon,
  TelegramIcon,
  WhatsAppIcon,
  XBrandIcon,
} from '../components/SocialIcons';

interface FoundersPageProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
}

function FounderFlipCard({
  founder,
  language,
  force2D,
}: {
  founder: FounderProfile;
  language: Language;
  force2D: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((prev) => !prev);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  const hasBio = Boolean(language === 'hi' ? founder.bioHi : founder.bioEn);
  const hasMessage = Boolean(language === 'hi' ? founder.messageHi : founder.messageEn);
  const socials = [
    founder.socialLinks.telegram
      ? { label: 'Telegram', href: founder.socialLinks.telegram, Icon: TelegramIcon }
      : null,
    founder.socialLinks.x
      ? { label: 'X', href: founder.socialLinks.x, Icon: XBrandIcon }
      : null,
    founder.socialLinks.github
      ? { label: 'GitHub', href: founder.socialLinks.github, Icon: GitHubIcon }
      : null,
    founder.socialLinks.email
      ? { label: 'Email', href: `mailto:${founder.socialLinks.email}`, Icon: Mail }
      : null,
  ].filter(Boolean) as Array<{ label: string; href: string; Icon: typeof Mail }>;

  const isCyan = founder.accentHex.toLowerCase() === '#06b6d4';

  return (
    <TiltCard3D maxTilt={5} disabled={force2D || flipped} className="w-full h-[300px] sm:h-[316px]">
      <div
        className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face */}
        <button
          type="button"
          onClick={toggle}
          onKeyDown={handleKeyDown}
          aria-pressed={flipped}
          aria-label={`${founder.name} — ${flipped ? 'show front' : 'flip card for details'}`}
          className={`absolute inset-0 w-full h-full text-left rounded-2xl panel-surface-strong p-6 sm:p-7 flex flex-col justify-between backface-hidden cursor-pointer border transition-colors ${
            isCyan
              ? 'border-cyan-400/30 hover:border-cyan-300/60'
              : 'border-violet-400/30 hover:border-violet-300/60'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border shrink-0 overflow-hidden shadow-lg ${
                isCyan
                  ? 'bg-gradient-to-br from-cyan-500/25 via-blue-900/50 to-[#080e24] border-cyan-400/40 shadow-cyan-500/15'
                  : 'bg-gradient-to-br from-violet-500/25 via-fuchsia-900/40 to-[#080e24] border-violet-400/40 shadow-violet-500/15'
              }`}
            >
              {founder.photoUrl ? (
                <img
                  src={founder.photoUrl}
                  alt={founder.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span
                  className={`text-2xl sm:text-3xl font-semibold tracking-tight ${
                    isCyan ? 'text-cyan-200' : 'text-violet-200'
                  }`}
                >
                  {founder.initials}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 bg-white/[0.04] border border-white/10 rounded-lg px-2.5 py-1">
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              <span>{language === 'hi' ? 'फ़्लिप करें' : 'Tap to flip'}</span>
            </span>
          </div>

          <div>
            <p className={`text-xs font-medium ${isCyan ? 'text-cyan-300' : 'text-violet-300'}`}>
              {language === 'hi' ? founder.roleHi : founder.roleEn}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              {founder.name}
            </h2>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              {language === 'hi'
                ? 'Study Zone, Kush AI और Kush AI Studio को बनाने वाली TEAMVB पहल के सह-निर्माणकर्ता।'
                : 'Building Study Zone, Kush AI, and Kush AI Studio under the TEAMVB digital ecosystem.'}
            </p>
          </div>
        </button>

        {/* Back Face */}
        <button
          type="button"
          onClick={toggle}
          onKeyDown={handleKeyDown}
          aria-pressed={flipped}
          aria-label={`Flip ${founder.name} card back to front`}
          className={`absolute inset-0 w-full h-full text-left rounded-2xl panel-surface-strong p-6 sm:p-7 flex flex-col justify-between backface-hidden rotate-y-180 cursor-pointer border ${
            isCyan ? 'border-cyan-400/45' : 'border-violet-400/45'
          }`}
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <h3 className="text-lg font-semibold text-white">{founder.name}</h3>
              <p className={`text-xs ${isCyan ? 'text-cyan-300' : 'text-violet-300'}`}>
                {language === 'hi' ? founder.roleHi : founder.roleEn}
              </p>
            </div>
            <RotateCw className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="flex-1 py-3 flex flex-col justify-center gap-3">
            {hasBio && (
              <p className="text-sm text-slate-200 leading-relaxed">
                {language === 'hi' ? founder.bioHi : founder.bioEn}
              </p>
            )}
            {hasMessage && (
              <blockquote className="pl-3 border-l-2 border-cyan-400/50 text-sm text-slate-300 italic">
                {language === 'hi' ? founder.messageHi : founder.messageEn}
              </blockquote>
            )}
            {!hasBio && !hasMessage && (
              <div className="space-y-2.5">
                <p className="text-sm text-slate-200 leading-relaxed">
                  {language === 'hi'
                    ? 'TEAMVB — रट्टा नहीं, कॉन्सेप्ट क्लियर।'
                    : 'TEAMVB — Ratta nahi, concept clear.'}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {language === 'hi'
                    ? 'व्यक्तिगत बायो और संदेश केवल संस्थापकों द्वारा साझा किए जाने पर यहाँ जोड़े जाएंगे। हम कोई नकली जानकारी नहीं लिखते।'
                    : 'Personal bio and founder note will appear here only when directly supplied. We never publish fabricated bios or quotes.'}
                </p>
              </div>
            )}

            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-slate-200"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
            <span>Build. Learn. Grow.</span>
            <span>{language === 'hi' ? 'वापस मुड़ें' : 'Tap to flip back'}</span>
          </div>
        </button>
      </div>
    </TiltCard3D>
  );
}

export function FoundersPage({ language, force2D, onNavigate }: FoundersPageProps) {
  return (
    <div className="pt-24 pb-16 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => onNavigate('/teamvb')}
          className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'TEAMVB पृष्ठ पर वापस जाएं' : 'Back to TEAMVB'}</span>
        </button>

        {/* Hero with 3D Particles forming TEAMVB */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-cyan-300">
            {language === 'hi' ? 'टीम और पहचान' : 'TEAMVB Leadership'}
          </p>
          <h1 className="mt-1.5 text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            {language === 'hi' ? 'मिलिए फाउंडर्स से' : 'Meet the Founders'}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
            {language === 'hi'
              ? 'India ka Trusted Study Companion। किसी भी कार्ड को टैप, क्लिक या Enter दबाकर पलटें।'
              : 'India ka Trusted Study Companion. Tap, click, or press Enter on either card to flip it.'}
          </p>
        </div>

        <div className="mt-6 h-[170px] sm:h-[205px] w-full rounded-2xl border border-white/10 bg-[#050918]/80 overflow-hidden">
          <TeamVbBrandCanvas variant="particles" force2D={force2D} />
        </div>

        {/* 2 Equal 3D-Tilt Flip Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FOUNDERS.map((founder) => (
            <FounderFlipCard
              key={founder.id}
              founder={founder}
              language={language}
              force2D={force2D}
            />
          ))}
        </div>

        {/* Unnamed Team Members + Join Community */}
        <section className="mt-16 rounded-3xl panel-surface-strong p-8 sm:p-12 text-center">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
            <Users className="w-6 h-6 text-cyan-300" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-white">
            {language === 'hi'
              ? 'और कई टीम मेंबर्स के साथ'
              : 'Aur kai team members ke saath'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {language === 'hi'
              ? 'TEAMVB केवल दो नाम नहीं हैं — यह उन छात्रों और सहयोगियों की साझा कोशिश है जो बेहतर शिक्षा उपकरण बनाने में मदद करते हैं।'
              : 'Behind Study Zone, Kush AI, and Kush AI Studio is a shared effort alongside additional contributors who help test, refine, and improve every release.'}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#040712] text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Join WhatsApp Community</span>
            </MagneticButton>
            <MagneticButton
              href={OFFICIAL_LINKS.telegramChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium"
            >
              <TelegramIcon className="w-4 h-4 text-[#26A5E4]" />
              <span>Telegram @theteamvb</span>
            </MagneticButton>
            <MagneticButton
              href={OFFICIAL_LINKS.xProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium"
            >
              <XBrandIcon className="w-4 h-4" />
              <span>X @theteamvb</span>
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}
