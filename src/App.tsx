import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react';
import { DownloadBand } from './components/DownloadBand';
import { DownloadModal } from './components/DownloadModal';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { KushAiSection } from './components/KushAiSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PointerGlow, ScrollProgressBar, ScrollReveal } from './components/ScrollChrome';
import { StudioSection } from './components/StudioSection';
import { StudyZoneSection } from './components/StudyZoneSection';
import { TeamVbSection } from './components/TeamVbSection';
import { BRAND_ASSETS, OFFICIAL_LINKS, assetUrl } from './data/brand';
import { COPY, Language } from './data/translations';
import { KushAiPage } from './pages/KushAiPage';
import { LegalPage } from './pages/LegalPage';
import { StudioPage } from './pages/StudioPage';
import { StudyZonePage } from './pages/StudyZonePage';
import { SupportPage } from './pages/SupportPage';
import { TeamVbPage } from './pages/TeamVbPage';
import { FooterTransitionCanvas } from './scenes/FooterTransitionCanvas';
import { HeroUniverseScene } from './scenes/HeroUniverseScene';
import {
  AppRoute,
  getRouteMeta,
  normalizeRouteFromHash,
  shouldShowDownloadPopup,
} from './utils/universeLogic';

const POPUP_LAST_KEY = 'teamvb_download_popup_last';
const POPUP_SESSION_KEY = 'teamvb_download_popup_dismissed';
const LANG_KEY = 'teamvb_language';
const MODE_KEY = 'teamvb_force_2d';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRouteFromHash(window.location.hash) : '/'
  );
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  });
  const [force2D, setForce2D] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(MODE_KEY) === 'true';
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [heroStageLabel, setHeroStageLabel] = useState<
    'Study Zone' | 'Kush AI' | 'Kush AI Studio'
  >('Study Zone');
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const t = COPY[language].hero;

  // Sync hash routing
  useEffect(() => {
    const onHashChange = () => {
      setRoute(normalizeRouteFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update SEO document title & meta description per active view
  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    document.documentElement.lang = language;
  }, [route, language]);

  // Persist user preferences locally
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage quota errors in restricted WebViews
    }
  };

  const handleToggle2D = () => {
    setForce2D((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MODE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const navigate = (nextRoute: AppRoute, sectionId?: string) => {
    if (nextRoute !== route) {
      window.location.hash = `#${nextRoute}`;
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  // Track scroll progress for hero 3D choreography + back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTopBtn(y > 600);
      const maxHeroScroll = Math.max(window.innerHeight * 0.9, 500);
      setScrollProgress(Math.min(1, Math.max(0, y / maxHeroScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // First-visit Download popup — polite dwell (>=12s) + user scroll, never blocking immediate paint
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const autoStartParam = params.get('autostart') === '1';

    let dismissed = false;
    let lastShown: number | null = null;
    try {
      dismissed = window.sessionStorage.getItem(POPUP_SESSION_KEY) === 'true';
      const raw = window.localStorage.getItem(POPUP_LAST_KEY);
      if (raw) lastShown = Number(raw) || null;
    } catch {
      return;
    }

    if (
      !shouldShowDownloadPopup({
        dismissedThisSession: dismissed,
        lastShownTimestamp: lastShown,
        now: Date.now(),
        autoStartParam,
      })
    ) {
      return;
    }

    let triggered = false;
    const triggerPopup = () => {
      if (triggered) return;
      triggered = true;
      setDownloadOpen(true);
      try {
        window.localStorage.setItem(POPUP_LAST_KEY, String(Date.now()));
      } catch {
        // Ignore
      }
    };

    const timer = window.setTimeout(() => {
      if (window.scrollY > 240) triggerPopup();
    }, 12000);

    return () => window.clearTimeout(timer);
  }, []);

  const closeDownloadModal = () => {
    setDownloadOpen(false);
    try {
      window.sessionStorage.setItem(POPUP_SESSION_KEY, 'true');
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#040712] text-[#f1f5f9] cosmos-grid-bg overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-cyan-400 focus:text-[#040712] focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <PointerGlow />

      <Navbar
        currentRoute={route}
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={navigate}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <main id="main-content">
        {route === '/' && (
          <>
            {/* HERO — 3D Digital Universe */}
            <section
              aria-label="TEAMVB Digital Universe Hero"
              className="relative min-h-[100svh] pt-20 pb-12 px-5 sm:px-8 flex flex-col justify-between overflow-hidden"
            >
              <div className="max-w-7xl w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                {/* Left Editorial Column */}
                <div className="lg:col-span-6 relative z-10 py-6 lg:py-0">
                  <p className="text-sm font-medium text-cyan-300">{t.kicker}</p>
                  <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-universe-gradient">
                    {t.headline}
                  </h1>
                  <p className="mt-4 text-lg sm:text-xl text-slate-200 font-medium">
                    {t.supporting}
                  </p>
                  <p className="mt-2 text-sm text-slate-400">{t.tagline}</p>

                  {/* Primary Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/', 'study-zone')}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.ctaPrimary}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDownloadOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.ctaDownload}</span>
                    </button>
                  </div>

                  {/* Secondary Quick Jumps */}
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-300">
                    <button
                      type="button"
                      onClick={() => navigate('/', 'kush-ai')}
                      className="hover:text-violet-300 transition-colors cursor-pointer"
                    >
                      {t.ctaKushAi}
                    </button>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => navigate('/', 'kush-ai-studio')}
                      className="hover:text-fuchsia-300 transition-colors cursor-pointer"
                    >
                      {t.ctaStudio}
                    </button>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => navigate('/', 'teamvb')}
                      className="hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {t.ctaTeamvb}
                    </button>
                  </div>

                  {/* Compact Utility Row: Language Switch + 3D/2D Mode */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                    <div
                      className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10"
                      role="group"
                      aria-label="Language switcher"
                    >
                      <Globe className="w-3.5 h-3.5 text-slate-400 ml-2 mr-1" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => handleLanguageChange('en')}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          language === 'en'
                            ? 'bg-cyan-400 text-[#040712]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        onClick={() => handleLanguageChange('hi')}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          language === 'hi'
                            ? 'bg-cyan-400 text-[#040712]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        हिंदी
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleToggle2D}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-lg transition-colors cursor-pointer"
                    >
                      {force2D ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                          <span>{t.mode3d}</span>
                        </>
                      ) : (
                        <>
                          <Layers className="w-3.5 h-3.5 text-slate-300" />
                          <span>{t.mode2d}</span>
                        </>
                      )}
                    </button>

                    <span className="text-xs text-slate-400">
                      Focus: <span className="text-slate-200">{heroStageLabel}</span>
                    </span>
                  </div>
                </div>

                {/* Right 3D Interactive Universe Canvas */}
                <div
                  className="lg:col-span-6 h-[380px] sm:h-[460px] lg:h-[600px] w-full relative"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 84% 84% at 50% 50%, #000 62%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 84% 84% at 50% 50%, #000 62%, transparent 100%)',
                  }}
                >
                  <HeroUniverseScene
                    scrollProgress={scrollProgress}
                    force2D={force2D}
                    onStageChange={setHeroStageLabel}
                  />
                </div>
              </div>

              {/* Scroll Indicator */}
              <div className="max-w-7xl w-full mx-auto pt-4 flex items-center justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => navigate('/', 'study-zone')}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>{t.scrollIndicator}</span>
                </button>
              </div>
            </section>

            <ScrollReveal>
              <StudyZoneSection
                language={language}
                onNavigate={navigate}
                onOpenLightbox={() => setLightboxOpen(true)}
              />
            </ScrollReveal>
            <ScrollReveal>
              <KushAiSection
                language={language}
                force2D={force2D}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <ScrollReveal>
              <StudioSection
                language={language}
                force2D={force2D}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <ScrollReveal>
              <TeamVbSection
                language={language}
                force2D={force2D}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <ScrollReveal>
              <EcosystemSection
                language={language}
                force2D={force2D}
                onNavigate={navigate}
              />
            </ScrollReveal>
            <DownloadBand language={language} />
          </>
        )}

        {route === '/study-zone' && (
          <StudyZonePage
            language={language}
            force2D={force2D}
            onNavigate={navigate}
            onOpenLightbox={() => setLightboxOpen(true)}
          />
        )}

        {route === '/kush-ai' && (
          <KushAiPage
            language={language}
            force2D={force2D}
            onNavigate={navigate}
          />
        )}

        {route === '/kush-ai-studio' && (
          <StudioPage
            language={language}
            force2D={force2D}
            onNavigate={navigate}
          />
        )}

        {route === '/teamvb' && (
          <TeamVbPage
            language={language}
            force2D={force2D}
            onNavigate={navigate}
          />
        )}

        {route === '/support' && <SupportPage language={language} />}

        {(route === '/privacy' || route === '/terms' || route === '/advertising') && (
          <LegalPage kind={route.slice(1) as 'privacy' | 'terms' | 'advertising'} onNavigate={navigate} />
        )}
      </main>

      <div className="relative h-36 sm:h-44 border-t border-white/5 bg-[#030612] overflow-hidden">
        <FooterTransitionCanvas force2D={force2D} />
      </div>

      <Footer language={language} onNavigate={navigate} />

      {/* Mobile Sticky Download Bar (compact 52px + 64px top bar <= 14% of 844px viewport) */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-[#060b1d]/95 border-t border-white/10 px-4 py-2 safe-bottom flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
            alt=""
            className="w-8 h-8 rounded-lg object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="text-xs font-semibold text-white truncate">Study Zone APK</span>
        </div>
        <a
          href={OFFICIAL_LINKS.apkRelease}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#040712] bg-cyan-400 rounded-lg whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </a>
      </div>

      {/* Floating Back-to-Top Control */}
      {showTopBtn && (
        <button
          type="button"
          aria-label="Scroll back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 sm:bottom-6 right-5 z-30 w-10 h-10 rounded-full bg-[#0a1228]/95 border border-white/15 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <DownloadModal
        open={downloadOpen}
        language={language}
        onClose={closeDownloadModal}
        onExploreFeatures={() => navigate('/', 'study-zone')}
      />

      <LightboxModal
        open={lightboxOpen}
        imageSrc={assetUrl(BRAND_ASSETS.studyZoneScreenshot)}
        alt="Actual Study Zone Android app home dashboard screenshot"
        caption="Study Zone Home Dashboard captured directly from the Android application."
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
