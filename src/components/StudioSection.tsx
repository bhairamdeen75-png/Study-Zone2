import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_AREAS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { StudioLabCanvas } from '../scenes/StudioLabCanvas';
import { AppRoute } from '../utils/universeLogic';
import { SceneViewport3D } from './SceneViewport3D';

interface StudioSectionProps {
  language: Language;
  force2D: boolean;
  showPageLink?: boolean;
  onNavigate: (route: AppRoute) => void;
}

type CategoryFilter = 'All' | 'Creation' | 'Education' | 'Workspace';

export function StudioSection({
  language,
  force2D,
  showPageLink = true,
  onNavigate,
}: StudioSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeAreaId, setActiveAreaId] = useState<string>(STUDIO_AREAS[0].id);
  const t = COPY[language].studio;

  const visibleAreas =
    filter === 'All'
      ? STUDIO_AREAS
      : STUDIO_AREAS.filter((area) => area.category === filter);

  const filterButtons: CategoryFilter[] = ['All', 'Creation', 'Education', 'Workspace'];

  return (
    <section
      id="kush-ai-studio"
      className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl(BRAND_ASSETS.kushAiStudioLogo)}
                alt="Kush AI Studio logo"
                className="w-10 h-10 rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-medium text-fuchsia-300">{t.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              {t.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.subheading}
            </p>

            <div className="mt-6 rounded-xl p-4 bg-fuchsia-950/30 border border-fuchsia-400/25 text-xs sm:text-sm text-fuchsia-100 leading-relaxed">
              {t.availabilityNotice}
            </div>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              {t.distinctionNote}
            </p>

            {showPageLink && (
              <button
                type="button"
                onClick={() => onNavigate('/kush-ai-studio')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fuchsia-300 hover:text-fuchsia-200 transition-colors cursor-pointer"
              >
                <span>{t.explorePageBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="lg:col-span-6">
            <SceneViewport3D
              title="Kush AI Studio"
              className="h-[340px] sm:h-[400px] bg-[#08061a]/80"
              force2D={force2D}
            >
              {(controlsState) => (
                <StudioLabCanvas
                  activeAreaId={activeAreaId}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10"
            role="tablist"
            aria-label="Filter Kush AI Studio areas"
          >
            {filterButtons.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  filter === cat
                    ? 'bg-fuchsia-500/25 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400 tabular-nums">
            Showing {visibleAreas.length} of {STUDIO_AREAS.length} creative areas
          </p>
        </div>

        {/* Studio Areas Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleAreas.map((area) => {
            const isSelected = area.id === activeAreaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setActiveAreaId(area.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-xl panel-surface p-6 flex flex-col justify-between transition-colors cursor-pointer border ${
                  isSelected
                    ? 'border-fuchsia-400/70 bg-fuchsia-500/10'
                    : 'border-white/10 hover:border-fuchsia-400/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono tabular-nums text-fuchsia-300">{area.index}</span>
                    <span>
                      {language === 'hi' ? area.statusLabelHi : area.statusLabelEn}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {language === 'hi' ? area.titleHi : area.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {language === 'hi' ? area.descriptionHi : area.descriptionEn}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-white/[0.06] text-xs text-slate-400">
                  {area.items.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
