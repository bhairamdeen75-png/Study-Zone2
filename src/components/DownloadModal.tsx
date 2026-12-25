import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { BRAND_ASSETS, OFFICIAL_LINKS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';

interface DownloadModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onExploreFeatures: () => void;
}

export function DownloadModal({
  open,
  language,
  onClose,
  onExploreFeatures,
}: DownloadModalProps) {
  const t = COPY[language].download;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <button
        type="button"
        aria-label="Close download popup"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 cursor-pointer"
      />
      <div className="relative w-full max-w-md rounded-2xl bg-[#091026] border border-white/15 p-7 shadow-2xl">
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          <img
            src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
            alt="Study Zone logo"
            className="w-14 h-14 rounded-2xl object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="text-xs text-cyan-300 font-medium">{t.kicker}</p>
            <h2 id="download-modal-title" className="text-xl font-semibold text-white mt-0.5">
              {t.popupHeading}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-300 leading-relaxed">{t.popupBody}</p>
        <p className="mt-3 text-xs text-slate-400 font-mono break-all">
          {t.sourceNote}
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={OFFICIAL_LINKS.apkRelease}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{t.primaryBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" />
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreFeatures();
              }}
              className="px-4 py-2.5 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
            >
              {t.exploreFeatures}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-colors cursor-pointer"
            >
              {t.maybeLater}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
