import { ArrowRight } from 'lucide-react';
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
            <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-2xl">
              {t.description}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-white/10">
              <div>
                <h3 className="text-base font-semibold text-white">{t.philosophyTitle}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {t.philosophyBody}
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{t.roadmapTitle}</h3>
                <ul className="mt-2 space-y-2 text-sm text-slate-400">
                  <li>01. Strengthening Study Zone Android reliability</li>
                  <li>02. Expanding Kush AI bilingual study workflows</li>
                  <li>03. Iteratively rolling out Kush AI Studio areas</li>
                </ul>
              </div>
            </div>

            {showPageLink && (
              <button
                type="button"
                onClick={() => onNavigate('/teamvb')}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
              >
                <span>{t.explorePageBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
