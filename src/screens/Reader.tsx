// الشاشة 14 «قارئ الدعاء» — منقولة حرفيًا من الستيتش؛ الفقرات هي فقرات النص الأصلي من روافد ك كما هي
import { useEffect, useMemo, useState } from 'react';
import { getSection, getSections, type Dua } from '../lib/data';
import { toArabicDigits, useAsync } from '../lib/hooks';
import { library, settings, useStore } from '../lib/store';
import Nav from '../stitch/Nav';

export default function Reader({ section, id }: { section: string; id: string }) {
  const s = useStore(settings);
  const lib = useStore(library);
  const secs = useAsync(getSections, []);
  const list = useAsync<Dua[]>(async () => {
    if (section === 'mine') return library.get().mine.map((m) => ({ id: m.id, title: m.title, virtue: '', time: '', paragraphs: [m.text] }));
    return getSection(section);
  }, [section]);
  const dua = list.data?.find((d) => d.id === id);

  // العنوان الفرعي كما يضعه الستيتش: مصدر الدعاء (القسم)، ولحديث الكساء نصه الخاص في الستيتش
  const subtitle = section === 'kisa'
    ? 'عن جابر بن عبد الله الأنصاري عن فاطمة الزهراء (ع)'
    : section === 'mine' ? 'أدعيتي' : secs.data?.find((x) => x.key === section)?.title || '';

  const stanzas = useMemo(() => dua ? dua.paragraphs.flatMap((p) => p.split('\n')).filter((t) => t.trim()) : [], [dua]);
  const fontSize = Math.max(18, Math.min(32, s.readerSize));
  const mark = lib.marks[id];
  const marked = mark ? toArabicDigits(mark.para + 1) : '';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!dua) return;
    document.title = `${dua.title} — روافد`;
    library.set((v) => ({
      ...v,
      recent: [{ id, section, title: dua.title, para: v.marks[id]?.para ?? -1, at: Date.now() }, ...v.recent.filter((r) => r.id !== id)].slice(0, 30),
      opens: { ...v.opens, [id]: (v.opens[id] || 0) + 1 },
    }));
    return () => { document.title = 'روافد'; };
  }, [dua, id, section]);

  useEffect(() => {
    if (scrolled || !stanzas.length || !mark) return;
    setScrolled(true);
    requestAnimationFrame(() => document.querySelector(`[data-stanza="${toArabicDigits(mark.para + 1)}"]`)?.scrollIntoView({ block: 'center' }));
  }, [stanzas, mark, scrolled]);

  const applyFont = (sz: number) => settings.set({ readerSize: Math.max(18, Math.min(32, sz)) });
  const setBookmark = (i: number | null) => library.set((v) => {
    const marks = { ...v.marks };
    if (i === null) delete marks[id];
    else marks[id] = { id, section, title: dua?.title || '', para: i, at: Date.now() };
    return { ...v, marks };
  });

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-24">
      {/* Sticky Contextual Header */}
      <header className="px-page-margin pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <a href={section === 'kisa' ? '#/duas' : section === 'mine' ? '#/mine' : `#/duas/${section}`} aria-label="العودة إلى الأدعية" className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
          <div className="flex flex-col min-w-0">
            <h1 className="font-title text-title-md text-light-on-surface truncate" data-design-text-token="title-md">{dua?.title || ''}</h1>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate" data-design-text-token="label-sm">{subtitle}</span>
          </div>
        </div>
        {/* Font Size Controls (Reading Only) */}
        <div className="inline-flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 shrink-0" aria-label="حجم خط الدعاء">
          <button type="button" onClick={() => applyFont(fontSize - 2)} aria-label="تصغير الخط" className="w-6 h-6 rounded-full flex items-center justify-center font-label text-label-sm text-light-on-surface hover:bg-light-surface-variant">أ-</button>
          <span className="font-mono text-mono-sm text-light-primary px-1 tabular-nums">{toArabicDigits(fontSize)}</span>
          <button type="button" onClick={() => applyFont(fontSize + 2)} aria-label="تكبير الخط" className="w-6 h-6 rounded-full flex items-center justify-center font-label text-label-sm text-light-on-surface hover:bg-light-surface-variant">أ+</button>
        </div>
      </header>
      {/* Borderless Reading Canvas */}
      <main className="px-page-margin py-gutter-lg flex-1 flex flex-col gap-gutter-lg">
        {/* Basmalah */}
        <div className="text-center font-quran text-headline-md text-light-on-surface">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        {/* Reading Progress Hint */}
        <div className={`${mark ? '' : 'hidden '}bg-light-surface-variant border border-accent rounded-md px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm`}>
          <div className="flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-body-md text-light-primary" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">bookmark</span>
            <span className="font-label text-label-sm text-light-primary">موضع القراءة المحفوظ: الفقرة {marked}</span>
          </div>
          <button type="button" onClick={() => setBookmark(null)} className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">إزالة</button>
        </div>
        {/* Dua Stanzas */}
        <article aria-label={'نص ' + (dua?.title || '')} className="flex flex-col gap-gutter-md">
          {stanzas.map((txt, idx) => {
            const on = mark?.para === idx;
            return (
              <div key={idx} className="contents">
                {idx > 0 && <div className="border-t border-light-outline-variant/60" />}
                <section onClick={() => setBookmark(idx)} data-stanza={toArabicDigits(idx + 1)} className={`dua-stanza cursor-pointer rounded-md p-gutter-sm transition-colors duration-state-change hover:bg-light-surface-container-low${on ? ' bg-light-surface-variant ring-1 ring-accent' : ''}`}>
                  <p className="dua-text font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify text-pretty" style={{ fontSize: fontSize + 'px' }}>{txt}</p>
                </section>
              </div>
            );
          })}
        </article>
        <p className="font-label text-label-sm text-light-on-surface-variant text-center pt-gutter-xs" data-design-text-token="label-sm">اضغط على أي فقرة لوضع علامة موضع القراءة</p>
      </main>
      <Nav active="duas" />
    </div>
  );
}
