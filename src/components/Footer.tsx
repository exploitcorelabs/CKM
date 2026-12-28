import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp, ArrowRight, Siren } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { ContactInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [siteName, setSiteName] = useState('');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    Promise.all([
      supabase.from('contact_info').select('*').maybeSingle(),
      supabase.from('homepage_content').select('site_name, site_logo_url').maybeSingle(),
    ]).then(([contactRes, homeRes]) => {
      if (contactRes.data) setContact(contactRes.data);
      if (homeRes.data?.site_name) setSiteName(homeRes.data.site_name);
      if (homeRes.data?.site_logo_url) setLogoUrl(homeRes.data.site_logo_url);
      setLoading(false);
    });
  }, []);

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show minimal footer while loading to prevent flash of default values
  if (loading) {
    return (
      <footer className="bg-gradient-to-br from-green-950 via-emerald-950 to-gray-950 text-white">
        <div className="container-width py-12">
          <div className="flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </footer>
    );
  }

  const quickLinks = [
    { path: '/services', label: t('nav.services') },
    { path: '/departments', label: t('nav.departments') },
    { path: '/about', label: t('nav.about') },
    { path: '/news', label: t('nav.news') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const socials = [
    { url: contact?.social_facebook, Icon: Facebook, label: 'Facebook' },
    { url: contact?.social_twitter, Icon: Twitter, label: 'Twitter' },
    { url: contact?.social_instagram, Icon: Instagram, label: 'Instagram' },
    { url: contact?.social_linkedin, Icon: Linkedin, label: 'LinkedIn' },
  ].filter((s) => s.url);

  return (
    <footer className="bg-gradient-to-br from-green-950 via-emerald-950 to-gray-950 text-white">
      <div className="container-width py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {logoUrl ? (
                <img src={logoUrl} alt={siteName} className="h-12 w-12 object-contain rounded-full bg-white p-0.5" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg shadow-green-900/40">
                  {siteName.charAt(0)}
                </div>
              )}
              <span className="text-xl font-bold leading-tight">{siteName}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
            {socials.length > 0 && (
              <div className="flex gap-3 mt-5">
                {socials.map(({ url, Icon, label }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center ring-1 ring-white/15 transition-all duration-200 hover:bg-green-600 hover:ring-green-500 hover:-translate-y-0.5"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <div className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-1.5 text-gray-400 transition-colors hover:text-white"
                >
                  <ArrowRight className="w-3.5 h-3.5 text-green-500 transition-transform duration-200 group-hover:translate-x-1" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contactInfo')}</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" />
                <span>{contact?.address || 'P.O. Box 4, Baraka Street, Uyovu Ward, Bukombe District, Geita Region'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                <a href={`tel:${contact?.phone || '+255 756 339 619'}`} className="hover:text-white transition-colors">{contact?.phone || '+255 756 339 619'}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-green-400 flex-shrink-0" />
                <a href={`mailto:${contact?.email || 'barakarays@gmail.com'}`} className="hover:text-white transition-colors break-all">{contact?.email || 'barakarays@gmail.com'}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Siren className="w-4 h-4 text-red-400 flex-shrink-0" />
                <a href={`tel:${contact?.emergency_phone || '+255 786 013 232'}`} className="font-semibold text-red-300 hover:text-red-200 transition-colors">
                  {t('topbar.emergency')}: {contact?.emergency_phone || '+255 786 013 232'}
                </a>
              </div>
            </div>
          </div>

          {/* Hours / appointment */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('topbar.workingHours')}</h4>
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
              <p className="text-sm text-gray-300 leading-relaxed">{t('topbar.workingHours')}</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-500/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-green-300 ring-1 ring-green-500/30">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" /> Open 24/7
              </span>
              <Link to="/contact" className="btn-primary w-full mt-4 !text-sm">
                {t('home.hero.cta') || 'Book Appointment'}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {siteName}. {t('footer.rights')}</p>
          <button
            type="button"
            onClick={backToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-gray-300 transition-all hover:border-green-500 hover:text-green-300 hover:-translate-y-0.5"
            aria-label="Back to top"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
