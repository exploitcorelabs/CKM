import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Clock, CalendarHeart, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { TopBar } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

const navLinkKeys = [
  { path: '/', key: 'nav.home' },
  { path: '/about', key: 'nav.about' },
  { path: '/services', key: 'nav.services' },
  { path: '/clinic', key: 'nav.clinic' },
  { path: '/departments', key: 'nav.departments' },
  { path: '/gallery', key: 'nav.gallery' },
  { path: '/news', key: 'nav.news' },
  { path: '/faq', key: 'nav.faq' },
  { path: '/contact', key: 'nav.contact' },
];

// New Year 2027 ribbon: shown from Dec 20 through Jan 7, hidden automatically afterwards
function isNewYearSeason(now: Date = new Date()): boolean {
  const month = now.getMonth();
  const day = now.getDate();
  return (month === 11 && day >= 20) || (month === 0 && day <= 7);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [siteName, setSiteName] = useState('');
  const [siteLogo, setSiteLogo] = useState<string | null>(null);
  const [topBar, setTopBar] = useState<TopBar | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navLinks = navLinkKeys.map(l => ({ path: l.path, label: t(l.key) }));

  useEffect(() => {
    Promise.all([
      supabase.from('homepage_content').select('site_name, site_logo_url').maybeSingle(),
      supabase.from('top_bar').select('*').maybeSingle(),
    ]).then(([homeRes, topBarRes]) => {
      if (homeRes.data?.site_name) setSiteName(homeRes.data.site_name);
      if (homeRes.data?.site_logo_url) setSiteLogo(homeRes.data.site_logo_url);
      if (topBarRes.data) setTopBar(topBarRes.data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const announcements = topBar?.announcements?.filter(Boolean) || [];
  const hasAnnouncements = announcements.length > 0 && topBar?.is_active;
  const marqueeSpeed = topBar?.marquee_speed || 30;

  // Show skeleton while loading to prevent flash of default values
  if (loading) {
    return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="bg-red-700 text-white py-2 h-9" />
        <div className="container-width">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
              <div className="space-y-1">
                <div className="w-32 h-4 bg-gray-200 rounded animate-pulse" />
                <div className="w-20 h-2 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-lg shadow-gray-900/10' : 'shadow-sm'}`}>
      {/* New Year 2027 ribbon — appears only during the holiday window */}
      {isNewYearSeason() && (
        <div className="bg-gradient-to-r from-emerald-900 via-green-800 to-emerald-900 text-white text-center py-1.5 px-4">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span className="animate-shimmer bg-gradient-to-r from-yellow-200 via-white to-yellow-200 bg-clip-text text-transparent">
              Karibu 2027 — Welcome 2027
            </span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
          </span>
        </div>
      )}

      {/* Top Bar */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white py-2 overflow-hidden">
        <div className="container-width">
          {/* Desktop Layout */}
          <div className="hidden md:flex items-center gap-4 text-sm">
            {/* Left: Emergency */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="font-medium">{t('topbar.emergency')}: {topBar?.emergency_phone || '+1 (555) 911-0000'}</span>
              </div>
            </div>

            {/* Center: Marquee */}
            <div className="flex-1 overflow-hidden">
              {hasAnnouncements ? (
                <div className="relative overflow-hidden">
                  <div
                    className="whitespace-nowrap animate-marquee inline-block"
                    style={{ animationDuration: `${marqueeSpeed}s` }}
                  >
                    {announcements.map((text, i) => (
                      <span key={i} className="inline-flex items-center gap-2 mx-8">
                        <span className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse" />
                        <span className="font-medium">{text}</span>
                      </span>
                    ))}
                    {/* Duplicate for seamless loop */}
                    {announcements.map((text, i) => (
                      <span key={`dup-${i}`} className="inline-flex items-center gap-2 mx-8">
                        <span className="w-2 h-2 rounded-full bg-yellow-300 animate-pulse" />
                        <span className="font-medium">{text}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center text-white/80">
                  <span>Mon-Sun: 24/7</span>
                </div>
              )}
            </div>

            {/* Right: Working Hours */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <Clock className="w-4 h-4" />
              <span>{topBar?.working_hours || t('topbar.workingHours')}</span>
            </div>
          </div>

          {/* Mobile Layout - scrolling marquee */}
          <div className="md:hidden overflow-hidden text-xs">
            {hasAnnouncements ? (
              <div className="relative overflow-hidden">
                <div
                  className="whitespace-nowrap animate-marquee inline-block"
                  style={{ animationDuration: `${marqueeSpeed}s` }}
                >
                  {announcements.map((text, i) => (
                    <span key={i} className="inline-flex items-center gap-2 mx-4">
                      <Phone className="w-3 h-3 flex-shrink-0" />
                      <span className="font-medium">{text}</span>
                    </span>
                  ))}
                  {announcements.map((text, i) => (
                    <span key={`dup-${i}`} className="inline-flex items-center gap-2 mx-4">
                      <Phone className="w-3 h-3 flex-shrink-0" />
                      <span className="font-medium">{text}</span>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3" />
                  {t('topbar.emergency')}: {topBar?.emergency_phone || '+1 (555) 911-0000'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={`container-width transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md' : 'bg-white'}`}>
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2">
            <LanguageToggle variant="nav" iconOnly />
            <Link to="/" className="flex items-center gap-2.5">
              {siteLogo ? (
                <img src={siteLogo} alt={siteName} className="h-9 w-auto" loading="lazy" />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-green-700/20">
                  {siteName.charAt(0)}
                </div>
              )}
              <div className="flex flex-col">
                <span className="text-green-700 font-bold text-lg leading-tight">{siteName}</span>
                <span className="text-gray-500 text-[11px] font-medium leading-tight">Patient Needs Come First</span>
              </div>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors group ${
                    active ? 'text-red-700' : 'text-gray-700 hover:text-red-700'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-red-700 transition-all duration-300 ${
                      active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/contact" className="hidden lg:inline-flex btn-primary !min-h-[40px] !px-5 !py-2 !text-sm">
              <CalendarHeart className="w-4 h-4" /> {t('home.hero.cta') || 'Book Appointment'}
            </Link>
            <button
              className="md:hidden relative p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className={`block transition-all duration-300 ${open ? 'opacity-0 rotate-45 scale-0 absolute' : 'opacity-100'}`}>
                <Menu className="w-6 h-6" />
              </span>
              <span className={`block transition-all duration-300 ${open ? 'opacity-100' : 'opacity-0 -rotate-45 scale-0 absolute'}`}>
                <X className="w-6 h-6" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white shadow-lg" role="menu">
          <nav className="container-width py-3 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link, index) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active ? 'text-red-700 bg-red-50' : 'text-gray-700 hover:text-red-700 hover:bg-red-50'
                  }`}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <span className="animate-menu-item block">{link.label}</span>
                </Link>
              );
            })}
            <div className="pt-2 px-4 pb-3">
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full !text-sm">
                <CalendarHeart className="w-4 h-4" /> {t('home.hero.cta') || 'Book Appointment'}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
