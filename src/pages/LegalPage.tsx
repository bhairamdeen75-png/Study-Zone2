import { ArrowLeft } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/brand';
import { AppRoute } from '../utils/universeLogic';

interface LegalPageProps {
  kind: 'privacy' | 'terms' | 'advertising';
  onNavigate: (route: AppRoute) => void;
}

export function LegalPage({ kind, onNavigate }: LegalPageProps) {
  const titleMap = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    advertising: 'Advertising Disclosure',
  };

  return (
    <div className="pt-28 pb-24 px-5 sm:px-8 max-w-3xl mx-auto">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200 mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Universe Home</span>
      </button>

      <p className="text-xs font-medium text-slate-400">
        TEAMVB Transparency Documentation · Last updated 2026
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-white tracking-tight">
        {titleMap[kind]}
      </h1>

      <div className="mt-8 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
        {kind === 'privacy' && (
          <>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">1. Website Data Collection</h2>
              <p>
                This static TEAMVB Digital Universe website does not create user accounts, run hidden tracking databases, or store personal support messages on a server. Your language selection (English or Hindi), view preference (3D or 2D Lite), and download popup dismissal state are saved only inside your browser&apos;s local storage or session storage.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">2. Support Emails &amp; External Links</h2>
              <p>
                When you choose to email{' '}
                <a href={`mailto:${OFFICIAL_LINKS.supportEmail}`} className="text-cyan-300 underline underline-offset-4">
                  {OFFICIAL_LINKS.supportEmail}
                </a>{' '}
                or visit external platforms such as GitHub Releases, Telegram, WhatsApp, or X, those services handle data under their own privacy policies.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">3. Public Screenshots &amp; Student Safety</h2>
              <p>
                TEAMVB avoids publishing private student names, account balances, member IDs, or personal contact details in public showcase screenshots.
              </p>
            </section>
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
