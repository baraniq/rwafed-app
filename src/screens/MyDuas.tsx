// الشاشة 64 «أرشيف أدعيتي» — منقولة حرفيًا من الستيتش؛ العناصر من سجل قراءتك الفعلي (لا بيانات تجريبية)
import { useState } from 'react';
import { toArabicDigits } from '../lib/hooks';
import { library, useStore } from '../lib/store';

type Filter = 'all' | 'pinned' | 'most' | 'recent';
const FILTERS: [Filter, string][] = [['all', 'الكل'], ['pinned', 'المثبتة'], ['most', 'الأكثر قراءة'], ['recent', 'الأخيرة']];
const WEEK = 7 * 86400000;

function lastRead(at: number) {
  const d = new Date(at), now = new Date();
  const days = Math.floor((new Date(now.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86400000);
  const time = d.toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' });
  if (days === 0) return 'اليوم ' + time;
  if (days === 1) return 'أمس';
  if (days < 7) return d.toLocaleDateString('ar-IQ', { weekday: 'long' });
  return d.toLocaleDateString('ar-IQ', { day: 'numeric', month: 'long' });
}
const times = (n: number) => n === 1 ? 'مرة واحدة' : n === 2 ? 'مرتين' : `${toArabicDigits(n)} ${n <= 10 ? 'مرات' : 'مرة'}`;

export default function MyDuas() {
  const lib = useStore(library);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  // كل ما قرأته مرة على الأقل، مع عدد مرات القراءة وآخر قراءة
  const all = lib.recent.map((r) => ({ ...r, count: lib.opens[r.id] || 1, pinned: lib.favorites.includes(r.id) }));
  const most = [...all].sort((a, b) => b.count - a.count).slice(0, 10).map((x) => x.id);
  const items = all
    .filter((x) => filter === 'all' || (filter === 'pinned' && x.pinned) || (filter === 'most' && most.includes(x.id)) || (filter === 'recent' && Date.now() - x.at < WEEK))
    .filter((x) => !q.trim() || x.title.indexOf(q.trim()) !== -1)
    .sort((a, b) => filter === 'most' ? b.count - a.count : Number(b.pinned) - Number(a.pinned));

  const togglePin = (id: string) => library.set((v) => ({ ...v, favorites: v.favorites.includes(id) ? v.favorites.filter((f) => f !== id) : [id, ...v.favorites] }));

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col pb-gutter-xl overflow-x-hidden">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <a href="#/settings" aria-label="العودة إلى الإعدادات" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token="label-sm">الإعدادات · البيانات والتخزين</span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">أرشيف أدعيتي</h1>
          </div>
        </div>
        <span className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm tabular-nums shrink-0" data-design-text-token="label-sm">
          {toArabicDigits(items.length)} أدعية
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Search & Filter */}
        <section aria-label="البحث والتصفية" className="flex flex-col gap-gutter-md">
          <div className="relative">
            <span className="material-symbols-outlined text-light-on-surface-variant text-title-md absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في أدعيتك المحفوظة..." aria-label="ابحث في أدعيتك" className="w-full rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 pr-12 pl-4 py-gutter-md font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
          </div>
          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="تصفية الأرشيف">
            {FILTERS.map(([k, t]) => (
              <button key={k} type="button" onClick={() => setFilter(k)} aria-pressed={filter === k} className={filter === k
                ? 'rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change'
                : 'rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change'}>
                {t}
              </button>
            ))}
          </div>
        </section>
        {/* Duas Archive List */}
        <section aria-label="سجل الأدعية" className="flex flex-col gap-gutter-sm">
          <div className={`${items.length ? '' : 'hidden '}bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant`}>
            {items.map((x) => (
              <div key={x.id} className="dua-item p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">{x.title}</span>
                  <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token="body-md">قُرئ {times(x.count)} · آخر قراءة: {lastRead(x.at)}</span>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <button type="button" onClick={() => togglePin(x.id)} aria-label={'تثبيت ' + x.title} aria-pressed={x.pinned} className={x.pinned
                    ? 'pin-dua-btn w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center'
                    : 'pin-dua-btn w-9 h-9 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface-variant flex items-center justify-center'}>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">{x.pinned ? 'keep' : 'keep_off'}</span>
                  </button>
                  <a href={`#/read/${x.section}/${x.id}`} className="rounded px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container">فتح</a>
                </div>
              </div>
            ))}
          </div>
          {!items.length && (
            <p className="font-body text-body-md text-light-on-surface-variant text-center py-gutter-lg">لا توجد أدعية في الأرشيف بعد. ما تقرؤه يُحفظ هنا تلقائيًا.</p>
          )}
        </section>
      </main>
    </div>
  );
}
