import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Calendar, ArrowUpRight } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { ContactInfo, Department } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { logSecurityEvent } from '../lib/securityLogger';

const DEFAULT_PHONE = '+255 756 339 619';
const DEFAULT_EMERGENCY = '+255 786 013 232';
const DEFAULT_EMAIL = 'barakarays@gmail.com';
const DEFAULT_ADDRESS = 'Uyovu Ward, Bukombe District, Geita Region';

export default function Contact() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [emailPrepared, setEmailPrepared] = useState(false);
  const [apt, setApt] = useState({ patient_name: '', patient_phone: '', patient_email: '', department: '', preferred_date: '', preferred_time: '', message: '' });
  const [aptSubmitted, setAptSubmitted] = useState(false);
  const [aptError, setAptError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const aptHoneypot = useRef('');
  const contactHoneypot = useRef('');

  const phone = contact?.phone || DEFAULT_PHONE;
  const emergencyPhone = contact?.emergency_phone || DEFAULT_EMERGENCY;
  const email = contact?.email || DEFAULT_EMAIL;
  const address = contact?.address || DEFAULT_ADDRESS;
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Charles+Kulwa+Memorial+Hospital+Uyovu+Bukombe+Tanzania';
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    Promise.all([
      supabase.from('contact_info').select('*').maybeSingle(),
      supabase.from('departments').select('*').order('sort_order'),
    ]).then(([contactRes, deptRes]) => {
      if (contactRes.data) setContact(contactRes.data);
      if (deptRes.data) setDepartments(deptRes.data);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!location.state) return;
    const state = location.state as { department?: string; doctorName?: string };
    if (state.department) setApt(prev => ({ ...prev, department: state.department || '' }));
    if (state.doctorName) {
      setApt(prev => ({
        ...prev,
        message: language === 'sw' ? 'Ningependa kumuona Dkt. ' + state.doctorName : 'I would like to see Dr. ' + state.doctorName,
      }));
    }
  }, [location.state, language]);

  const handleContactSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (contactHoneypot.current) {
      logSecurityEvent('SUSPICIOUS_REQUEST', { reason: 'Contact form honeypot filled', form: 'contact' }, 'high');
      setEmailPrepared(true);
      return;
    }
    const subject = encodeURIComponent('CKM website enquiry: ' + form.subject);
    const body = encodeURIComponent(
      'Name: ' + form.name + '\nEmail: ' + form.email + '\nPhone: ' + (form.phone || 'Not provided') + '\n\n' + form.message
    );
    window.location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body;
    setEmailPrepared(true);
  };

  const handleAppointmentSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (aptHoneypot.current) {
      logSecurityEvent('SUSPICIOUS_REQUEST', { reason: 'Appointment form honeypot filled', form: 'appointment' }, 'high');
      setAptSubmitted(true);
      return;
    }
    setSubmitting(true);
    setAptError(false);
    try {
      const { error } = await supabase.from('appointments').insert(apt);
      if (error) throw error;
      setAptSubmitted(true);
      setApt({ patient_name: '', patient_phone: '', patient_email: '', department: '', preferred_date: '', preferred_time: '', message: '' });
    } catch {
      setAptError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="min-h-[55vh] flex items-center justify-center" aria-label="Loading contact information"><div className="w-8 h-8 border-4 border-green-700 border-t-transparent rounded-full animate-spin" /></div>;
  }

  const inputClass = 'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-700/15';
  const labelClass = 'mb-1.5 block text-sm font-medium text-gray-700';

  return (
    <div className="bg-white">
      <section className="border-b border-gray-100 bg-green-50">
        <div className="container-width py-14 md:py-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-green-800">Charles Kulwa Memorial Hospital</p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">{t('contact.title')}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <aside>
              <div className="mb-7">
                <p className="text-sm font-semibold uppercase tracking-wider text-green-700">{language === 'sw' ? 'Mawasiliano ya hospitali' : 'Hospital contact details'}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">{t('contact.getInTouch')}</h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">{language === 'sw' ? 'Wasiliana nasi kwa maswali, maelekezo ya kufika hospitalini au msaada wa miadi.' : 'Reach our team for enquiries, directions or help arranging an appointment.'}</p>
              </div>

              <div className="space-y-3">
                <a href={mapsUrl} target="_blank" rel="noreferrer" className="group flex gap-4 rounded-2xl border border-gray-200 p-5 transition-colors hover:border-green-300 hover:bg-green-50/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><MapPin className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900">{t('footer.address')}</span>
                    <span className="mt-1 block text-sm leading-5 text-gray-600">{address}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-green-800">{language === 'sw' ? 'Pata maelekezo' : 'Get directions'} <ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </span>
                </a>
                <a href={'tel:' + phone.replace(/[^0-9+]/g, '')} className="flex gap-4 rounded-2xl border border-gray-200 p-5 transition-colors hover:border-green-300 hover:bg-green-50/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><Phone className="h-5 w-5" /></span>
                  <span><span className="block text-sm font-semibold text-gray-900">{t('footer.phone')}</span><span className="mt-1 block text-sm text-gray-600">{phone}</span></span>
                </a>
                <a href={'mailto:' + email} className="flex gap-4 rounded-2xl border border-gray-200 p-5 transition-colors hover:border-green-300 hover:bg-green-50/40">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><Mail className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-sm font-semibold text-gray-900">{t('footer.email')}</span><span className="mt-1 block break-all text-sm text-gray-600">{email}</span></span>
                </a>
                <a href={'tel:' + emergencyPhone.replace(/[^0-9+]/g, '')} className="flex gap-4 rounded-2xl border border-red-200 bg-red-50/60 p-5 transition-colors hover:bg-red-50">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700"><Phone className="h-5 w-5" /></span>
                  <span><span className="block text-sm font-semibold text-red-900">{t('topbar.emergency')}</span><span className="mt-1 block text-sm font-semibold text-red-800">{emergencyPhone}</span><span className="mt-1 block text-xs text-red-700">{language === 'sw' ? 'Huduma za dharura saa 24' : 'Emergency assistance available 24/7'}</span></span>
                </a>
              </div>

              <div className="mt-6 rounded-2xl bg-gray-50 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900"><Clock className="h-4 w-4 text-green-700" />{t('contact.workingHours')}</div>
                <p className="mt-2 text-sm leading-6 text-gray-600">{language === 'sw' ? 'Huduma za dharura zinapatikana saa 24. Tafadhali wasiliana nasi kuthibitisha muda wa kliniki.' : 'Emergency services are available 24/7. Please contact the hospital to confirm outpatient clinic hours.'}</p>
              </div>
              {contact?.map_embed_url && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200">
                  <iframe src={contact.map_embed_url} title="Charles Kulwa Memorial Hospital location" className="h-64 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                </div>
              )}
            </aside>

            <div className="space-y-8">
              <section className="rounded-3xl border border-gray-200 p-6 shadow-sm md:p-8">
                <div className="mb-6 flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-800"><Calendar className="h-5 w-5" /></span>
                  <div><h2 className="text-xl font-bold text-gray-900">{t('contact.bookAppointment')}</h2><p className="mt-1 text-sm text-gray-600">{t('contact.bookDesc')}</p></div>
                </div>
                {aptSubmitted ? (
                  <div className="rounded-2xl bg-green-50 p-7 text-center" role="status">
                    <CheckCircle className="mx-auto h-12 w-12 text-green-700" />
                    <h3 className="mt-3 text-lg font-bold text-gray-900">{t('contact.bookingSent')}</h3>
                    <p className="mt-2 text-sm text-gray-600">{t('contact.bookingSentDesc')}</p>
                    <button type="button" onClick={() => setAptSubmitted(false)} className="mt-5 text-sm font-semibold text-green-800 hover:underline">{language === 'sw' ? 'Tuma ombi jingine' : 'Submit another request'}</button>
                  </div>
                ) : (
                  <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" onChange={event => { aptHoneypot.current = event.target.value; }} /></label></div>
                    {aptError && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{t('contact.bookingError')}</p>}
                    <div><label className={labelClass}>{t('contact.patientName')} *</label><input className={inputClass} required autoComplete="name" value={apt.patient_name} onChange={event => setApt({ ...apt, patient_name: event.target.value })} /></div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className={labelClass}>{t('contact.patientPhone')} *</label><input className={inputClass} type="tel" required autoComplete="tel" value={apt.patient_phone} onChange={event => setApt({ ...apt, patient_phone: event.target.value })} /></div>
                      <div><label className={labelClass}>{t('contact.patientEmail')}</label><input className={inputClass} type="email" autoComplete="email" value={apt.patient_email} onChange={event => setApt({ ...apt, patient_email: event.target.value })} /></div>
                    </div>
                    <div><label className={labelClass}>{t('contact.selectDept')}</label><select className={inputClass} value={apt.department} onChange={event => setApt({ ...apt, department: event.target.value })}><option value="">--</option>{departments.map(department => <option key={department.id} value={department.name}>{department.name}</option>)}<option value="General">{language === 'sw' ? 'Huduma za jumla' : 'General'}</option></select></div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div><label className={labelClass}>{t('contact.preferredDate')} *</label><input className={inputClass} type="date" min={today} required value={apt.preferred_date} onChange={event => setApt({ ...apt, preferred_date: event.target.value })} /></div>
                      <div><label className={labelClass}>{t('contact.preferredTime')}</label><input className={inputClass} type="time" value={apt.preferred_time} onChange={event => setApt({ ...apt, preferred_time: event.target.value })} /></div>
                    </div>
                    <div><label className={labelClass}>{t('contact.additionalMsg')}</label><textarea className={inputClass + ' min-h-24 resize-y'} rows={3} value={apt.message} onChange={event => setApt({ ...apt, message: event.target.value })} /></div>
                    <button type="submit" disabled={submitting} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"><Send className="h-4 w-4" />{submitting ? (language === 'sw' ? 'Inatuma...' : 'Submitting...') : t('contact.submitBooking')}</button>
                    <p className="text-xs leading-5 text-gray-500">{language === 'sw' ? 'Hili ni ombi la miadi. Timu ya hospitali itawasiliana nawe kuthibitisha.' : 'This is an appointment request. The hospital team will contact you to confirm availability.'}</p>
                  </form>
                )}
              </section>

              <section className="rounded-3xl border border-gray-200 p-6 md:p-8">
                <h2 className="text-xl font-bold text-gray-900">{t('contact.sendMessage')}</h2>
                <p className="mt-1 text-sm text-gray-600">{language === 'sw' ? 'Ujumbe utaandaliwa kwenye programu yako ya barua pepe.' : 'Your message will be prepared in your email application.'}</p>
                {emailPrepared ? (
                  <div className="mt-5 rounded-2xl bg-green-50 p-5" role="status"><CheckCircle className="h-8 w-8 text-green-700" /><p className="mt-2 text-sm font-semibold text-gray-900">{language === 'sw' ? 'Programu ya barua pepe inapaswa kufunguka. Tuma ujumbe kutoka hapo.' : 'Your email application should open. Send the message from there to complete your enquiry.'}</p><button type="button" onClick={() => setEmailPrepared(false)} className="mt-3 text-sm font-semibold text-green-800 hover:underline">{language === 'sw' ? 'Andika ujumbe mwingine' : 'Write another message'}</button></div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                    <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label>Leave this empty<input tabIndex={-1} autoComplete="off" onChange={event => { contactHoneypot.current = event.target.value; }} /></label></div>
                    <div><label className={labelClass}>{t('contact.fullName')} *</label><input className={inputClass} required autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></div>
                    <div className="grid gap-4 sm:grid-cols-2"><div><label className={labelClass}>{t('footer.email')} *</label><input className={inputClass} type="email" required autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} /></div><div><label className={labelClass}>{t('footer.phone')}</label><input className={inputClass} type="tel" autoComplete="tel" value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} /></div></div>
                    <div><label className={labelClass}>{t('contact.subject')} *</label><input className={inputClass} required value={form.subject} onChange={event => setForm({ ...form, subject: event.target.value })} /></div>
                    <div><label className={labelClass}>{t('contact.message')} *</label><textarea className={inputClass + ' min-h-32 resize-y'} rows={4} required value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} /></div>
                    <button type="submit" className="btn-primary w-full"><Send className="h-4 w-4" />{t('contact.send')}</button>
                  </form>
                )}
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
