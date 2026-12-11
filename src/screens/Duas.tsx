// الشاشة 70 «الأدعية» — منقولة حرفيًا من الستيتش، والأعداد من البيانات الفعلية
import { useRef, useState, type FormEvent } from 'react';
import { arNum, getSections } from '../lib/data';
import { library, useStore } from '../lib/store';
import { useAsync } from '../lib/hooks';
import Nav from '../stitch/Nav';

// ألوان الأيقونات كما في الستيتش: المناجاة والصلوات بلون ثانوي
const SECONDARY = new Set(['monajat', 'hojej']);

export default function Duas() {
  const { data } = useAsync(getSections, []);
  const lib = useStore(library);
  const [open, setOpen] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const total = data ? data.reduce((a, s) => a + s.count, 0) : 0;

  const save = (e: FormEvent) => {
    e.preventDefault();
    const t = titleRef.current!.value.trim();
    const txt = textRef.current!.value.trim();
    if (!txt) return;
    library.set((v) => ({ ...v, mine: [{ id: 'mine-' + Date.now(), title: t || 'دعاء في أدعيتي', text: txt, at: Date.now() }, ...v.mine] }));
    titleRef.current!.value = '';
    textRef.current!.value = '';
    setOpen(false);
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-24">
      {/* Top Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between gap-gutter-sm">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token="headline-md">الأدعية</h1>
          <p className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token="label-sm">الأدعية والزيارات المأثورة</p>
        </div>
        <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-dark-surface-variant border border-accent font-label text-label-sm text-dark-primary tabular-nums" data-design-text-token="label-sm">
          {arNum(total)} دعاء وزيارة
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex-1 flex flex-col gap-gutter-lg">
        {/* Add Custom Dua Card (إضافة دعاء) */}
        <section aria-label="إضافة دعاء">
          <button type="button" onClick={() => { setOpen((o) => !o); setTimeout(() => titleRef.current?.focus()); }} className="w-full bg-dark-surface-container-low/75 backdrop-blur-md border border-accent rounded-md p-gutter-md flex items-center justify-between gap-gutter-md text-right hover:bg-dark-surface-container transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="w-10 h-10 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token="title-md">إضافة دعاء</span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token="body-md">الصق نص الدعاء واحفظه في أدعيتي</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-title-md text-dark-primary shrink-0" aria-hidden="true">chevron_left</span>
          </button>
          {/* Inline Paste & Save Drawer */}
          <form onSubmit={save} className={`${open ? '' : 'hidden '}mt-gutter-sm bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm`}>
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-title text-title-md text-dark-on-surface">حفظ دعاء في أدعيتي</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="إغلاق" className="w-7 h-7 rounded-full flex items-center justify-center text-dark-on-surface-variant hover:bg-dark-surface-container/75 backdrop-blur-sm">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
              </button>
            </div>
            <input ref={titleRef} type="text" placeholder="عنوان الدعاء..." className="w-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded px-gutter-sm py-gutter-xs font-body text-body-md text-dark-on-surface focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary" />
            <textarea ref={textRef} rows={3} placeholder="الصق نص الدعاء هنا..." className="w-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded px-gutter-sm py-gutter-xs font-body text-body-md text-dark-on-surface focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary" />
            <div className="flex items-center justify-end gap-gutter-xs">
              <button type="submit" className="inline-flex items-center gap-1 bg-dark-primary text-dark-on-primary px-gutter-md py-gutter-xs rounded font-label text-label-sm">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">bookmark_add</span>
                <span>حفظ في أدعيتي</span>
              </button>
            </div>
          </form>
          {/* Saved Custom Duas Preview */}
          <div className={`${lib.mine.length ? '' : 'hidden '}mt-gutter-sm flex flex-col gap-gutter-xs`}>
            {lib.mine.map((m) => (
              <a key={m.id} href={`#/read/mine/${m.id}`} className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md px-gutter-md py-gutter-sm flex flex-col gap-0.5">
                <span className="font-title text-title-md text-dark-primary">{m.title || 'دعاء محفوظ'}</span>
                <span className="font-body text-body-md text-dark-on-surface-variant truncate">{m.text}</span>
              </a>
            ))}
          </div>
        </section>
        {/* Authentic Duas & Sahifas List */}
        <section aria-label="أقسام الأدعية والزيارات المأثورة" className="flex flex-col gap-gutter-sm">
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            {(data || []).map((s) => (
              <a key={s.key} href={s.key === 'kisa' ? '#/read/kisa/kisa' : `#/duas/${s.key}`} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className={`w-9 h-9 rounded-full bg-dark-surface-container/75 backdrop-blur-sm ${SECONDARY.has(s.key) ? 'text-dark-secondary' : 'text-dark-primary'} flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">{s.icon}</span>
                  </span>
                  <span className="font-title text-title-md text-dark-on-surface truncate" data-design-text-token="title-md">{s.title}</span>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 font-label text-label-sm text-dark-primary tabular-nums" data-design-text-token="label-sm">{arNum(s.count)}</span>
                  <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden="true">chevron_left</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Nav active="duas" tone="dark" />
    </div>
  );
}
