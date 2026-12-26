import { ArrowLeft, ChevronDown } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/brand';
import { PRIVACY_POLICY } from '../data/privacyPolicy';
import { AppRoute } from '../utils/universeLogic';

interface LegalPageProps {
  kind: 'privacy' | 'terms' | 'advertising';
  onNavigate: (route: AppRoute) => void;
}

const INLINE_TOKEN_RE = /(https?:\/\/[^\s)]+|teamvb27@gmail\.com|\[[A-Z][^\]\n]*\])/g;

function renderRichText(text: string) {
  const parts = text.split(INLINE_TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^https?:\/\//.test(part)) {
      const cleaned = part.replace(/[.,;]+$/, '');
      const trailing = part.slice(cleaned.length);
      return (
        <span key={idx}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-300 underline underline-offset-4 break-all hover:text-cyan-200"
          >
            {cleaned}
          </a>
          {trailing}
        </span>
      );
    }
    if (part === 'teamvb27@gmail.com') {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
        >
          {part}
        </a>
      );
    }
    if (/^\[[A-Z][^\]\n]*\]$/.test(part)) {
      return (
        <span
          key={idx}
          className="rounded border border-amber-400/30 bg-amber-500/10 px-1.5 py-0.5 text-[0.9em] text-amber-200"
        >
          {part}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function LegalPage({ kind, onNavigate }: LegalPageProps) {
  const titleMap = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    advertising: 'Advertising Disclosure',
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-4xl mx-auto">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Universe Home</span>
      </button>

      <p className="text-xs font-medium text-slate-400">
        {kind === 'privacy'
          ? `TEAMVB Transparency Documentation · Effective ${PRIVACY_POLICY.effectiveDate} · Version ${PRIVACY_POLICY.version}`
          : 'TEAMVB Transparency Documentation · Last updated 2026'}
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-white tracking-tight">
        {titleMap[kind]}
      </h1>

      {kind === 'privacy' && (
        <p className="mt-2 text-sm sm:text-base text-slate-400">
          {PRIVACY_POLICY.subtitle}
        </p>
      )}

      <div className="mt-8 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
        {kind === 'privacy' && (
          <>
            <div className="rounded-xl border border-white/10 bg-[#080e24]/90 p-5 sm:p-6">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Effective Date</dt>
                  <dd className="mt-0.5 text-slate-100">{PRIVACY_POLICY.effectiveDate}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Last Updated</dt>
                  <dd className="mt-0.5 text-slate-100">{PRIVACY_POLICY.lastUpdated}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Policy Version</dt>
                  <dd className="mt-0.5 text-slate-100">{PRIVACY_POLICY.version}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Primary Brand</dt>
                  <dd className="mt-0.5 text-slate-100">{PRIVACY_POLICY.primaryBrand}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Application</dt>
                  <dd className="mt-0.5 text-slate-100">{PRIVACY_POLICY.application}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Support Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${PRIVACY_POLICY.supportEmail}`}
                      className="text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                    >
                      {PRIVACY_POLICY.supportEmail}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Official Website</dt>
                  <dd className="mt-0.5">
                    <a
                      href={PRIVACY_POLICY.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 underline underline-offset-4 break-all hover:text-cyan-200"
                    >
                      {PRIVACY_POLICY.website}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <details className="group rounded-xl border border-white/10 bg-[#080e24]/60 p-4 sm:p-5">
              <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-medium text-white select-none">
                <span>Contents ({PRIVACY_POLICY.sections.length} sections)</span>
                <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <nav aria-label="Privacy policy sections" className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {PRIVACY_POLICY.sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="text-left text-xs sm:text-sm text-slate-300 hover:text-cyan-300 py-1 cursor-pointer transition-colors"
                  >
                    <span className="font-mono text-cyan-400/90 mr-1.5">{section.number}.</span>
                    <span className="capitalize">{section.title.toLowerCase()}</span>
                  </button>
                ))}
              </nav>
            </details>

            <div className="space-y-8 pt-2">
              {PRIVACY_POLICY.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-b border-white/10 pb-8 last:border-b-0 space-y-3"
                >
                  <h2 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                    {section.number}. {section.title}
                  </h2>
                  {section.blocks.map((block, blockIdx) => {
                    if (block.type === 'subheading') {
                      return (
                        <h3 key={blockIdx} className="pt-2 text-base font-semibold text-cyan-200">
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === 'ul') {
                      return (
                        <ul key={blockIdx} className="list-disc pl-6 space-y-1.5 text-slate-300">
                          {block.items.map((item, itemIdx) => (
                            <li key={itemIdx}>{renderRichText(item)}</li>
                          ))}
                        </ul>
                      );
                    }
                    if (block.type === 'ol') {
                      return (
                        <ol key={blockIdx} className="list-decimal pl-6 space-y-1.5 text-slate-300">
                          {block.items.map((item, itemIdx) => (
                            <li key={itemIdx}>{renderRichText(item)}</li>
                          ))}
                        </ol>
                      );
                    }
                    return (
                      <p key={blockIdx} className="text-slate-300 break-words">
                        {renderRichText(block.text)}
                      </p>
                    );
                  })}
                </section>
              ))}
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-[#080e24]/80 p-5 sm:p-6 space-y-1.5 text-sm">
              {PRIVACY_POLICY.closingSignature.map((line, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'font-semibold text-white text-base' : 'text-slate-300'}
                >
                  {renderRichText(line)}
                </p>
              ))}
            </div>
          </>
        )}

        {kind === 'terms' && (
          <>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">1. Official Distribution</h2>
              <p>
                The official Study Zone Android APK is distributed through TEAMVB GitHub Releases:{' '}
                <a
                  href={OFFICIAL_LINKS.apkRelease}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 underline underline-offset-4 break-all"
                >
                  {OFFICIAL_LINKS.apkRelease}
                </a>
                . Downloading modified packages from unofficial sources is not supported.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">2. Third-Party Educational Content</h2>
              <p>
                TEAMVB does not claim ownership over third-party textbooks, state board syllabi, model papers, or external educational publications referenced inside Study Zone. All copyrights remain with their respective authors and publishers.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">3. Feature Availability</h2>
              <p>
                Features inside Study Zone, Kush AI, and Kush AI Studio evolve continuously. Any item marked as &ldquo;In Development&rdquo;, &ldquo;Planned Rollout&rdquo;, or &ldquo;Coming Soon&rdquo; is provided for transparent planning information and is not guaranteed to be active in every build.
              </p>
            </section>
          </>
        )}

        {kind === 'advertising' && (
          <>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">1. Why Advertising May Appear</h2>
              <p>
                To keep core study resources accessible without charging a mandatory upfront fee for the Android app, parts of the Study Zone ecosystem may display advertisements provided by third-party ad networks.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">2. Editorial Separation</h2>
              <p>
                Advertisements do not represent personal endorsements from TEAMVB. We strive to keep educational content, study shortcuts, and interface navigation clearly distinguishable from promotional placements.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">3. Questions or Concerns</h2>
              <p>
                If you encounter a misleading or disruptive advertisement inside the app, please report it to{' '}
                <a href={`mailto:${OFFICIAL_LINKS.supportEmail}`} className="text-cyan-300 underline underline-offset-4">
                  {OFFICIAL_LINKS.supportEmail}
                </a>{' '}
                with a brief description so it can be reviewed.
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
