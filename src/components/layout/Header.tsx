import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { getRouteKeyFromPathname } from '../../i18n/routes';
import { trackAnalyticsEvent } from '../../lib/analytics';
import { SITE_CONFIG } from '../../data/siteData';
import { LanguageSelector } from '../common/LanguageSelector';
import { UsFlagIcon } from '../usa/UsFlagIcon';
import { Menu, X, ArrowUpRight, Calendar } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { lang, navLinks, t, getWhatsAppUrl, currentRoutes } = useLanguage();

  const isUsaAgency = getRouteKeyFromPathname(location.pathname) === 'usaAgency';
  const hasCalendly = Boolean(SITE_CONFIG.calendlyUsaUrl);
  const usaCtaLabel =
    lang === 'es'
      ? 'Agendar Consultoría'
      : lang === 'pt'
      ? 'Agendar Consultoria'
      : 'Free Consultation';
  const usaHtmlLang = lang === 'es' ? 'es-419' : lang === 'pt' ? 'pt-BR' : 'en-US';
  const navAriaLabel =
    lang === 'pt'
      ? 'Navegação principal'
      : lang === 'es'
      ? 'Navegación principal'
      : 'Main navigation';

  const normalizedPathname =
    location.pathname.length > 1 && location.pathname.endsWith('/')
      ? location.pathname.slice(0, -1)
      : location.pathname;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUsaHeaderCta = (e: React.MouseEvent<HTMLAnchorElement>, ctaLocation: string) => {
    setMobileMenuOpen(false);
    trackAnalyticsEvent('schedule_consultation_click', {
      page_language: usaHtmlLang,
      cta_location: ctaLocation,
      page_path: location.pathname,
    });
    if (hasCalendly) {
      trackAnalyticsEvent('calendly_click', {
        page_language: usaHtmlLang,
        cta_location: ctaLocation,
        page_path: location.pathname,
      });
      return;
    }
    if (typeof document !== 'undefined') {
      const target = document.getElementById('consultation');
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <Link
          to={currentRoutes.home}
          onClick={handleLinkClick}
          className="flex items-center gap-2 group whitespace-nowrap shrink-0 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-md py-1"
          aria-label={`${t.meta.siteName} - ${t.nav.home}`}
        >
          <div className="w-8 h-8 rounded-lg bg-[#1A73E8] flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-[#174EA6] transition-colors">
            A
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Auditoria<span className="text-[#1A73E8]">SEO</span>
          </span>
        </Link>

        {/* Zone 2: Desktop Horizontal Navigation Links (Single row at 1140px+ / 1366px+) */}
        <nav
          className="hidden min-[1140px]:flex items-center gap-3 xl:gap-4 2xl:gap-5 text-[13px] xl:text-[13.5px] 2xl:text-sm font-medium text-slate-600"
          aria-label={navAriaLabel}
        >
          {navLinks.map((link) => {
            const isActive = normalizedPathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleLinkClick}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 transition-colors py-1 relative whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded ${
                  isActive
                    ? 'text-[#1A73E8] font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.isUsa && <UsFlagIcon />}
                <span>{link.name}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#1A73E8] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Mobile/Narrow-Width Hamburger Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[1140px]:hidden p-2 text-slate-700 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] rounded-lg"
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile / Narrow-Viewport Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="min-[1140px]:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200"
        >
          {/* Language Pills in Mobile Drawer */}
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 px-1">
              {t.nav.langSelectAria}
            </span>
            <LanguageSelector isMobile={true} />
          </div>

          <nav
            aria-label={navAriaLabel}
            className="flex flex-col space-y-1 pt-1 border-t border-slate-100"
          >
            {navLinks.map((link) => {
              const isActive = normalizedPathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] ${
                    isActive
                      ? 'bg-blue-50 text-[#1A73E8] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.isUsa && <UsFlagIcon />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100">
            {isUsaAgency ? (
              <a
                href={hasCalendly ? SITE_CONFIG.calendlyUsaUrl : '#consultation'}
                target={hasCalendly ? '_blank' : undefined}
                rel={hasCalendly ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleUsaHeaderCta(e, 'header_mobile')}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-center text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#174EA6] rounded-lg shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A73E8]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{usaCtaLabel}</span>
              </a>
            ) : (
              <a
                href={getWhatsAppUrl(t.whatsappMessages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 text-center text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#174EA6] rounded-lg shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A73E8]"
              >
                <span>{t.nav.whatsappCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
