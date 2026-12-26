import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import { COPY, Language } from '../data/translations';
import { AppRoute } from '../utils/universeLogic';

interface NavbarProps {
  currentRoute: AppRoute;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onOpenDownload: () => void;
}

export function Navbar({
  currentRoute,
  language,
  onLanguageChange,
  onNavigate,
  onOpenDownload,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[language].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleLink = (route: AppRoute, sectionId?: string) => {
    setDrawerOpen(false);
    onNavigate(route, sectionId);
  };

  const navItems: Array<{ label: string; route: AppRoute; active: boolean }> = [
    { label: t.studyZone, route: '/study-zone', active: currentRoute === '/study-zone' },
    { label: t.kushAi, route: '/kush-ai', active: currentRoute === '/kush-ai' },
    { label: t.studio, route: '/kush-ai-studio', active: currentRoute === '/kush-ai-studio' },
    { label: t.teamvb, route: '/teamvb', active: currentRoute === '/teamvb' },
    { label: t.founders, route: '/founders', active: currentRoute === '/founders' },
  ];

  const mobileItems: Array<{ label: string; route: AppRoute; active: boolean }> = [
    ...navItems,
    { label: t.support, route: '/support', active: currentRoute === '/support' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-16 safe-top transition-colors duration-200 ${
          scrolled
            ? 'bg-[#040712]/95 border-b border-white/10'
            : 'bg-[#040712]/80 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single brand element */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
            className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <img
              src={assetUrl(BRAND_ASSETS.teamvbLogo)}
              alt=""
              className="w-7 h-7 rounded-lg object-cover"
              referrerPolicy="no-referrer"
            />
            <span>TEAMVB</span>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            {navItems.map((item) => (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.route);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-white ${
                  item.active ? 'text-cyan-300' : 'text-slate-300'
                }`}
              >
                {item.label}
                {item.active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-px bg-cyan-400" />
                )}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDownload}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#040712] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.download}
            </button>
            <button
              type="button"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <button
            type="button"
            aria-label="Close navigation backdrop"
            className="absolute inset-0 bg-black/70"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-72 max-w-[82vw] bg-[#070d20] border-l border-white/10 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <span className="text-base font-semibold text-white">TEAMVB</span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setDrawerOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-1">
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink('/');
                  }}
                  className={`px-3 py-3 rounded-lg text-sm font-medium ${
                    currentRoute === '/'
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'text-slate-200 hover:bg-white/5'
                  }`}
                >
                  {t.home}
                </a>
                {mobileItems.map((item) => (
                  <a
                    key={item.route}
                    href={`#${item.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(item.route);
                    }}
                    className={`px-3 py-3 rounded-lg text-sm font-medium ${
                      item.active
                        ? 'bg-cyan-500/15 text-cyan-300'
                        : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-xs text-slate-400 mb-3">Language / भाषा</p>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-white/5">
                  <button
                    type="button"
                    onClick={() => onLanguageChange('en')}
                    className={`py-2 text-xs font-medium rounded-md transition-colors ${
                      language === 'en'
                        ? 'bg-cyan-400 text-[#040712]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onLanguageChange('hi')}
                    className={`py-2 text-xs font-medium rounded-md transition-colors ${
                      language === 'hi'
                        ? 'bg-cyan-400 text-[#040712]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenDownload();
              }}
              className="w-full py-3 text-sm font-semibold text-[#040712] bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors"
            >
              {t.download}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
