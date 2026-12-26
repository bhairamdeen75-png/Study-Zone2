import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen, Download, Maximize2 } from 'lucide-react';
import { BRAND_ASSETS, DAY_IN_LIFE_STEPS, OFFICIAL_LINKS, STUDY_ZONE_MODULES, assetUrl } from '../data/brand';
import {
  BOOKS_STORE_HIGHLIGHTS,
  STUDY_ZONE_FULL_FEATURES,
} from '../data/expandedContent';
import { Language } from '../data/translations';
import { BooksStore3DCanvas } from '../scenes/BooksStore3DCanvas';
import { StudyZonePhonesCanvas } from '../scenes/StudyZonePhonesCanvas';
import { AppRoute } from '../utils/universeLogic';
import { DownloadBand } from '../components/DownloadBand';
import { SceneViewport3D } from '../components/SceneViewport3D';

interface StudyZonePageProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenLightbox: () => void;
}

type FeatureCat = 'All' | 'Core' | 'Store' | 'Community' | 'Productivity' | 'Account';

export function StudyZonePage({
  language,
  force2D,
  onNavigate,
  onOpenLightbox,
}: StudyZonePageProps) {
  const [category, setCategory] = useState<FeatureCat>('All');
  const [phoneBMode, setPhoneBMode] = useState<
    'books-store' | 'up-board-hub' | 'focus-timer' | 'study-planner'
  >('books-store');

  const categories: FeatureCat[] = [
    'All',
    'Core',
    'Store',
    'Community',
    'Productivity',
    'Account',
  ];

  const visibleFeatures =
    category === 'All'
      ? STUDY_ZONE_FULL_FEATURES
      : STUDY_ZONE_FULL_FEATURES.filter((f) => f.category === category);

  return (
    <div className="pt-28 pb-10">
      {/* Page Hero with Real Dual 3D Phones */}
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
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
                alt="Study Zone logo"
                className="w-12 h-12 rounded-2xl object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-medium text-cyan-300">
                Flagship Android Learning Companion
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              {language === 'hi'
                ? 'Study Zone — आपकी संपूर्ण पढ़ाई का साथी'
                : 'Study Zone — Complete Learning Ecosystem'}
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {language === 'hi'
                ? 'रट्टा नहीं, कॉन्सेप्ट क्लियर। PDF नोट्स, वीडियो लेक्चर, बुक्स स्टोर, यूपी बोर्ड हब, लाइव चैट, फोकस टाइमर और Kush AI एक ही ऐप में।'
                : 'Ratta nahi, concept clear. Bring together structured PDF notes, video lectures, Books Store, UP Board Study Hub, Live Chat, Focus Timer, Study Planner, and Kush AI inside one lightweight Android app.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.apkRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Latest APK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenLightbox}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                <span>Inspect Real Screenshot</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SceneViewport3D
              title="Study Zone Phones"
              className="h-[420px] sm:h-[470px] bg-[#050918]/80"
              force2D={force2D}
            >
              {(controlsState) => (
                <StudyZonePhonesCanvas
                  activeScreen={phoneBMode}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Phone A: real Study Zone Home screenshot · Phone B: interactive module preview
              </p>
              <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10">
                {(
                  [
                    ['books-store', 'Books Store'],
                    ['up-board-hub', 'UP Board'],
                    ['focus-timer', 'Focus Timer'],
                    ['study-planner', 'Planner'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPhoneBMode(id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      phoneBMode === id
                        ? 'bg-cyan-400 text-[#040712]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Books Store Showcase */}
      <section className="mt-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl panel-surface p-8 sm:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-cyan-300 text-sm font-medium mb-3">
                <BookOpen className="w-4 h-4" />
                <span>Dedicated Showcase</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">
                {language === 'hi'
                  ? 'Books Store और इन-बिल्ट PDF रीडर'
                  : 'Books Store & Built-in PDF Reader'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {language === 'hi'
                  ? 'किताबें, मॉड्यूल और टेस्ट सीरीज़ खोजें, विवरण देखें, डाउनलोड करें और सीधे ऐप में पेज नेविगेशन, ज़ूम व रीज़्यूम रीडिंग के साथ पढ़ें।'
                  : 'Search across books, modules, and test series, inspect book details and available ratings, save files offline, and read smoothly using the built-in PDF reader with page navigation, zoom, and resume reading.'}
              </p>
            </div>
            <p className="text-xs text-slate-400 max-w-xs">
              Note: Dedicated Books Store screenshots have not been uploaded yet; only the real Study Zone Home Dashboard screenshot is shown as a capture.
            </p>
          </div>

          <div className="mt-8">
            <SceneViewport3D
              title="Books Store 3D"
              className="h-[340px] sm:h-[400px] bg-[#040817]/90"
              force2D={force2D}
            >
              {(controlsState) => (
                <BooksStore3DCanvas force2D={force2D} controlsState={controlsState} />
              )}
            </SceneViewport3D>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BOOKS_STORE_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.titleEn}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-5"
              >
                <p className="text-xs font-mono text-cyan-300 tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {language === 'hi' ? item.titleHi : item.titleEn}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {language === 'hi' ? item.bodyHi : item.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 18-Topic Feature Catalog */}
      <section className="mt-24 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-4xl font-semibold text-white">
              {language === 'hi'
                ? 'सभी 18 Study Zone विशेषताएं'
                : 'Complete Study Zone Guide'}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Detailed overview of what each module does and how it helps students daily.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-cyan-400 text-[#040712]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleFeatures.map((feat) => (
            <article
              key={feat.index}
              className="rounded-xl panel-surface p-6 flex flex-col justify-between hover:border-cyan-400/35 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono text-cyan-300 tabular-nums">{feat.index}</span>
                  <span>{feat.category}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {language === 'hi' ? feat.titleHi : feat.titleEn}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {language === 'hi' ? feat.summaryHi : feat.summaryEn}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/[0.07] text-xs text-slate-400 leading-relaxed">
                <span className="text-slate-200 font-medium">
                  {language === 'hi' ? 'लाभ: ' : 'Benefit: '}
                </span>
                {language === 'hi' ? feat.benefitHi : feat.benefitEn}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-400 leading-relaxed max-w-3xl">
          Ownership transparency: Third-party textbooks, state board syllabi, and reference publications remain the property of their respective authors and publishers. TEAMVB does not claim publishing ownership or authorization unless explicitly held.
        </p>
      </section>

      {/* 8 Modules: Benefit & 3-Step How to Use */}
      <section className="mt-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white">
          {language === 'hi' ? 'कैसे इस्तेमाल करें — 8 मॉड्यूल्स' : 'How to Use — All 8 Modules'}
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {STUDY_ZONE_MODULES.map((mod) => (
            <div key={mod.id} className="rounded-2xl panel-surface p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {language === 'hi' ? mod.titleHi : mod.titleEn}
                </h3>
                <span className="text-xs font-mono text-cyan-300">{mod.index}</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-cyan-200/90">
                <span className="font-semibold">
                  {language === 'hi' ? 'Student ko fayda: ' : 'Student benefit: '}
                </span>
                {language === 'hi' ? mod.benefitHi : mod.benefitEn}
              </p>
              <ol className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                {(language === 'hi' ? mod.howToUseHi : mod.howToUseEn).map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono text-cyan-300 shrink-0">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Ek Student Ka Din (Explicitly Example, NOT Review) */}
      <section className="mt-20 px-5 sm:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl panel-surface p-7 sm:p-10">
          <p className="text-xs font-medium text-cyan-300">
            {language === 'hi'
              ? 'उदाहरण दिनचर्या · रिव्यू नहीं है'
              : 'Illustrative Example Routine · Not a Review'}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-white">
            {language === 'hi' ? 'एक छात्र का दिन' : 'Ek Student ka Din'}
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DAY_IN_LIFE_STEPS.map((item) => (
              <div key={item.step} className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div className="flex items-center justify-between text-xs text-cyan-300 font-mono">
                  <span>{item.step}</span>
                  <span>{language === 'hi' ? item.timeHi : item.timeEn}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-white">
                  {language === 'hi' ? item.titleHi : item.titleEn}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DownloadBand language={language} />
    </div>
  );
}
