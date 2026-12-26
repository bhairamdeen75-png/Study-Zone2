import { useState } from 'react';
import {
  ArrowRight,
  Download,
  FileText,
  Image as ImageIcon,
  Languages,
  Mic,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  KUSH_AI_GURU_MODES,
  OFFICIAL_LINKS,
  assetUrl,
} from '../data/brand';
import { COPY, Language } from '../data/translations';
import { KushAiOrbCanvas } from '../scenes/KushAiOrbCanvas';
import { AppRoute } from '../utils/universeLogic';
import { SceneViewport3D } from './SceneViewport3D';

interface KushAiSectionProps {
  language: Language;
  force2D: boolean;
  showPageLink?: boolean;
  onNavigate: (route: AppRoute) => void;
}

const INPUT_CAPABILITIES = [
  { icon: Languages, labelEn: 'Hindi & Hinglish', labelHi: 'हिंदी और हिंग्लिश' },
  { icon: MessageCircle, labelEn: 'Text Questions', labelHi: 'टेक्स्ट प्रश्न' },
  { icon: ImageIcon, labelEn: 'Image Attachments', labelHi: 'इमेज संलग्न करें' },
  { icon: FileText, labelEn: 'Document Support', labelHi: 'दस्तावेज़ सहायता' },
  { icon: Mic, labelEn: 'Voice Input', labelHi: 'वॉइस इनपुट' },
];

export function KushAiSection({
  language,
  force2D,
  showPageLink = true,
  onNavigate,
}: KushAiSectionProps) {
  const [selectedModeId, setSelectedModeId] = useState<string>(KUSH_AI_GURU_MODES[0].id);
  const t = COPY[language].kushAi;
  const activeMode =
    KUSH_AI_GURU_MODES.find((m) => m.id === selectedModeId) ?? KUSH_AI_GURU_MODES[0];

  return (
    <section
      id="kush-ai"
      className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/5 bg-gradient-to-b from-[#040712] via-[#0b0820]/70 to-[#040712]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={assetUrl(BRAND_ASSETS.kushAiLogo)}
                alt="Kush AI logo"
                className="w-10 h-10 rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="text-sm font-medium text-violet-300">{t.kicker}</span>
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
              onClick={() => onNavigate('/kush-ai')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.explorePageBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* 3D AI Sphere */}
          <div className="lg:col-span-5">
            <SceneViewport3D
              title="Kush AI"
              className="h-[360px] sm:h-[420px] bg-[#060516]/80"
              force2D={force2D}
            >
              {(controlsState) => (
                <KushAiOrbCanvas
                  accentHex={activeMode.accentHex}
                  shapeVariant={activeMode.shapeVariant}
                  force2D={force2D}
                  controlsState={controlsState}
                />
              )}
            </SceneViewport3D>
          </div>

          {/* Interactive Product Preview Panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-xl p-4 bg-violet-950/35 border border-violet-400/25 text-xs sm:text-sm text-violet-100 leading-relaxed">
              {t.previewNotice}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">{t.modesHeading}</h3>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kush AI Guru Modes">
                {KUSH_AI_GURU_MODES.map((mode) => {
                  const selected = mode.id === activeMode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedModeId(mode.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-violet-500/25 border-violet-400 text-white'
                          : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {language === 'hi' ? mode.nameHi : mode.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl panel-surface p-6">
              <div className="flex items-center justify-between gap-4">
                <h4 className="text-xl font-semibold text-white">
                  {language === 'hi' ? activeMode.nameHi : activeMode.name}
                </h4>
                <span className="text-xs text-slate-400">Guru Mode Preview</span>
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                {language === 'hi' ? activeMode.summaryHi : activeMode.summaryEn}
              </p>

              <p className="mt-4 text-xs text-slate-400">
                {activeMode.capabilities.join(' · ')}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-xs font-medium text-slate-400 mb-3">
                  {t.capabilitiesHeading}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {INPUT_CAPABILITIES.map((cap) => {
                    const CapIcon = cap.icon;
                    return (
                      <div
                        key={cap.labelEn}
                        className="flex flex-col items-start gap-1.5 text-xs text-slate-300"
                      >
                        <CapIcon className="w-4 h-4 text-violet-300" aria-hidden="true" />
                        <span>{language === 'hi' ? cap.labelHi : cap.labelEn}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <a
                href={OFFICIAL_LINKS.apkRelease}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t.openAppBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
