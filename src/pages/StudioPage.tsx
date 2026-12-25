import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import { STUDIO_FULL_AREAS } from '../data/expandedContent';
import { Language } from '../data/translations';
import { StudioLabCanvas } from '../scenes/StudioLabCanvas';
import { EcosystemSection } from '../components/EcosystemSection';
import { SceneViewport3D } from '../components/SceneViewport3D';
import { AppRoute } from '../utils/universeLogic';

interface StudioPageProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function StudioPage({ language, force2D, onNavigate }: StudioPageProps) {
  const [selectedAreaId, setSelectedAreaId] = useState(STUDIO_FULL_AREAS[0].id);
  const activeArea =
    STUDIO_FULL_AREAS.find((a) => a.id === selectedAreaId) ?? STUDIO_FULL_AREAS[0];

  return (
    <div className="pt-28 pb-12">
      <section className="px-5 sm:px-8 max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm text-fuchsia-300 hover:text-fuchsia-200 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Universe Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl(BRAND_ASSETS.kushAiStudioLogo)}
                alt="Kush AI Studio logo"
                className="w-12 h-12 rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-medium text-fuchsia-300">
                Creative Workspace · Rolling Out
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              {language === 'hi' ? 'Kush AI Studio' : 'Imagine It. Create It.'}
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {language === 'hi'
                ? 'रचनात्मक प्रोजेक्ट्स और शैक्षिक विज़ुअल्स के लिए एक विकासशील डिजिटल लैब। प्रत्येक क्षेत्र की वास्तविक उपलब्धता स्पष्ट रूप से दिखाई गई है।'
                : 'An evolving creative laboratory uniting visual ideation, educational diagrams, layouts, presentations, and 3D exploration. Every workspace area below clearly reflects its actual availability status.'}
            </p>
            <div className="mt-6 rounded-xl p-4 bg-fuchsia-950/30 border border-fuchsia-400/25 text-xs sm:text-sm text-fuchsia-100 leading-relaxed">
              Public Rollout Transparency: Kush AI Studio areas marked In Development, Planned Rollout, or Coming Soon are not advertised as publicly active. AI Photo and Design remain cleanly separated workspaces.
            </div>
          </div>

          <div className="lg:col-span-7">
            <SceneViewport3D
              title="Kush AI Studio Lab"
              className="h-[380px] sm:h-[440px] bg-[#08061a]/80"
              force2D={force2D}
            >
              {(controlsState) => (
                <StudioLabCanvas
                  activeAccentHex={activeArea.accentHex}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>
                Active focus: <strong className="text-white">{activeArea.title}</strong> ({language === 'hi' ? activeArea.statusHi : activeArea.statusEn})
              </span>
              <span>Select any card below to shift 3D lab lighting</span>
            </div>
          </div>
        </div>

        {/* All 9 Separate Studio Areas */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STUDIO_FULL_AREAS.map((area) => {
            const active = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedAreaId(area.id)}
                className={`text-left rounded-xl p-6 border transition-colors flex flex-col justify-between cursor-pointer ${
                  active
                    ? 'bg-fuchsia-500/12 border-fuchsia-400/65'
                    : 'panel-surface hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono text-fuchsia-300 tabular-nums">{area.index}</span>
                    <span>{language === 'hi' ? area.statusHi : area.statusEn}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-white">
                    {language === 'hi' ? area.titleHi : area.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {language === 'hi' ? area.summaryHi : area.summaryEn}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-white/[0.06] text-xs text-slate-400">
                  {area.points.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <EcosystemSection language={language} force2D={force2D} onNavigate={onNavigate} />
    </div>
  );
}
