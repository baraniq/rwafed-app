import { useEffect, useState } from 'react';
import { getAyat, getSurahs, arDigits, type Ayah, type Surah } from '../lib/quran';
import { getRaghib, candidates, norm, type RaghibData } from '../lib/raghib';
import { query } from '../lib/router';

export default function AyahDetails() {
  const [ay, setAy] = useState<Ayah | null>(null);
  const [su, setSu] = useState<Surah[]>([]);
  const [rg, setRg] = useState<RaghibData | null>(null);
  const [sel, setSel] = useState('');
  const [s, a] = query('ayah').split('-').map(Number);
  useEffect(() => {
    Promise.all([getAyat(), getSurahs(), getRaghib()]).then(([A, S, R]) => { setAy(A.find((x) => x[0] === s && x[1] === a) || null); setSu(S); setRg(R); });
  }, [s, a]);
  const words = ay ? ay[6].split(/\s+/).filter(Boolean) : [];
  const cands = rg && sel ? candidates(sel, rg.entries) : [];
  const row = (k: string, v: string) => (
    <div className="flex justify-between py-gutter-xs"><span className="text-dark-on-surface-variant">{k}</span><span>{v}</span></div>
  );
  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-dark-background text-dark-on-surface font-body pb-24">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md border-b border-dark-outline-variant flex items-center gap-gutter-sm">
        <a href={'#/mushaf'} onClick={(e) => { e.preventDefault(); history.back(); }} aria-label={'رجوع'} className="material-symbols-outlined text-title-md">arrow_forward</a>
        <h1 className="font-headline text-headline-md">تفاصيل الآية</h1>
      </header>
      <main className="px-page-margin py-gutter-md flex flex-col gap-gutter-md">
        {!ay && <p className="text-dark-on-surface-variant">{rg ? 'لم أجد هذه الآية.' : 'جارٍ التحميل…'}</p>}
        {ay && <>
          <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md">
            <p className="text-center leading-loose" style={{ fontSize: 24 }}>{ay[5]}</p>
          </section>
          <section className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md divide-y divide-dark-outline-variant">
            {row('السورة', 'سورة ' + (su[s - 1]?.[1] || ''))}
            {row('رقم الآية', arDigits(a))}
            {row('الصفحة', arDigits(ay[2]))}
            {row('الجزء', arDigits(ay[3]))}
            {row('نوع السورة', su[s - 1]?.[3] === 'Meccan' || su[s - 1]?.[3] === 'مكية' ? 'مكية' : su[s - 1]?.[3] === 'Medinan' || su[s - 1]?.[3] === 'مدنية' ? 'مدنية' : String(su[s - 1]?.[3] || ''))}
            {row('عدد كلمات الآية', arDigits(words.length))}
          </section>
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm">معاني المفردات (الراغب)</h2>
            <p className="font-label text-label-sm text-dark-on-surface-variant">المس كلمة لعرض المداخل المحتملة لها. المطابقة تقريبية بحروف الجذر وليست تحليلاً صرفياً.</p>
            <div className="flex flex-wrap gap-1.5">
              {words.map((w, i) => (
                <button key={i} type={'button'} onClick={() => setSel(sel === w ? '' : w)} className={'px-gutter-sm py-1 rounded-full border ' + (sel === w ? 'bg-dark-primary text-dark-on-primary border-dark-primary' : 'border-dark-outline-variant')}>{w}</button>
              ))}
            </div>
            {sel && (cands.length ? cands.slice(0, 8).map((e) => (
              <a key={e.r + e.p} href={'#/raghib?r=' + encodeURIComponent(e.r) + '&q=' + encodeURIComponent(norm(e.r))} className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-1">
                <span className="font-title text-title-md">{e.r}</span>
                <span className="text-dark-on-surface-variant line-clamp-2">{e.t}</span>
              </a>
            )) : <p className="text-dark-on-surface-variant">لا مدخل مطابقاً لهذه الكلمة.</p>)}
          </section>
          <div className="flex gap-gutter-sm">
            <a href={'#/s/Tafsir?ayah=' + s + '-' + a} className="flex-1 text-center rounded-md border border-dark-outline-variant py-gutter-sm">التفسير</a>
            <a href={'#/raghib'} className="flex-1 text-center rounded-md border border-dark-outline-variant py-gutter-sm">قاموس المفردات</a>
          </div>
        </>}
      </main>
    </div>
  );
}
