import { CalendarDays, ExternalLink, MapPin, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Clinic() {
  const { language } = useLanguage();
  const isSwahili = language === 'sw';
  const timetableUrl = 'https://timetable.ckmhospital.org';

  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-gray-100 bg-green-50 py-14 md:py-16">
        <div className="container-width">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-green-800">
            {isSwahili ? 'Huduma za kliniki' : 'Clinic services'}
          </p>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">
            {isSwahili ? 'Kliniki ya Madaktari Bingwa' : 'Specialist Clinic'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            {isSwahili
              ? 'Pata taarifa kuhusu ratiba ya madaktari bingwa na namna ya kuwasiliana na hospitali kwa ajili ya miadi.'
              : 'Find specialist doctor schedules and learn how to contact the hospital to arrange an appointment.'}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-6 md:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-800">
                <CalendarDays className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900">
                  {isSwahili ? 'Ratiba ya Madaktari Bingwa' : 'Specialist Doctor Timetable'}
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {isSwahili
                    ? 'Ratiba kamili ya madaktari bingwa inapatikana kwenye tovuti yetu ya ratiba.'
                    : 'The complete specialist doctor schedule is available on our dedicated timetable portal.'}
                </p>
              </div>
              <a
                href={timetableUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0"
              >
                {isSwahili ? 'Fungua ratiba' : 'View timetable'}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-xl border border-gray-200 p-6">
              <Phone className="h-5 w-5 text-green-800" />
              <h3 className="mt-4 font-semibold text-gray-900">
                {isSwahili ? 'Piga simu' : 'Call the hospital'}
              </h3>
              <a href="tel:+255756339619" className="mt-2 block text-sm text-gray-600 hover:text-green-800">
                +255 756 339 619
              </a>
              <a href="tel:+255786013232" className="mt-1 block text-sm text-gray-600 hover:text-green-800">
                +255 786 013 232
              </a>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <MapPin className="h-5 w-5 text-green-800" />
              <h3 className="mt-4 font-semibold text-gray-900">
                {isSwahili ? 'Mahali tulipo' : 'Find the hospital'}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {isSwahili ? 'Uyovu, Wilaya ya Bukombe, Mkoa wa Geita' : 'Uyovu, Bukombe District, Geita Region'}
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Charles+Kulwa+Memorial+Hospital+Uyovu+Bukombe+Tanzania"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
              >
                {isSwahili ? 'Pata maelekezo' : 'Get directions'} <ExternalLink className="h-4 w-4" />
              </a>
            </article>

            <article className="rounded-xl border border-gray-200 p-6">
              <CalendarDays className="h-5 w-5 text-green-800" />
              <h3 className="mt-4 font-semibold text-gray-900">
                {isSwahili ? 'Panga miadi' : 'Arrange an appointment'}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {isSwahili ? 'Wasiliana nasi ili kupata maelezo kuhusu miadi.' : 'Contact our team for appointment information.'}
              </p>
              <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900">
                {isSwahili ? 'Wasiliana nasi' : 'Contact us'} <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
