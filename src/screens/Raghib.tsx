import { useEffect, useMemo, useState } from 'react';
import { getRaghib, norm, type RaghibData } from '../lib/raghib';
import { query } from '../lib/router';

const LETTERS = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي'.split(' ');

export default function Raghib() {
  const [d, setD] = useState<RaghibData | null>(null);
  const [q, setQ] = useState(query('q'));
  const [letter, setLetter] = useState('');
  const [open, setOpen] = useState<string>(query('r'));
  useEffect(() => { getRaghib().then(setD); }, []);
  const list = useMemo(() => {
    if (!d) return [];
    const nq = norm(q.trim());
    if (nq) { const byRoot = d.entries.filter((e) => norm(e.r).includes(nq)); const byText = d.entries.filter((e) => !norm(e.r).includes(nq) && norm(e.t).includes(nq)); return [...byRoot, ...byText].slice(0, 80); }
    return d.entries.filter((e) => !letter || e.l === letter);
  }, [d, q, letter]);
  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-dark-background text-dark-on-surface font-body pb-24">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md border-b border-dark-outline-variant flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <a href={'#/more'} aria-label={'رجوع'} className="material-symbols-outlined text-title-md">arrow_forward</a>
          <h1 className="font-headline text-headline-md">مفردات القرآن</h1>
        </div>
        <span className="font-label text-label-sm text-dark-on-surface-variant">الراغب الأصفهاني • {d ? d.entries.length : '…'} مدخلاً</span>
        <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(''); }} placeholder="ابحث عن كلمة أو جذر" className="w-full rounded-md bg-dark-surface-container border border-dark-outline-variant px-gutter-md py-gutter-sm text-dark-on-surface" />
        <div className="flex flex-wrap gap-1" role={'group'} aria-label={'الحروف'}>
          {LETTERS.map((l) => (
            <button key={l} type={'button'} onClick={() => { setLetter(letter === l ? '' : l); setQ(''); }} className={'w-8 h-8 rounded-full border text-label-sm ' + (letter === l ? 'bg-dark-primary text-dark-on-primary border-dark-primary' : 'border-dark-outline-variant text-dark-on-surface')}>{l}</button>
          ))}
        </div>
      </header>
      <main className="px-page-margin py-gutter-md flex flex-col gap-gutter-sm">
        {!d && <p className="text-dark-on-surface-variant">جارٍ التحميل…</p>}
        {d && !list.length && <p className="text-dark-on-surface-variant">لا نتائج.</p>}
        {list.map((e) => {
          const k = e.r + e.p, on = open === k || open === e.r;
          return (
            <article key={k} className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <button type={'button'} onClick={() => setOpen(on ? '' : k)} className="w-full p-gutter-md flex items-center justify-between text-start">
                <span className="font-title text-title-md">{e.r}</span>
                <span className="font-label text-label-sm text-dark-on-surface-variant">ص {e.p}</span>
              </button>
              {on && <p className="px-gutter-md pb-gutter-md text-body-lg leading-loose whitespace-pre-line">{e.t}</p>}
            </article>
          );
        })}
        {d && <p className="font-label text-label-sm text-dark-on-surface-variant pt-gutter-md">المصدر: {d.source}. {d.author}.</p>}
      </main>
    </div>
  );
}
