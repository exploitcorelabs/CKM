import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Clock, CalendarHeart, ChevronDown } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { TopBar } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

const primaryLinks = [
  { path: '/', key: 'nav.home' },
  { path: '/about', key: 'nav.about' },
  { path: '/services', key: 'nav.services' },
  { path: '/clinic', key: 'nav.clinic' },
  { path: '/news', key: 'nav.news' },
  { path: '/contact', key: 'nav.contact' },
];

const moreLinks = [
  { path: '/departments', key: 'nav.departments' },
  { path: '/gallery', key: 'nav.gallery' },
  { path: '/faq', key: 'nav.faq' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [siteName, setSiteName] = useState('Charles Kulwa Memorial Hospital');
  const [siteLogo, setSiteLogo] = useState<string | null>(null);
  const [topBar, setTopBar] = useState<TopBar | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();
  const navLinks = primaryLinks.map(link => ({ path: link.path, label: t(link.key) }));
  const secondaryLinks = moreLinks.map(link => ({ path: link.path, label: t(link.key) }));

  useEffect(() => {
    Promise.all([
      supabase.from('homepage_content').select('site_name, site_logo_url').maybeSingle(),
      supabase.from('top_bar').select('*').maybeSingle(),
    ]).then(([homeRes, topBarRes]) => {
      if (homeRes.data?.site_name) setSiteName(homeRes.data.site_name);
      if (homeRes.data?.site_logo_url) setSiteLogo(homeRes.data.site_logo_url);
      if (topBarRes.data) setTopBar(topBarRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  const announcements = topBar?.announcements?.filter(Boolean) || [];
  const hasAnnouncements = announcements.length > 0 && topBar?.is_active;
  const emergencyPhone = topBar?.emergency_phone || '+255 786 013 232';

  if (loading) {
    return (
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="container-width flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 animate-pulse" />
            <div className="space-y-2"><div className="w-40 h-3 bg-gray-100 rounded" /><div className="w-24 h-2 bg-gray-100 rounded" /></div>
          </div>
        </div>
      </header>
    );
  }

  const linkClass = (path: string) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${location.pathname === path ? 'text-green-800 bg-green-50' : 'text-gray-600 hover:text-green-800 hover:bg-gray-50'}`;

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 transition-shadow ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="bg-green-900 text-white">
        <div className="container-width flex flex-col items-stretch justify-center gap-2 py-2 text-xs sm:min-h-9 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-0 sm:text-sm">
          <a href={`tel:${emergencyPhone.replace(/[^0-9+]/g, '')}`} className="inline-flex shrink-0 items-center gap-2 font-medium hover:text-green-100">
            <Phone className="w-3.5 h-3.5" />
            <span>{t('topbar.emergency')}: {emergencyPhone}</span>
          </a>
          <div className="min-w-0 flex-1 sm:max-w-[58%] text-white/90">
            {hasAnnouncements ? (
              <div
                className="group overflow-hidden"
                aria-label="Hospital announcements"
                role="region"
              >
                <div
                  className="announcement-marquee flex w-max items-center hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
                  style={{ animationDuration: `${Math.max(12, Number(topBar?.marquee_speed) || 30)}s` }}
                >
                  <div className="announcement-copy flex shrink-0 items-center" >
                    {announcements.map((announcement, index) => (
                      <span key={`primary-${index}`} className="inline-flex items-center whitespace-nowrap px-6 text-xs sm:text-sm">
                        {announcement}
                        {index < announcements.length - 1 && <span className="ml-6 text-white/50" aria-hidden="true">•</span>}
                      </span>
                    ))}
                  </div>
                  <div className="announcement-copy flex shrink-0 items-center" aria-hidden="true">
                    {announcements.map((announcement, index) => (
                      <span key={`duplicate-${index}`} className="inline-flex items-center whitespace-nowrap px-6 text-xs sm:text-sm">
                        {announcement}
                        {index < announcements.length - 1 && <span className="ml-6 text-white/50" aria-hidden="true">•</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center justify-end gap-2 text-white/80">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{topBar?.working_hours || t('topbar.workingHours')}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container-width">
        <div className="flex items-center justify-between min-h-[72px] gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <LanguageToggle variant="nav" iconOnly />
            <Link to="/" className="flex items-center gap-2.5 min-w-0" aria-label={siteName}>
              {siteLogo ? (
                <img src={siteLogo} alt="" className="h-10 w-auto max-w-[52px] object-contain" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-sm">CKM</div>
              )}
              <span className="min-w-0">
                <span className="block text-green-900 font-bold text-sm sm:text-base leading-tight truncate">{siteName}</span>
                <span className="block text-gray-500 text-[10px] sm:text-[11px] leading-tight">Patient needs come first</span>
              </span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map(link => <Link key={link.path} to={link.path} aria-current={location.pathname === link.path ? 'page' : undefined} className={linkClass(link.path)}>{link.label}</Link>)}
            <div className="relative">
              <button type="button" onClick={() => setMoreOpen(value => !value)} aria-expanded={moreOpen} className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-green-800 hover:bg-gray-50">
                More <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreOpen && <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-lg">
                {secondaryLinks.map(link => <Link key={link.path} to={link.path} className={`block px-3 py-2 rounded-lg text-sm hover:bg-green-50 hover:text-green-800 ${location.pathname === link.path ? 'bg-green-50 text-green-800' : 'text-gray-700'}`}>{link.label}</Link>)}
              </div>}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden md:inline-flex btn-primary !min-h-[40px] !px-4 !py-2 !text-sm">
              <CalendarHeart className="w-4 h-4" /> {t('home.hero.cta') || 'Book Appointment'}
            </Link>
            <button className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
        <nav className="container-width py-3" aria-label="Mobile navigation">
          {[...navLinks, ...secondaryLinks].map(link => <Link key={link.path} to={link.path} onClick={() => setOpen(false)} aria-current={location.pathname === link.path ? 'page' : undefined} className={`block px-4 py-3 rounded-lg text-sm font-medium ${location.pathname === link.path ? 'bg-green-50 text-green-800' : 'text-gray-700 hover:bg-gray-50'}`}>{link.label}</Link>)}
          <div className="px-4 pt-3 pb-1"><Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full !text-sm"><CalendarHeart className="w-4 h-4" /> {t('home.hero.cta') || 'Book Appointment'}</Link></div>
        </nav>
      </div>}
    </header>
  );
}
