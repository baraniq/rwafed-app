// الشاشة 34 «تعقيبات الصلاة» — منقولة حرفيًا من الستيتش؛ نصوص التعقيبات من روافد ك (قسم التعقيبات)
import { useState } from 'react';
import { getSection } from '../lib/data';
import { useAsync } from '../lib/hooks';

// أزرار الستيتش الستة → عنوان التعقيب المقابل في بيانات روافد ك
const CHIPS: [chip: string, title: string][] = [
  ['عام', 'التعقيبات العاملة لجميع الصلوات'],
  ['الفجر', 'تعقيب صلاة الصبح'],
  ['الظهر', 'تعقيب صلاة الظهر'],
  ['العصر', 'تعقيب صلاة العصر'],
  ['المغرب', 'تعقيب صلاة المغرب'],
  ['العشاء', 'تعقيب صلاة العشاء'],
];

export default function Taqeeb() {
  const { data } = useAsync(() => getSection('p_taqeb'), []);
  const [chip, setChip] = useState('عام');
  const wanted = CHIPS.find(([c]) => c === chip)![1];
  const item = data?.find((d) => d.title.trim() === wanted);
  const preview = item ? item.paragraphs.join('\n').split('\n').find((l) => l.trim()) || '' : '';

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href="#/prayer" aria-label="العودة إلى الصلاة" className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
          <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token="headline-md">تعقيبات الصلاة</h1>
          <div className="w-10 h-10 shrink-0" aria-hidden="true" />
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Prayer Chips */}
          <div className="flex flex-wrap gap-1.5">
            {CHIPS.map(([c]) => (
              <button key={c} type="button" onClick={() => setChip(c)} className={c === chip
                ? 'taqib-chip px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm'
                : 'taqib-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm'}>
                {c}
              </button>
            ))}
          </div>
          {/* Taqib Card */}
          <section aria-label="نص التعقيب" className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-title text-title-md text-light-primary" data-design-text-token="title-md">{item?.title.trim() || wanted}</h2>
              <span className="font-label text-label-sm text-light-secondary">مفاتيح الجنان</span>
            </header>
            <p className="font-quran text-headline-md text-light-on-surface leading-loose text-justify line-clamp-6">{preview}</p>
            <a href="#/tasbih" className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-secondary px-gutter-md py-gutter-sm rounded border border-light-outline-variant/60 hover:bg-light-surface-variant font-label text-label-lg transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">pin</span>
              <span>الانتقال إلى تسبيح الزهراء (ع)</span>
            </a>
            <a href={item ? `#/read/p_taqeb/${item.id}` : '#/taqeeb'} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-md rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu_book</span>
              <span>قراءة التعقيبات الكاملة</span>
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
