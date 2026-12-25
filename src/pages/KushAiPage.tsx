import { ArrowLeft } from 'lucide-react';
import { KUSH_AI_GURU_MODES } from '../data/brand';
import { Language } from '../data/translations';
import { AppRoute } from '../utils/universeLogic';
import { KushAiSection } from '../components/KushAiSection';
import { DownloadBand } from '../components/DownloadBand';

interface KushAiPageProps {
  language: Language;
  force2D: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function KushAiPage({ language, force2D, onNavigate }: KushAiPageProps) {
  return (
    <div className="pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-sm text-violet-300 hover:text-violet-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Universe Home</span>
        </button>
      </div>

      <KushAiSection
        language={language}
        force2D={force2D}
        showPageLink={false}
        onNavigate={onNavigate}
      />

      {/* Detailed breakdown of all 7 Guru Modes */}
      <section className="px-5 sm:px-8 max-w-7xl mx-auto py-16 border-t border-white/5">
        <h2 className="text-2xl sm:text-4xl font-semibold text-white">
          {language === 'hi'
            ? 'सभी सात गुरु मोड्स की विस्तृत जानकारी'
            : 'Inside All Seven Guru Modes'}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          {language === 'hi'
            ? 'Kush AI को विभिन्न प्रकार के अध्ययन प्रश्नों — त्वरित रिवीज़न, गहन पठन, कोडिंग और फोटो शंका समाधान — के लिए अलग-अलग मोड्स में तैयार किया गया है।'
            : 'Each Guru mode inside Study Zone shapes how students approach a different learning task—from fast concept recaps and document reading to coding help and image-based doubts. No fake live responses are simulated on this website.'}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {KUSH_AI_GURU_MODES.map((mode, idx) => (
            <article
              key={mode.id}
              className="rounded-xl panel-surface p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-violet-300 tabular-nums">0{idx + 1}</span>
                  <span>In-App Mode</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {language === 'hi' ? mode.nameHi : mode.name}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {language === 'hi' ? mode.summaryHi : mode.summaryEn}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-white/[0.06] text-xs text-slate-400">
                {mode.capabilities.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </section>

      <DownloadBand language={language} />
    </div>
  );
}
