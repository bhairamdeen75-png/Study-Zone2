import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react';
import { APK_INSTALL_STEPS, BRAND_ASSETS, OFFICIAL_LINKS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { MagneticButton } from './InteractiveUI';
import { TelegramIcon, WhatsAppIcon } from './SocialIcons';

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
      <div className="max-w-5xl mx-auto rounded-3xl panel-surface-strong p-7 sm:p-14 text-center">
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
          <MagneticButton
            href={OFFICIAL_LINKS.apkRelease}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            <span>{t.primaryBtn}</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href={OFFICIAL_LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl w-full sm:w-auto"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Community</span>
          </MagneticButton>
          <MagneticButton
            href={OFFICIAL_LINKS.telegramChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl w-full sm:w-auto"
          >
            <TelegramIcon className="w-4 h-4 text-[#26A5E4]" />
            <span>Telegram</span>
          </MagneticButton>
        </div>

        {/* Honest 3-step APK Install Guide */}
        <div className="mt-10 pt-8 border-t border-white/10 text-left">
          <div className="flex items-center gap-2 text-xs font-medium text-cyan-300 mb-4 justify-center sm:justify-start">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'आधिकारिक APK कैसे इंस्टॉल करें' : 'How to Install the Official APK'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {APK_INSTALL_STEPS.map((step) => (
              <div
                key={step.index}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
              >
                <span className="text-xs font-mono text-cyan-300 tabular-nums">{step.index}</span>
                <h3 className="mt-1.5 text-sm font-semibold text-white">
                  {language === 'hi' ? step.titleHi : step.titleEn}
                </h3>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? step.bodyHi : step.bodyEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400 font-mono break-all">
          {t.sourceNote}
        </p>
      </div>
    </section>
  );
}
