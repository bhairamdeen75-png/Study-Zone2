import { ArrowRight } from 'lucide-react';
import { FOUNDERS, TEAMVB_PROFILE } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { TeamVbBrandCanvas } from '../scenes/TeamVbBrandCanvas';
import { AppRoute } from '../utils/universeLogic';

interface TeamVbSectionProps {
  language: Language;
  force2D: boolean;
  showPageLink?: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function TeamVbSection({
  language,
  force2D,
  showPageLink = true,
  onNavigate,
}: TeamVbSectionProps) {
  const t = COPY[language].teamvb;

  return (
    <section
      id="teamvb"
      className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/5 bg-gradient-to-b from-[#040712] via-[#070d20] to-[#040712]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 h-[320px] sm:h-[380px] rounded-2xl border border-white/10 bg-[#050918]/80 overflow-hidden">
            <TeamVbBrandCanvas force2D={force2D} />
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cyan-300">{t.kicker}</p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              {t.heading}
            </h2>
            <p className="mt-2 text-lg font-medium text-slate-200">{t.tagline}</p>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              {language === 'hi' ? TEAMVB_PROFILE.whoWeAreHi : TEAMVB_PROFILE.whoWeAreEn}
            </p>

            {/* Compact Founders Preview */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {FOUNDERS.map((f) => {
                const isCyan = f.accentHex.toLowerCase() === '#06b6d4';
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onNavigate('/founders')}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl panel-surface border border-white/10 hover:border-cyan-400/40 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-semibold shrink-0 border ${
                        isCyan
                          ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
                          : 'bg-violet-500/15 text-violet-200 border-violet-400/35'
                      }`}
                    >
                      {f.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{f.name}</p>
                      <p className="text-xs text-slate-400">
                        {language === 'hi' ? f.roleHi : f.roleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-slate-400">
              {language === 'hi' ? 'और कई टीम मेंबर्स के साथ' : 'Aur kai team members ke saath'}
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div>
                <h3 className="text-base font-semibold text-white">{t.philosophyTitle}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {t.philosophyBody}
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{t.roadmapTitle}</h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-400">
                  {TEAMVB_PROFILE.roadmap.map((r) => (
                    <li key={r.index}>
                      <span className="font-mono text-cyan-300/90 mr-1.5">{r.index}.</span>
                      {language === 'hi' ? r.titleHi : r.titleEn}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {showPageLink && (
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/teamvb')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  <span>{t.explorePageBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/founders')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors cursor-pointer"
                >
                  <span>{language === 'hi' ? 'मिलिए फाउंडर्स से' : 'Meet the Founders'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
