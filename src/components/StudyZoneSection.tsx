import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Home,
  Library,
  Maximize2,
  MessageSquare,
  Settings,
  Timer,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  STUDY_ZONE_MODULES,
  StudyZoneModule,
  assetUrl,
} from '../data/brand';
import { COPY, Language } from '../data/translations';
import { AppRoute } from '../utils/universeLogic';

interface StudyZoneSectionProps {
  language: Language;
  showPageLink?: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenLightbox: () => void;
}

const MODULE_ICONS: Record<string, typeof Home> = {
  'home-dashboard': Home,
  'learning-resources': Library,
  'books-store': BookOpen,
  'up-board-hub': GraduationCap,
  'live-chat': MessageSquare,
  'focus-timer': Timer,
  'study-planner': CalendarDays,
  settings: Settings,
};

export function StudyZoneSection({
  language,
  showPageLink = true,
  onNavigate,
  onOpenLightbox,
}: StudyZoneSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('books-store');
  const t = COPY[language].studyZone;

  const selectedModule: StudyZoneModule =
    STUDY_ZONE_MODULES.find((m) => m.id === selectedId) ?? STUDY_ZONE_MODULES[2];

  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePhoneMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  return (
    <section
      id="study-zone"
      className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
                alt="Study Zone icon"
                className="w-10 h-10 rounded-xl object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-medium text-cyan-300">{t.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              {t.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.subheading}
            </p>
          </div>
          {showPageLink && (
            <button
              type="button"
              onClick={() => onNavigate('/study-zone')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.explorePageBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Dual Realistic Smartphones Showcase */}
        <div
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center perspective-1200"
          onPointerMove={handlePhoneMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Left: Dual Phone Stage */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start justify-center gap-7 sm:gap-8">
            {/* Phone 1: Real uploaded screenshot */}
            <figure className="flex flex-col items-center">
              <div
                className="relative w-[240px] sm:w-[248px] h-[518px] rounded-[34px] p-2 bg-gradient-to-b from-slate-500/50 via-slate-800 to-slate-950 shadow-[0_24px_64px_rgba(6,182,212,0.18)] border border-white/15 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y - 5}deg)`,
                }}
              >
                <div className="relative rounded-[26px] overflow-hidden bg-[#060812] w-full h-full">
                  <img
                    src={assetUrl(BRAND_ASSETS.studyZoneScreenshot)}
                    alt="Real Study Zone Android app home dashboard screenshot"
                    className="w-full h-full block object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <figcaption className="mt-4 text-center max-w-[250px] flex flex-col items-center">
                <p className="text-xs font-semibold text-cyan-300">{t.phone1Label}</p>
                <p className="text-xs text-slate-400 mt-1">{t.phone1Caption}</p>
                <button
                  type="button"
                  onClick={onOpenLightbox}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-cyan-500/20 border border-white/15 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.enlargeBtn}</span>
                </button>
              </figcaption>
            </figure>

            {/* Phone 2: Honest Interactive Feature Structure Preview */}
            <figure className="flex flex-col items-center">
              <div
                className="relative w-[240px] sm:w-[248px] h-[518px] rounded-[34px] p-2 bg-gradient-to-b from-violet-400/35 via-slate-800 to-slate-950 shadow-[0_24px_64px_rgba(124,58,237,0.18)] border border-white/15 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + 5}deg)`,
                }}
              >
                <div className="rounded-[26px] bg-[#090d22] border border-white/5 p-4 w-full h-full flex flex-col justify-between overflow-hidden">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <img
                          src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
                          alt=""
                          className="w-5 h-5 rounded-md object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-xs font-semibold text-white">Study Zone</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {selectedModule.index} / 08
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-[11px] text-violet-300 font-medium">
                        {selectedModule.previewScreen.caption}
                      </p>
                      <h3 className="text-lg font-semibold text-white mt-1">
                        {selectedModule.previewScreen.heading}
                      </h3>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {selectedModule.previewScreen.rows.map((row) => (
                        <div
                          key={row.label}
                          className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]"
                        >
                          <p className="text-xs font-semibold text-slate-100">{row.label}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {row.meta}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Android App Module</span>
                    <span className="text-cyan-300 font-medium">Preview</span>
                  </div>
                </div>
              </div>
              <figcaption className="mt-4 text-center max-w-[250px]">
                <p className="text-xs font-semibold text-violet-300">{t.phone2Label}</p>
                <p className="text-xs text-slate-400 mt-1">{t.phone2Caption}</p>
              </figcaption>
            </figure>
          </div>

          {/* Right: Active Module Highlight */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl panel-surface p-7 sm:p-8">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                <span>
                  Module <span className="font-mono text-cyan-300 tabular-nums">{selectedModule.index}</span> · Study Zone Ecosystem
                </span>
                <span className="text-slate-400">Android</span>
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl font-semibold text-white">
                {language === 'hi' ? selectedModule.titleHi : selectedModule.titleEn}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {language === 'hi' ? selectedModule.subtitleHi : selectedModule.subtitleEn}
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(language === 'hi' ? selectedModule.itemsHi : selectedModule.itemsEn).map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-200 py-2 border-b border-white/[0.06]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* All 8 Feature Selector Modules */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDY_ZONE_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] ?? BookOpen;
            const active = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-cyan-500/12 border-cyan-400/60'
                    : 'bg-[#0a1126]/75 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={`w-5 h-5 ${active ? 'text-cyan-300' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {mod.index}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-semibold text-white">
                  {language === 'hi' ? mod.titleHi : mod.titleEn}
                </h4>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? mod.subtitleHi : mod.subtitleEn}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
