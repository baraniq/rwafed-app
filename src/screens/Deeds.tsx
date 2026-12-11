// الشاشة 27 «أعمال اليوم ومحاسبة النفس» — منقولة حرفيًا من الستيتش.
// أعمال اليوم تفتح نصوصها الفعلية من روافد ك؛ بنود المحاسبة الافتراضية من الستيتش نفسه.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { getIndex, normalize, type IndexEntry } from '../lib/data';
import { toArabicDigits, useAsync } from '../lib/hooks';
import { weekdayAr } from '../lib/hijri';

const DEEDS_KEY = 'rawafed_daily_deeds_checked';
const MUHASABA_KEY = 'rawafed_muhasaba_checked';
const CUSTOM_MUHASABA_KEY = 'rawafed_muhasaba_custom';
const DEFAULT_MUHASABA = [
  { id: 'm1', text: 'أداء صلاة الفجر في أول وقتها حاضراً' },
  { id: 'm2', text: 'أداء صلاتي الظهر والعصر بخشوع وتوجه' },
  { id: 'm3', text: 'أداء صلاتي المغرب والعشاء وتعقيباتها' },
  { id: 'm4', text: 'تلاوة ورد يومي من القرآن الكريم مع التدبر' },
  { id: 'm5', text: 'تسبيح الزهراء (ع) أو الاستغفار والصلاة على النبي وآله' },
  { id: 'm6', text: 'بذل صدقة أو مساعدة محتاج أو إدخال سرور' },
  { id: 'm7', text: 'حفظ اللسان من الغيبة والكذب والمراء' },
  { id: 'm8', text: 'بر الوالدين وصلة الرحم والإحسان للأهل' },
];

function readJSON<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
const writeJSON = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* */ } };

/** بنود «أعمال اليوم» كما في الستيتش، مربوطة بالنص المقابل في البيانات */
function deeds(index: IndexEntry[]) {
  const day = weekdayAr();
  const nday = normalize(day);
  const find = (sec: string, pred: (t: string) => boolean) => index.find(([, t, s]) => s === sec && pred(normalize(t)));
  const link = (e?: IndexEntry) => e ? `#/read/${e[2]}/${e[0]}` : '#/duas';
  const duaDay = find('dua', (t) => t === 'دعاء يوم ' + nday);
  const ziyDay = find('zeara', (t) => t.startsWith('يوم ' + nday));
  return [
    { id: 'dua-day', title: 'دعاء اليوم', subtitle: 'دعاء يوم ' + day, href: link(duaDay) },
    { id: 'ziyarat-day', title: 'زيارة المعصوم المخصوصة', subtitle: 'زيارة اليوم: ' + day, href: link(ziyDay) },
    { id: 'ziyarat-hujjah', title: 'زيارة الحجة بعد الفجر', subtitle: 'زيارة الإمام المهدي (عج) بعد صلاة الصبح', href: link(find('zeara', (t) => t === normalize('زيارة الحجة (ع) بعد صلاة الصبح'))) },
    { id: 'dua-sabah', title: 'دعاء الصباح', subtitle: 'دعاء الصباح المأثور', href: link(find('dua', (t) => t === 'دعاء الصباح')) },
    { id: 'ziyarat-warith', title: 'زيارة وارث', subtitle: 'زيارة وارث المباركة', href: link(find('zeara', (t) => t === 'زياره وارث')) },
    { id: 'salat-day', title: 'صلاة اليوم', subtitle: 'صلاة يوم ' + day, href: '#/prayer' },
    { id: 'dua-tawassul', title: 'دعاء التوسل', subtitle: 'دعاء التوسل بالأئمة المعصومين', href: link(find('dua', (t) => t.trim() === 'دعاء التوسل')) },
  ];
}

const TAB_ON = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change';
const TAB_OFF = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change';

export default function Deeds() {
  const { data: index } = useAsync(getIndex, []);
  const [tab, setTab] = useState<'deeds' | 'muhasaba'>('deeds');
  const [checked, setChecked] = useState<Record<string, boolean>>(() => readJSON(DEEDS_KEY, {}));
  const [mChecked, setMChecked] = useState<Record<string, boolean>>(() => readJSON(MUHASABA_KEY, {}));
  const [custom, setCustom] = useState<{ id: string; text: string }[]>(() => readJSON(CUSTOM_MUHASABA_KEY, []));
  const [adding, setAdding] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (adding) input.current?.focus(); }, [adding]);

  const list = index ? deeds(index) : [];
  const done = list.filter((d) => checked[d.id]).length;
  const pct = list.length ? Math.round((done / list.length) * 100) : 0;
  const mItems = [...DEFAULT_MUHASABA, ...custom];
  const mDone = mItems.filter((m) => mChecked[m.id]).length;
  const mPct = mItems.length ? Math.round((mDone / mItems.length) * 100) : 0;

  const toggle = (id: string) => { const s = { ...checked, [id]: !checked[id] }; setChecked(s); writeJSON(DEEDS_KEY, s); };
  const mToggle = (id: string) => { const s = { ...mChecked, [id]: !mChecked[id] }; setMChecked(s); writeJSON(MUHASABA_KEY, s); };
  const addItem = (e: FormEvent) => {
    e.preventDefault();
    const val = input.current!.value.trim();
    if (!val) return;
    const next = [...custom, { id: 'custom-' + Date.now(), text: val }];
    setCustom(next); writeJSON(CUSTOM_MUHASABA_KEY, next);
    input.current!.value = '';
    setAdding(false);
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href="#/more" aria-label="العودة إلى المزيد" className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
          </a>
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token="headline-md">أعمال اليوم</h1>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate" data-design-text-token="label-sm">أعمالك اليومية ومحاسبة النفس</span>
          </div>
          <div className="w-10 h-10 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 flex items-center justify-center text-light-secondary shrink-0" aria-hidden="true">
            <span className="material-symbols-outlined text-title-md">auto_awesome</span>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Segmented Tab Switcher */}
          <div role="tablist" aria-label="أقسام الأعمال اليومية" className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
            <button type="button" role="tab" aria-selected={tab === 'deeds'} onClick={() => setTab('deeds')} className={tab === 'deeds' ? TAB_ON : TAB_OFF}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
              <span>أعمال اليوم</span>
            </button>
            <button type="button" role="tab" aria-selected={tab === 'muhasaba'} onClick={() => setTab('muhasaba')} className={tab === 'muhasaba' ? TAB_ON : TAB_OFF}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">volunteer_activism</span>
              <span>محاسبة النفس</span>
            </button>
          </div>

          {/* TAB 1: أعمال اليوم */}
          <section role="tabpanel" className={`${tab === 'deeds' ? 'flex' : 'hidden'} flex-col gap-gutter-md`}>
            {/* Summary Card */}
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">أعمال اليوم</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">اليوم: {weekdayAr()} — اضغط على العمل لقراءته</p>
                </div>
                <button type="button" onClick={() => { setChecked({}); writeJSON(DEEDS_KEY, {}); }} className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant hover:text-light-primary font-label text-label-sm shrink-0 transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">refresh</span>
                  <span>تصفير</span>
                </button>
              </div>
              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                <div className="h-full bg-light-primary rounded-full transition-all duration-state-change" style={{ width: pct + '%' }} />
              </div>
            </div>
            {/* Daily Deeds Checklist Card */}
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant overflow-hidden">
              {list.map((item) => {
                const isDone = !!checked[item.id];
                return (
                  <div key={item.id} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <button type="button" onClick={() => toggle(item.id)} aria-pressed={isDone} aria-label={'تحديد ' + item.title} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-state-change ${isDone ? 'bg-light-primary border-light-primary text-light-on-primary' : 'border-light-outline-variant bg-light-surface-container-lowest text-transparent'}`}>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">check</span>
                      </button>
                      <div className="flex flex-col min-w-0">
                        <span className={`font-title text-title-md ${isDone ? 'line-through text-light-on-surface-variant' : 'text-light-on-surface'}`}>{item.title}</span>
                        <span className="font-body text-body-md text-light-on-surface-variant truncate">{item.subtitle}</span>
                      </div>
                    </div>
                    <a href={item.href} aria-label={'قراءة ' + item.title} className="w-10 h-10 rounded-md bg-light-surface-container-low border border-light-outline-variant text-light-primary hover:bg-light-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">menu_book</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>

          {/* TAB 2: محاسبة النفس */}
          <section role="tabpanel" className={`${tab === 'muhasaba' ? 'flex' : 'hidden'} flex-col gap-gutter-md`}>
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-0.5 min-w-0">
                <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">محاسبة النفس اليومية</h2>
                <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token="body-md">«حاسبوا أنفسكم قبل أن تحاسبوا»</p>
              </div>
              <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-primary border border-light-primary/25 font-label text-label-sm tabular-nums shrink-0">
                {toArabicDigits(mDone)} / {toArabicDigits(mItems.length)} ({toArabicDigits(mPct)}٪)
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              {mItems.map((item) => {
                const isDone = !!mChecked[item.id];
                return (
                  <button key={item.id} type="button" onClick={() => mToggle(item.id)} aria-pressed={isDone} className="w-full text-right bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
                    <span className={`w-6 h-6 rounded border-2 flex items-center justify-center shrink-0 transition-colors duration-state-change ${isDone ? 'bg-light-primary border-light-primary text-light-on-primary' : 'border-light-outline bg-light-surface-container-lowest text-transparent'}`}>
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">check</span>
                    </span>
                    <span className={`font-body text-body-lg leading-snug ${isDone ? 'line-through text-light-on-surface-variant' : 'text-light-on-surface'}`}>{item.text}</span>
                  </button>
                );
              })}
            </div>
            <form onSubmit={addItem} className={`${adding ? '' : 'hidden '}bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm`}>
              <label htmlFor="new-muhasaba-input" className="font-label text-label-sm text-light-on-surface-variant">إضافة بند جديد لمحاسبة النفس</label>
              <div className="flex items-center gap-gutter-sm">
                <input ref={input} id="new-muhasaba-input" type="text" placeholder="مثال: قراءة صفحة من التفسير" className="flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                <button type="submit" className="bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded font-label text-label-lg hover:bg-light-primary-container">حفظ</button>
              </div>
            </form>
            <button type="button" onClick={() => setAdding((a) => !a)} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md text-light-primary px-gutter-lg py-gutter-md rounded-lg border border-dashed border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change font-title text-title-md">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
              <span>إضافة عمل</span>
            </button>
          </section>
        </main>
      </div>
    </div>
  );
}
