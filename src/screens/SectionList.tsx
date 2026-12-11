// الشاشات 15–18 و20–23: قائمة قسم مع بحث — قالب واحد منقول حرفيًا من الستيتش (الشاشات الثماني متطابقة البنية)
import { useState } from 'react';
import { getSection, getSections } from '../lib/data';
import { toArabicDigits, useAsync } from '../lib/hooks';
import Nav from '../stitch/Nav';

/** النص التعريفي تحت العنوان كما في كل شاشة من الستيتش؛ الرقم من البيانات الفعلية */
const SUBTITLE: Record<string, (n: string) => string> = {
  s_mhd: (n) => `${n} دعاءً مأثوراً`, // 15
  s_ali: (n) => `${n} دعاءً ومناجاةً`, // 16
  s_fatema: (n) => `${n} دعاءً مأثوراً`, // 17
  sajjadiyya: () => 'الإمام علي بن الحسين السجاد زين العابدين (عليه السلام)', // 18
  dua: (n) => `${n} دعاءً مأثوراً`, // 20
  zeara: (n) => `${n} زيارةً مأثورة`, // 21
  monajat: (n) => `${n} مناجاةً مأثورة`, // 22
  hojej: (n) => `${n} صلاةً مأثورة`, // 23
};

export default function SectionList({ sectionKey }: { sectionKey: string }) {
  const secs = useAsync(getSections, []);
  const list = useAsync(() => getSection(sectionKey), [sectionKey]);
  const [q, setQ] = useState('');
  const sec = secs.data?.find((s) => s.key === sectionKey);
  const title = sec?.title || '';
  const count = toArabicDigits(sec?.count ?? '');
  const query = q.trim();
  const items = (list.data || []).map((d, idx) => ({ d, idx })).filter(({ d }) => !query || d.title.indexOf(query) !== -1);

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-24">
      {/* Sticky Header */}
      <header className="px-page-margin pt-gutter-md pb-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10 flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <a href="#/duas" aria-label="العودة إلى الأدعية" className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
            <div className="flex flex-col min-w-0">
              <h1 className="font-title text-title-md text-light-on-surface truncate" data-design-text-token="title-md">{title}</h1>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token="label-sm">
                {sec && (SUBTITLE[sectionKey] || SUBTITLE.dua)(count)}
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary tabular-nums shrink-0" data-design-text-token="label-sm">{count}</span>
        </div>
        {/* Search Input */}
        <div className="relative flex items-center">
          <span className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute right-3 pointer-events-none" aria-hidden="true">search</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label={'بحث في ' + title} placeholder="بحث..." className="w-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md pr-10 pl-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" />
        </div>
      </header>
      {/* Duas List */}
      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-sm">
        <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
          {items.map(({ d, idx }) => (
            <a key={d.id} href={`#/read/${sectionKey}/${d.id}`} className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-7 h-7 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary flex items-center justify-center shrink-0 tabular-nums">{toArabicDigits(idx + 1)}</span>
                <span className="font-body text-body-md text-light-on-surface truncate">{d.title}</span>
              </div>
              <span className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden="true">chevron_left</span>
            </a>
          ))}
        </div>
        <p className={`${list.data && items.length === 0 ? '' : 'hidden '}font-body text-body-md text-light-on-surface-variant text-center py-gutter-lg`}>
          لا توجد نتائج مطابقة للبحث
        </p>
      </main>
      <Nav active="duas" />
    </div>
  );
}
