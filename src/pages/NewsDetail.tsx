import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { NewsItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const [item, setItem] = useState<NewsItem | null>(null);
  const [related, setRelated] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    if (!id) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setFailed(false);
    Promise.all([
      supabase.from('news').select('*').eq('id', id).eq('is_published', true).maybeSingle(),
      supabase.from('news').select('*').eq('is_published', true).neq('id', id).order('published_at', { ascending: false }).limit(3),
    ]).then(([articleResult, relatedResult]) => {
      if (!active) return;
      if (articleResult.error) setFailed(true);
      setItem(articleResult.data);
      setRelated(relatedResult.data || []);
    }).catch(() => {
      if (active) setFailed(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id]);

  const dateLocale = language === 'sw' ? 'sw-TZ' : 'en-TZ';
  const formattedDate = item?.published_at
    ? new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(item.published_at))
    : '';

  if (loading) {
    return <div className="min-h-[55vh] flex items-center justify-center" aria-label="Loading article"><div className="h-8 w-8 animate-spin rounded-full border-4 border-green-700 border-t-transparent" /></div>;
  }

  if (!item) {
    return (
      <section className="container-width flex min-h-[55vh] items-center justify-center py-16">
        <div className="max-w-md text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-800"><Newspaper className="h-6 w-6" /></span>
          <h1 className="mt-5 text-2xl font-bold text-gray-900">{language === 'sw' ? 'Makala haijapatikana' : 'Article not found'}</h1>
          <p className="mt-2 text-sm leading-6 text-gray-600">{failed ? (language === 'sw' ? 'Imeshindikana kupakia makala. Tafadhali jaribu tena.' : 'We could not load this article. Please try again.') : (language === 'sw' ? 'Makala hii haipo au haijachapishwa tena.' : 'This article may not exist or may no longer be published.')}</p>
          <Link to="/news" className="btn-primary mt-6"><ArrowLeft className="h-4 w-4" />{language === 'sw' ? 'Rudi kwenye habari' : 'Back to news'}</Link>
        </div>
      </section>
    );
  }

  return (
    <article className="bg-white">
      <header className="bg-green-950 text-white">
        <div className="container-width py-10 md:py-14">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-green-200 transition-colors hover:text-white"><ArrowLeft className="h-4 w-4" />{language === 'sw' ? 'Habari zote' : 'All news'}</Link>
          <div className="mt-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-300">{language === 'sw' ? 'Habari na taarifa' : 'News & updates'}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-5xl">{item.title}</h1>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-green-100/80"><CalendarDays className="h-4 w-4" />{formattedDate}</p>
          </div>
        </div>
      </header>

      <div className="container-width grid gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          {item.featured_image && <figure className="mb-9 overflow-hidden rounded-2xl bg-gray-100"><img src={item.featured_image} alt={item.title} className="max-h-[560px] w-full object-cover" decoding="async" /><figcaption className="sr-only">{item.title}</figcaption></figure>}
          <div className="mx-auto max-w-3xl">
            <div className="whitespace-pre-line break-words text-base leading-8 text-gray-700 md:text-lg md:leading-9">{item.content}</div>
            <div className="mt-10 border-t border-gray-200 pt-6"><Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950"><ArrowLeft className="h-4 w-4" />{language === 'sw' ? 'Habari zote' : 'Back to all news'}</Link></div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-green-800">{language === 'sw' ? 'Kutoka CKM' : 'From CKM'}</p>
            <h2 className="mt-2 text-lg font-bold text-gray-900">{language === 'sw' ? 'Taarifa na elimu ya afya' : 'Hospital news & health education'}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">{language === 'sw' ? 'Soma taarifa nyingine kutoka kwa timu yetu.' : 'Read more updates and stories from our hospital team.'}</p>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950">{language === 'sw' ? 'Wasiliana nasi' : 'Contact us'} <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {related.length > 0 && <div className="mt-7"><h2 className="text-sm font-bold text-gray-900">{language === 'sw' ? 'Habari nyingine' : 'More news'}</h2><ul className="mt-3 divide-y divide-gray-100">{related.map(article => <li key={article.id} className="py-3"><Link to={'/news/' + article.id} className="group text-sm font-medium leading-5 text-gray-700 hover:text-green-800">{article.title}<span className="mt-1 block text-xs font-normal text-gray-500">{new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(article.published_at))}</span></Link></li>)}</ul></div>}
        </aside>
      </div>
    </article>
  );
}
