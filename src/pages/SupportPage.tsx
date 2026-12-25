import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Mail, Send } from 'lucide-react';
import { OFFICIAL_LINKS, SUPPORT_FAQS } from '../data/brand';
import { COPY, Language } from '../data/translations';
import {
  SupportFormErrors,
  buildSupportMailtoHref,
  validateSupportForm,
} from '../utils/universeLogic';

interface SupportPageProps {
  language: Language;
}

export function SupportPage({ language }: SupportPageProps) {
  const t = COPY[language].support;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<SupportFormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(SUPPORT_FAQS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSupportForm({ name, email, subject, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPreparedMailto(null);
      return;
    }
    const href = buildSupportMailtoHref(
      { name, email, subject, message },
      OFFICIAL_LINKS.supportEmail
    );
    setPreparedMailto(href);
  };

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-cyan-300">{t.kicker}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-semibold text-white tracking-tight">
          {t.heading}
        </h1>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">{t.subheading}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Email Support Form (Honest mailto fallback) */}
        <section className="lg:col-span-7 rounded-2xl panel-surface p-7 sm:p-8">
          <h2 className="text-xl font-semibold text-white">{t.formTitle}</h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
            {t.formNote}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="support-name" className="block text-xs font-medium text-slate-200 mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  id="support-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Aarav Singh"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#050a18] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="support-email" className="block text-xs font-medium text-slate-200 mb-1.5">
                  {t.emailLabel}
                </label>
                <input
                  id="support-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#050a18] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="support-subject" className="block text-xs font-medium text-slate-200 mb-1.5">
                {t.subjectLabel}
              </label>
              <input
                id="support-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="e.g. Study Zone APK install help"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#050a18] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-300" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="support-message" className="block text-xs font-medium text-slate-200 mb-1.5">
                {t.messageLabel}
              </label>
              <textarea
                id="support-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Describe your question, Android device model, or issue..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#050a18] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-300" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{t.submitBtn}</span>
            </button>

            {preparedMailto && (
              <div
                className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-400/35 text-sm text-cyan-100"
                role="status"
              >
                <p className="font-medium">Draft ready — no email has been sent automatically.</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  Click the link below to open this pre-filled message inside your email app and send it directly to {OFFICIAL_LINKS.supportEmail}.
                </p>
                <a
                  href={preparedMailto}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                >
                  <span>Launch email draft to {OFFICIAL_LINKS.supportEmail}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </form>
        </section>

        {/* Direct Channels */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl panel-surface p-7">
            <h2 className="text-lg font-semibold text-white">{t.directHeading}</h2>
            <div className="mt-5 space-y-4">
              <a
                href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-white">Support Email</p>
                  <p className="text-xs text-cyan-300 mt-1">{OFFICIAL_LINKS.supportEmail}</p>
                </div>
                <Mail className="w-5 h-5 text-cyan-300 shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.telegramSupport}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-white">Telegram Support</p>
                  <p className="text-xs text-cyan-300 mt-1">t.me/bkstudyzone</p>
                </div>
                <Send className="w-5 h-5 text-cyan-300 shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-white">WhatsApp Community</p>
                  <p className="text-xs text-slate-300 mt-1">Updates & student discussions</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-cyan-300 shrink-0" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl panel-surface p-7">
            <h3 className="text-base font-semibold text-white">Quick Troubleshooting</h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <li>01. Verify APK downloads come only from official TEAMVB GitHub Releases.</li>
              <li>02. Ensure sufficient storage space before downloading books or PDFs.</li>
              <li>03. Check internet stability for Live Chat, Kush AI, and updates.</li>
              <li>04. Re-open Study Zone after updating Android WebView on older phones.</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* FAQs */}
      <section className="mt-20 max-w-4xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-white">{t.faqHeading}</h2>
        <div className="mt-6 divide-y divide-white/10 border-t border-b border-white/10">
          {SUPPORT_FAQS.map((faq) => {
            const expanded = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaqId(expanded ? '' : faq.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-white hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  <span>{language === 'hi' ? faq.questionHi : faq.questionEn}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-400 transition-transform ${
                      expanded ? 'rotate-180 text-cyan-300' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="pb-5 text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {language === 'hi' ? faq.answerHi : faq.answerEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
