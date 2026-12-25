import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ECOSYSTEM_NODES, EcosystemNode, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { EcosystemCanvas } from '../scenes/EcosystemCanvas';
import { AppRoute } from '../utils/universeLogic';
import { SceneViewport3D } from './SceneViewport3D';

interface EcosystemSectionProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function EcosystemSection({
  language,
  force2D,
  onNavigate,
}: EcosystemSectionProps) {
  const [activeId, setActiveId] = useState<EcosystemNode['id']>('teamvb');
  const t = COPY[language].ecosystem;

  const activeNode =
    ECOSYSTEM_NODES.find((n) => n.id === activeId) ?? ECOSYSTEM_NODES[0];

  return (
    <section
      id="ecosystem"
      className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">{t.kicker}</p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold text-white tracking-tight">
            {t.heading}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{t.subheading}</p>
        </div>

        {/* Interactive Node Selector Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Ecosystem Nodes">
          {ECOSYSTEM_NODES.map((node) => {
            const active = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(node.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white/12 border-cyan-400/70 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <img
                  src={assetUrl(node.logo)}
                  alt=""
                  className="w-5 h-5 rounded object-cover"
                  referrerPolicy="no-referrer"
                />
                <span>{node.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <SceneViewport3D
              title="TEAMVB Ecosystem"
              className="h-[360px] sm:h-[440px] bg-[#050916]/85"
              hint={t.hint}
              force2D={force2D}
            >
              {(controlsState) => (
                <EcosystemCanvas
                  activeNodeId={activeId}
                  onSelectNode={setActiveId}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
          </div>

          <div className="lg:col-span-4 rounded-2xl panel-surface p-7 flex flex-col justify-between">
            <div>
              <img
                src={assetUrl(activeNode.logo)}
                alt={`${activeNode.name} emblem`}
                className="w-16 h-16 rounded-2xl object-cover border border-white/10"
                referrerPolicy="no-referrer"
              />
              <p className="mt-5 text-xs text-slate-400">
                {language === 'hi' ? activeNode.roleHi : activeNode.roleEn}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-white">{activeNode.name}</h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {language === 'hi' ? activeNode.descriptionHi : activeNode.descriptionEn}
              </p>
              <p className="mt-4 text-xs text-cyan-300 font-medium">
                {language === 'hi' ? activeNode.statusHi : activeNode.statusEn}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(activeNode.route as AppRoute)}
              className="mt-8 inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors cursor-pointer"
            >
              <span>{t.openSection}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
