import { ArrowLeft, Mail } from 'lucide-react';
import { ECOSYSTEM_NODES, OFFICIAL_LINKS, assetUrl } from '../data/brand';
import { Language } from '../data/translations';
import { EcosystemSection } from '../components/EcosystemSection';
import { TeamVbBrandCanvas } from '../scenes/TeamVbBrandCanvas';
import { DownloadBand } from '../components/DownloadBand';
import { TelegramIcon } from '../components/SocialIcons';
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
          <span>Back to Universe Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-2xl border border-white/10 bg-[#050918]/80 overflow-hidden">
            <TeamVbBrandCanvas force2D={force2D} />
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cyan-300">Brand Story &amp; Identity</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              Meet TEAMVB
            </h1>
            <p className="mt-2 text-xl font-medium text-slate-200">Build. Learn. Grow.</p>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              {language === 'hi'
                ? 'TEAMVB वह डेवलपमेंट पहचान है जो Study Zone और इसके विकासशील एआई-सहायता प्राप्त लर्निंग व क्रिएटिव इकोसिस्टम का निर्माण करती है। हमारा ध्यान वास्तविक छात्र उपयोगिता, सरल इंटरफ़ेस और पारदर्शी अपडेट पर है।'
                : 'TEAMVB is the independent development identity behind Study Zone, Kush AI, and Kush AI Studio. Rather than building bloated templates or inflated marketing claims, TEAMVB focuses on practical student utility, lightweight Android performance, bilingual clarity, and honest release communication.'}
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

        {/* Philosophy & Ecosystem Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl panel-surface p-6">
            <h2 className="text-lg font-semibold text-white">Development Philosophy</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Concept-first learning, clean dark-mode readability, fast loading on mid-range Android devices, and gradual improvements shaped by real student feedback.
            </p>
          </div>
          <div className="rounded-xl panel-surface p-6">
            <h2 className="text-lg font-semibold text-white">Transparency Commitment</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              We do not publish fabricated user numbers, revenue claims, registered corporate status, partnerships, or synthetic testimonials. Only verified facts and official release URLs are shared.
            </p>
          </div>
          <div className="rounded-xl panel-surface p-6">
            <h2 className="text-lg font-semibold text-white">Future Direction</h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Continuing to harden Study Zone offline PDFs and board hubs, refining Kush AI bilingual assistance, and carefully rolling out Kush AI Studio creative tools over time.
            </p>
          </div>
        </div>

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
              <p className="mt-1 text-xs text-cyan-300">{language === 'hi' ? node.statusHi : node.statusEn}</p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {language === 'hi' ? node.descriptionHi : node.descriptionEn}
              </p>
            </button>
          ))}
        </div>
      </section>

      <EcosystemSection language={language} force2D={force2D} onNavigate={onNavigate} />
      <DownloadBand language={language} />
    </div>
  );
}
