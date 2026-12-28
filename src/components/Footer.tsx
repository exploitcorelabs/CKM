import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUpRight, ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { ContactInfo } from '../types';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_ADDRESS = 'Uyovu Ward, Bukombe District, Geita Region';
const DEFAULT_PHONE = '+255 756 339 619';
const DEFAULT_EMERGENCY = '+255 786 013 232';
const DEFAULT_EMAIL = 'barakarays@gmail.com';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Charles+Kulwa+Memorial+Hospital+Uyovu+Bukombe+Tanzania';

export default function Footer() {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [siteName, setSiteName] = useState('Charles Kulwa Memorial Hospital');
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    Promise.all([
      supabase.from('contact_info').select('*').maybeSingle(),
      supabase.from('homepage_content').select('site_name, site_logo_url').maybeSingle(),
    ]).then(([contactRes, homeRes]) => {
      if (contactRes.data) setContact(contactRes.data);
      if (homeRes.data?.site_name) setSiteName(homeRes.data.site_name);
      if (homeRes.data?.site_logo_url) setLogoUrl(homeRes.data.site_logo_url);
    }).catch(() => undefined);
  }, []);

  const phone = contact?.phone || DEFAULT_PHONE;
  const emergencyPhone = contact?.emergency_phone || DEFAULT_EMERGENCY;
  const email = contact?.email || DEFAULT_EMAIL;
  const address = contact?.address || DEFAULT_ADDRESS;
  const quickLinks = [
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/departments', label: t('nav.departments') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/news', label: t('nav.news') },
    { path: '/faq', label: t('nav.faq') },
    { path: '/contact', label: t('nav.contact') },
  ];
  const socials = [
    { url: contact?.social_facebook, Icon: Facebook, label: 'Facebook' },
    { url: contact?.social_twitter, Icon: Twitter, label: 'X / Twitter' },
    { url: contact?.social_instagram, Icon: Instagram, label: 'Instagram' },
    { url: contact?.social_linkedin, Icon: Linkedin, label: 'LinkedIn' },
  ].filter((item): item is typeof item & { url: string } => Boolean(item.url));

  return (
    <footer className="bg-gray-950 text-white">
      <div className="container-width py-12 md:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_0.9fr] lg:gap-12">
          <div>
            <Link to="/" className="inline-flex items-center gap-3" aria-label={siteName}>
              {logoUrl ? <img src={logoUrl} alt="" className="h-12 w-12 rounded-xl bg-white object-contain p-1" /> : <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-700 text-sm font-bold">CKM</span>}
              <span className="max-w-[220px] text-lg font-bold leading-tight">{siteName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-300">{language === 'sw' ? 'Mahitaji ya mgonjwa kwanza.' : 'Patient needs come first.'}</p>
            {socials.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{socials.map(({ url, Icon, label }) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-green-500 hover:bg-green-800 hover:text-white"><Icon className="h-4 w-4" /></a>)}</div>}
          </div>

          <nav aria-label={language === 'sw' ? 'Viungo vya tovuti' : 'Footer navigation'}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t('footer.quickLinks')}</h2>
            <ul className="mt-4 space-y-3">{quickLinks.map(link => <li key={link.path}><Link to={link.path} className="text-sm text-gray-300 transition-colors hover:text-green-300">{link.label}</Link></li>)}</ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{t('footer.contactInfo')}</h2>
            <ul className="mt-4 space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-400" /><a href={MAPS_URL} target="_blank" rel="noreferrer" className="leading-6 hover:text-white">{address}<span className="mt-1 inline-flex items-center gap-1 text-xs text-green-300">{language === 'sw' ? 'Maelekezo' : 'Get directions'} <ArrowUpRight className="h-3 w-3" /></span></a></li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-green-400" /><a href={'tel:' + phone.replace(/[^0-9+]/g, '')} className="hover:text-white">{phone}</a></li>
              <li className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0 text-green-400" /><a href={'mailto:' + email} className="break-all hover:text-white">{email}</a></li>
              <li className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-red-400" /><a href={'tel:' + emergencyPhone.replace(/[^0-9+]/g, '')} className="font-semibold text-red-300 hover:text-red-200">{t('topbar.emergency')}: {emergencyPhone}</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{language === 'sw' ? 'Huduma za dharura' : 'Emergency care'}</h2>
            <p className="mt-4 text-sm leading-6 text-gray-300">{language === 'sw' ? 'Kwa msaada wa dharura, piga simu kwa hospitali wakati wowote.' : 'For emergency assistance, call the hospital at any time.'}</p>
            <a href={'tel:' + emergencyPhone.replace(/[^0-9+]/g, '')} className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"><Phone className="h-4 w-4" />{t('common.callEmergency')}</a>
            <Link to="/contact" className="mt-3 block text-sm font-medium text-green-300 hover:text-white">{t('common.bookAppointment')} <span aria-hidden="true">→</span></Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteName}. {t('footer.rights')}</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-3 py-2 text-gray-300 transition-colors hover:border-green-500 hover:text-white sm:self-auto"><ArrowUp className="h-3.5 w-3.5" />{language === 'sw' ? 'Rudi juu' : 'Back to top'}</button>
        </div>
      </div>
    </footer>
  );
}
