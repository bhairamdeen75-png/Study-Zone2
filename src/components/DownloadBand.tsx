import { ArrowUpRight, Download, MessageCircle, Send } from 'lucide-react';
import { BRAND_ASSETS, OFFICIAL_LINKS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';

interface DownloadBandProps {
  language: Language;
}

export function DownloadBand({ language }: DownloadBandProps) {
  const t = COPY[language].download;

  return (
    <section
      id="download"
      className="relative py-24 px-5 sm:px-8 border-t border-white/10 bg-gradient-to-b from-[#040712] via-[#091532] to-[#040712]"
    >
      <div className="max-w-5xl mx-auto rounded-3xl panel-surface-strong p-8 sm:p-14 text-center">
        <img
          src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
          alt="Study Zone logo"
          className="w-16 h-16 mx-auto rounded-2xl object-contain"
          referrerPolicy="no-referrer"
        />
        <p className="mt-5 text-sm font-medium text-cyan-300">{t.kicker}</p>
        <h2 className="mt-2 text-3xl sm:text-5xl font-semibold text-white tracking-tight">
          {t.heading}
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {t.body}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={OFFICIAL_LINKS.apkRelease}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            <span>{t.primaryBtn}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={OFFICIAL_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors w-full sm:w-auto"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Community</span>
          </a>
          <a
            href={OFFICIAL_LINKS.telegramChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors w-full sm:w-auto"
          >
            <Send className="w-4 h-4" />
            <span>Telegram</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-400 font-mono break-all">
          {t.sourceNote}
        </p>
      </div>
    </section>
  );
}
