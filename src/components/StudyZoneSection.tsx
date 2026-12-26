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
  DAY_IN_LIFE_STEPS,
  STUDY_ZONE_MODULES,
  StudyZoneModule,
  assetUrl,
} from '../data/brand';
import { COPY, Language } from '../data/translations';
import { ModuleJourneyCanvas } from '../scenes/ModuleJourneyCanvas';
import { AppRoute } from '../utils/universeLogic';
import { SceneViewport3D } from './SceneViewport3D';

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

/**
 * Home Section 5: Study Zone Dual Phone Showcase (Real Screenshot + Live Structure Preview)
 */
export function StudyZoneSection({
  language,
  showPageLink = true,
  onNavigate,
  onOpenLightbox,
}: StudyZoneSectionProps) {
  const [selectedId] = useState<string>('books-store');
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

        <div
          className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center perspective-1200"
          onPointerMove={handlePhoneMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          {/* Dual Realistic Smartphones */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-start justify-center gap-7 sm:gap-8">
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

          {/* Right: Quick Value Summary */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl panel-surface p-7 sm:p-8">
              <p className="text-xs font-medium text-cyan-300">
                {language === 'hi' ? 'असली इंटरफ़ेस · ईमानदार प्रीव्यू' : 'Real Interface · Honest Preview'}
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-white">
                {language === 'hi'
                  ? 'रट्टा नहीं, कॉन्सेप्ट क्लियर — एक ऐप में 8 मॉड्यूल'
                  : '8 Focused Study Modules in One Lightweight App'}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {language === 'hi'
                  ? 'बाएँ फोन में Study Zone Android ऐप का असली होम स्क्रीनशॉट है। दाएँ फोन में किसी भी मॉड्यूल की संरचना का साफ प्रीव्यू दिखाया गया है।'
                  : 'The left phone shows an actual capture from the Study Zone Android app. The right phone highlights module structure without fake screenshots.'}
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200">
                {[
                  language === 'hi' ? 'PDF नोट्स व ऑफ़लाइन डाउनलोड' : 'PDF notes & offline downloads',
                  language === 'hi' ? 'UP Board कक्षा 10 व 12 हब' : 'UP Board Class 10 & 12 Hub',
                  language === 'hi' ? 'पोमोडोरो फोकस टाइमर व प्लानर' : 'Pomodoro Focus Timer & Planner',
                  language === 'hi' ? 'Kush AI 7 गुरु मोड्स (ऐप में)' : 'Kush AI 7 Guru modes (in-app)',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400 leading-relaxed">
                {language === 'hi'
                  ? 'थर्ड-पार्टी किताबें और बोर्ड सामग्री अपने संबंधित प्रकाशकों और लेखकों की संपत्ति हैं।'
                  : 'Third-party books and board publications remain the property of their respective authors and publishers.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Home Section 6: 8 Modules 3D Journey (Scene E + student benefit + 3-step how-to-use + Day in Life example)
 */
export function ModuleJourneySection({
  language,
  force2D,
}: {
  language: Language;
  force2D: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>(STUDY_ZONE_MODULES[0].id);
  const selectedModule =
    STUDY_ZONE_MODULES.find((m) => m.id === selectedId) ?? STUDY_ZONE_MODULES[0];

  return (
    <section
      id="modules-journey"
      className="relative py-24 px-5 sm:px-8 border-t border-white/5 bg-gradient-to-b from-[#040712] via-[#060c20] to-[#040712]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">
            {language === 'hi' ? '8 मॉड्यूल्स की 3D यात्रा' : 'Interactive 3D Journey'}
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold text-white tracking-tight">
            {language === 'hi'
              ? 'हर Study Zone मॉड्यूल को जानें'
              : 'Explore All 8 Study Zone Modules'}
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            {language === 'hi'
              ? 'नीचे किसी भी मॉड्यूल को चुनकर 3D दृश्य, छात्र लाभ और 3 आसान उपयोग चरण देखें।'
              : 'Select any module below to switch the 3D scene and inspect its features, student benefit, and 3-step workflow.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5">
            <SceneViewport3D
              title="Module Journey"
              className="h-[340px] sm:h-[420px] bg-[#050918]/85"
              force2D={force2D}
            >
              {(controlsState) => (
                <ModuleJourneyCanvas
                  activeModuleId={selectedModule.id}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
          </div>

          <div className="lg:col-span-7 rounded-2xl panel-surface p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Module <span className="font-mono text-cyan-300 tabular-nums">{selectedModule.index}</span> / 08
                </span>
                <span>Study Zone</span>
              </div>
              <h3 className="mt-2.5 text-2xl sm:text-3xl font-semibold text-white">
                {language === 'hi' ? selectedModule.titleHi : selectedModule.titleEn}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {language === 'hi' ? selectedModule.subtitleHi : selectedModule.subtitleEn}
              </p>

              {/* Features */}
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(language === 'hi' ? selectedModule.itemsHi : selectedModule.itemsEn).map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-200 py-1.5 border-b border-white/[0.06]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Benefit */}
              <div className="mt-5 rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4">
                <p className="text-xs font-semibold text-cyan-300">
                  {language === 'hi' ? 'Student ko kya fayda' : 'Student Benefit'}
                </p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                  {language === 'hi' ? selectedModule.benefitHi : selectedModule.benefitEn}
                </p>
              </div>
            </div>

            {/* 3-step How to Use */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-xs font-semibold text-slate-300 mb-3">
                {language === 'hi' ? 'Kaise use karein (3 steps)' : 'How to Use (3 Steps)'}
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
                {(language === 'hi' ? selectedModule.howToUseHi : selectedModule.howToUseEn).map((step, i) => (
                  <li key={step} className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                    <span className="font-mono text-cyan-300 block mb-1">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* 8 Module Selector Buttons */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {STUDY_ZONE_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] ?? BookOpen;
            const active = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                aria-pressed={active}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-cyan-500/12 border-cyan-400/60'
                    : 'bg-[#080e24]/80 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className={`w-4 h-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} aria-hidden="true" />
                  <span className="text-xs font-mono text-slate-400 tabular-nums">{mod.index}</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-white">
                  {language === 'hi' ? mod.titleHi : mod.titleEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Ek Student ka Din (Clearly Example, NOT Review) */}
        <div className="mt-12 rounded-2xl panel-surface p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="text-xs font-medium text-cyan-300">
                {language === 'hi'
                  ? 'उदाहरण दिनचर्या · रिव्यू नहीं है'
                  : 'Example Routine · Not a Review'}
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-white">
                {language === 'hi' ? 'एक छात्र का दिन' : 'Ek Student ka Din'}
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {DAY_IN_LIFE_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                  <span>{item.step}</span>
                  <span>{language === 'hi' ? item.timeHi : item.timeEn}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {language === 'hi' ? item.titleHi : item.titleEn}
                </p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Home Section 7: Dedicated UP Board Zone (Class 10 & 12)
 */
export function UpBoardZoneSection({
  language,
  onNavigate,
}: {
  language: Language;
  onNavigate: (route: AppRoute) => void;
}) {
  return (
    <section
      id="up-board"
      className="relative py-20 sm:py-24 px-5 sm:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl panel-surface-strong p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-violet-300 text-sm font-medium mb-3">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
              <span>{language === 'hi' ? 'यूपी बोर्ड स्टडी हब' : 'UP Board Study Hub'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              {language === 'hi'
                ? 'कक्षा 10 और कक्षा 12 के लिए समर्पित परीक्षा केंद्र'
                : 'Built for Class 10 & Class 12 Board Prep'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {language === 'hi'
                ? 'टाइम टेबल, शॉर्ट नोट्स, किताबें, मॉडल पेपर और अनसॉल्व्ड पेपर — सब एक व्यवस्थित जगह पर। अतिरिक्त अनसॉल्व्ड पेपर पारदर्शी पॉइंट-आधारित सिस्टम से अनलॉक होते हैं।'
                : 'Time Table, Short Notes, Books, Model Papers, and Unsolved Papers organized cleanly for UP Board tracks, with transparent point-based unlocking for extra resources.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/study-zone')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors cursor-pointer"
            >
              <span>{language === 'hi' ? 'Books Store व पूरा गाइड देखें' : 'Inspect Books Store & Full Guide'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: 'Class 10', descEn: 'Time table, notes & model papers', descHi: 'टाइम टेबल, नोट्स व मॉडल पेपर' },
              { label: 'Class 12', descEn: 'Subject folders & unsolved sets', descHi: 'विषय फ़ोल्डर व अनसॉल्व्ड पेपर' },
              { label: 'Model Papers', descEn: 'Exam-format revision practice', descHi: 'परीक्षा पैटर्न अभ्यास' },
              { label: 'Points Unlock', descEn: 'Transparent access inside app', descHi: 'ऐप में पारदर्शी अनलॉक' },
            ].map((card) => (
              <div key={card.label} className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <p className="text-base font-semibold text-white">{card.label}</p>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? card.descHi : card.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
