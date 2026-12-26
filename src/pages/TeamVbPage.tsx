import { ArrowLeft, ArrowRight, Mail, Users } from 'lucide-react';
import {
  ECOSYSTEM_NODES,
  FOUNDERS,
  OFFICIAL_LINKS,
  TEAMVB_PROFILE,
  assetUrl,
} from '../data/brand';
import { Language } from '../data/translations';
import { TeamVbBrandCanvas } from '../scenes/TeamVbBrandCanvas';
import { EcosystemSection } from '../components/EcosystemSection';
import { DownloadBand } from '../components/DownloadBand';
import { MagneticButton } from '../components/InteractiveUI';
import { TelegramIcon, WhatsAppIcon, XBrandIcon } from '../components/SocialIcons';
import { AppRoute } from '../utils/universeLogic';

interface TeamVbPageProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function TeamVbPage({ language, force2D, onNavigate }: TeamVbPageProps) {
  return (
    <div className="pt-28 pb-8">
      <section className="px-5 sm:px-8 max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'hi' ? 'यूनिवर्स होम पर वापस जाएं' : 'Back to Universe Home'}</span>
        </button>

        {/* Hum Kaun Hain */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-2xl border border-white/10 bg-[#050918]/80 overflow-hidden">
            <TeamVbBrandCanvas force2D={force2D} />
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cyan-300">
              {language === 'hi' ? 'हम कौन हैं' : 'Who We Are'}
            </p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              Meet TEAMVB
            </h1>
            <p className="mt-2 text-xl font-medium text-slate-200">
              Build. Learn. Grow. · Ratta nahi, concept clear.
            </p>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              {language === 'hi' ? TEAMVB_PROFILE.whoWeAreHi : TEAMVB_PROFILE.whoWeAreEn}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <a
                href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200"
              >
                <Mail className="w-4 h-4" />
                <span>{OFFICIAL_LINKS.supportEmail}</span>
              </a>
              <a
                href={OFFICIAL_LINKS.telegramChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#26A5E4] hover:text-[#5bc0f8]"
              >
                <TelegramIcon className="w-4 h-4" />
                <span>@theteamvb</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hamari Kahani + Mission + Vision */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl panel-surface p-6 sm:p-7">
            <p className="text-xs font-mono text-cyan-300">01</p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {language === 'hi' ? 'हमारी कहानी' : 'Our Story'}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {language === 'hi' ? TEAMVB_PROFILE.storyHi : TEAMVB_PROFILE.storyEn}
            </p>
          </div>
          <div className="rounded-2xl panel-surface p-6 sm:p-7">
            <p className="text-xs font-mono text-violet-300">02</p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {language === 'hi' ? 'मिशन' : 'Mission'}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {language === 'hi' ? TEAMVB_PROFILE.missionHi : TEAMVB_PROFILE.missionEn}
            </p>
          </div>
          <div className="rounded-2xl panel-surface p-6 sm:p-7">
            <p className="text-xs font-mono text-fuchsia-300">03</p>
            <h2 className="mt-2 text-xl font-semibold text-white">
              {language === 'hi' ? 'विज़न' : 'Vision'}
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              {language === 'hi' ? TEAMVB_PROFILE.visionHi : TEAMVB_PROFILE.visionEn}
            </p>
          </div>
        </div>

        {/* Core Values (4) */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            {language === 'hi' ? 'हमारे मूल्य' : 'Our Core Values'}
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAMVB_PROFILE.values.map((val, idx) => (
              <div key={val.titleEn} className="rounded-xl panel-surface p-5 sm:p-6">
                <span className="text-xs font-mono text-cyan-300 tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-base font-semibold text-white">
                  {language === 'hi' ? val.titleHi : val.titleEn}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {language === 'hi' ? val.bodyHi : val.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Founders Card + Link to /founders */}
        <section className="mt-16 rounded-2xl panel-surface-strong p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-cyan-300">
                {language === 'hi' ? 'फाउंडर्स' : 'Founders'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                {language === 'hi' ? 'मिलिए TEAMVB फाउंडर्स से' : 'Meet the Founders'}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                {language === 'hi' ? 'और कई टीम मेंबर्स के साथ' : 'Aur kai team members ke saath'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/founders')}
              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 self-start md:self-auto cursor-pointer"
            >
              <span>{language === 'hi' ? 'फाउंडर्स पेज खोलें' : 'Open Founders Page'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOUNDERS.map((f) => {
              const isCyan = f.accentHex.toLowerCase() === '#06b6d4';
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onNavigate('/founders')}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 text-left transition-colors cursor-pointer"
                >
                  <span
                    className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-semibold shrink-0 border ${
                      isCyan
                        ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
                        : 'bg-violet-500/15 text-violet-200 border-violet-400/35'
                    }`}
                  >
                    {f.initials}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{f.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {language === 'hi' ? f.roleHi : f.roleEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Roadmap (3 Steps) */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            {language === 'hi' ? 'इकोसिस्टम रोडमैप' : 'Ecosystem Roadmap'}
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEAMVB_PROFILE.roadmap.map((r) => (
              <div key={r.index} className="rounded-xl panel-surface p-6">
                <span className="text-xs font-mono text-cyan-300 tabular-nums">{r.index}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {language === 'hi' ? r.titleHi : r.titleEn}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {language === 'hi' ? r.bodyHi : r.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Ecosystem Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {ECOSYSTEM_NODES.filter((n) => n.id !== 'teamvb').map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => onNavigate(node.route as AppRoute)}
              className="text-left rounded-xl panel-surface p-6 hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              <img
                src={assetUrl(node.logo)}
                alt={node.name}
                className="w-12 h-12 rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <h3 className="mt-4 text-lg font-semibold text-white">{node.name}</h3>
              <p className="mt-1 text-xs text-cyan-300">
                {language === 'hi' ? node.statusHi : node.statusEn}
              </p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {language === 'hi' ? node.descriptionHi : node.descriptionEn}
              </p>
            </button>
          ))}
        </div>

        {/* Join Community */}
        <section className="mt-16 rounded-2xl panel-surface p-8 text-center">
          <Users className="w-7 h-7 text-cyan-300 mx-auto" aria-hidden="true" />
          <h2 className="mt-3 text-2xl font-semibold text-white">
            {language === 'hi' ? 'समुदाय से जुड़ें' : 'Join the TEAMVB Community'}
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-xl mx-auto">
            {language === 'hi'
              ? 'रिलीज़ अपडेट और छात्र चर्चाओं के लिए आधिकारिक चैनल।'
              : 'Follow official release updates and connect with students across verified channels.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#040712] text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Community</span>
            </MagneticButton>
            <MagneticButton
              href={OFFICIAL_LINKS.telegramChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium"
            >
              <TelegramIcon className="w-4 h-4 text-[#26A5E4]" />
              <span>Telegram Channel</span>
            </MagneticButton>
            <MagneticButton
              href={OFFICIAL_LINKS.xProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium"
            >
              <XBrandIcon className="w-4 h-4" />
              <span>X @theteamvb</span>
            </MagneticButton>
          </div>
        </section>
      </section>

      <EcosystemSection language={language} force2D={force2D} onNavigate={onNavigate} />
      <DownloadBand language={language} />
    </div>
  );
}
