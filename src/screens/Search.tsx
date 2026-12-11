// نتائج البحث من حقل البحث في الرئيسية (66). الستيتش لا يحوي شاشة نتائج مستقلة،
// فهي مبنية على قالب قوائم الأقسام نفسه (15–23) بنفس الأصناف.
import { useMemo, useState } from 'react';
import { getIndex, getSections, normalize } from '../lib/data';
import { query } from '../lib/router';
import { toArabicDigits, useAsync } from '../lib/hooks';
import Nav from '../stitch/Nav';

export default function Search() {
  const [q, setQ] = useState(query('q'));
  const idx = useAsync(getIndex, []);
  const secs = useAsync(getSections, []);
  const nq = normalize(q);
  const hits = useMemo(() => (idx.data && nq.length >= 2 ? idx.data.filter(([, t]) => normalize(t).includes(nq)) : []), [idx.data, nq]);
  const secName = (k: string) => secs.data?.find((s) => s.key === k)?.title || '';

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-24">
      <header className="px-page-margin pt-gutter-md pb-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10 flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <a href="#/" aria-label="العودة إلى الرئيسية" className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
            <div className="flex flex-col min-w-0">
              <h1 className="font-title text-title-md text-light-on-surface truncate" data-design-text-token="title-md">البحث</h1>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token="label-sm">في عناوين الأدعية والزيارات</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary tabular-nums shrink-0" data-design-text-token="label-sm">{toArabicDigits(hits.length)}</span>
        </div>
        <div className="relative flex items-center">
          <span className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute right-3 pointer-events-none" aria-hidden="true">search</span>
          <input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="بحث" placeholder="بحث..." className="w-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md pr-10 pl-gutter-md py-gutter-xs font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary" />
        </div>
      </header>
      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-sm">
        <div className={`${hits.length ? '' : 'hidden '}bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant`}>
          {hits.slice(0, 200).map(([id, title, sec], i) => (
            <a key={sec + id} href={`#/read/${sec}/${id}`} className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-7 h-7 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary flex items-center justify-center shrink-0 tabular-nums">{toArabicDigits(i + 1)}</span>
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-body-md text-light-on-surface truncate">{title}</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant truncate">{secName(sec)}</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden="true">chevron_left</span>
            </a>
          ))}
        </div>
        <p className={`${nq.length >= 2 && !hits.length ? '' : 'hidden '}font-body text-body-md text-light-on-surface-variant text-center py-gutter-lg`}>لا توجد نتائج مطابقة للبحث</p>
      </main>
      <Nav active={null} />
    </div>
  );
}
