// منقول حرفيًا من الستيتش: _68/code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useRef } from 'react';
import { hijri } from '../lib/hijri';
import { settings, useStore, setPrayerBg, type Mode } from '../lib/store';
import { toArabicDigits } from '../lib/hooks';

export default function Settings() {
  const st = useStore(settings);
  const h = hijri(st.hijriOffset);
  const setMode = (m: Mode) => settings.set({ mode: m });
  void setMode; void toArabicDigits; void h;
  const fileRef = useRef<HTMLInputElement>(null);
  const hasBg = !!(typeof localStorage !== 'undefined' && localStorage.getItem('rw_pc_bg'));
  const onBgRow = () => {
    if (hasBg && window.confirm('إزالة صورة بطاقة الصلاة والعودة إلى التدرج الافتراضي؟')) { setPrayerBg(null); return; }
    fileRef.current?.click();
  };
  const onPickBg = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const img = new Image();
    const url = URL.createObjectURL(f);
    img.onload = () => {
      const max = 720, k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d')?.drawImage(img, 0, 0, c.width, c.height);
      try { setPrayerBg(c.toDataURL('image/jpeg', 0.82)); } catch { window.alert('تعذّر حفظ الصورة'); }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };
  return (
    <>
    <input ref={fileRef} type={'file'} accept={'image/*'} className={'hidden'} onChange={onPickBg} />
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col pb-gutter-xl">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/more'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المزيد
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              الإعدادات
            </h1>
          </div>
        </div>
        <div className="w-10 h-10" aria-hidden={'true'}>
        </div>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* 1. المظهر (سمة العرض) */}
        <section aria-label={'سمة العرض'} className="flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              المظهر
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              اختر سمة العرض المناسبة لعينيك
            </p>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm" role={'group'} aria-label={'سمة العرض'}>
            <button type={'button'} data-theme-option={'paper'} aria-pressed={st.mode === 'paper'} onClick={() => setMode('paper')} className={st.mode === 'paper'
              ? 'rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-center gap-gutter-sm transition-colors duration-state-change'
              : 'rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change'}>
              <span className={'w-6 h-6 rounded-full border ' + (st.mode === 'paper' ? 'border-dark-primary' : 'border-dark-outline-variant')} style={{ backgroundColor: '#FCF9F4' }}>
              </span>
              <span className={'font-label text-label-sm ' + (st.mode === 'paper' ? 'text-dark-primary' : 'text-dark-on-surface')} data-design-text-token={'label-sm'}>
                دافئ
              </span>
            </button>
            <button type={'button'} data-theme-option={'black'} aria-pressed={st.mode === 'black'} onClick={() => setMode('black')} className={st.mode === 'black'
              ? 'rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-center gap-gutter-sm transition-colors duration-state-change'
              : 'rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change'}>
              <span className={'w-6 h-6 rounded-full border ' + (st.mode === 'black' ? 'border-dark-primary' : 'border-dark-outline-variant')} style={{ backgroundColor: '#0E0E0C' }}>
              </span>
              <span className={'font-label text-label-sm ' + (st.mode === 'black' ? 'text-dark-primary' : 'text-dark-on-surface')} data-design-text-token={'label-sm'}>
                أسود
              </span>
            </button>
          </div>
        </section>
        {/* 2. الإشعارات والتنبيهات */}
        <section aria-label={'الإشعارات والتنبيهات'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            الإشعارات والتنبيهات
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/RemindMe'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                التذكيرات اليومية
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                  ٦ مفعّلة
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <a href={'#/s/Notifications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                إشعارات التطبيق
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Notifications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                الوضع الهادئ
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  متوقف
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <a href={'#/s/Notifications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                نغمات الإشعارات
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Notifications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                سجل الإشعارات
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* 3. المواقيت والقبلة */}
        <section aria-label={'المواقيت والقبلة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            المواقيت والقبلة
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/PrayerTimesSystem'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                نظام أوقات الصلاة
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  ثلاثة أوقات
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <a href={'#/s/AdjustPrayerTimes'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  تعديل أوقات الصلاة
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  تقديم أو تأخير بالدقائق لكل صلاة
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/ManualCity'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  اختيار المدينة يدوياً
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  عند تعذّر تحديد الموقع تلقائياً
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/QiblaLocation'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                القبلة وتحديد الموقع
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* 4. المظهر والعرض */}
        <section aria-label={'المظهر والعرض'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            المظهر والعرض
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/settings/theme'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                لون المظهر والزجاج
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                  زمردي
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <button type={'button'} onClick={onBgRow} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  خلفية بطاقة الصلاة
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  صورة من جهازك أو التدرج الافتراضي
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  صورة
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </button>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  وضع الأداء السريع
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  تقليل تأثيرات التمويه لتسريع الشاشات
                </span>
              </div>
              <button type={'button'} role={'switch'} onClick={() => settings.set({ perf: !st.perf })} aria-checked={st.perf} aria-label={'وضع الأداء السريع'} className={st.perf ? "w-12 h-7 rounded-full bg-dark-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change" : "w-12 h-7 rounded-full bg-dark-surface-container-highest border border-dark-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change"}>
                <span className={st.perf ? "w-5 h-5 rounded-full bg-light-on-primary" : "w-5 h-5 rounded-full bg-light-on-surface"}>
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                الاهتزاز عند اللمس
              </span>
              <button type={'button'} role={'switch'} onClick={() => settings.set({ haptics: !st.haptics })} aria-checked={st.haptics} aria-label={'الاهتزاز عند اللمس'} className={st.haptics ? "w-12 h-7 rounded-full bg-dark-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change" : "w-12 h-7 rounded-full bg-dark-surface-container-highest border border-dark-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change"}>
                <span className={st.haptics ? "w-5 h-5 rounded-full bg-light-on-primary" : "w-5 h-5 rounded-full bg-light-on-surface"}>
                </span>
              </button>
            </div>
            <a href={'#/s/AppTour'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  جولة التعريف بالتطبيق
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  استعراض شرح الأقسام من جديد
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* 5. المصحف والتلاوة */}
        <section aria-label={'المصحف والتلاوة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            المصحف والتلاوة
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/MushafRecitation'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                التفسير الافتراضي
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  الأمثل
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <a href={'#/s/MushafRecitation'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                وضع التلاوة
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  استماع فقط
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <a href={'#/s/MushafRecitation'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                الفاصل بين الآيات
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                  ٢ ثانية
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                إبقاء الشاشة مضاءة أثناء القراءة
              </span>
              <button type={'button'} role={'switch'} onClick={() => settings.set({ keepAwake: !st.keepAwake })} aria-checked={st.keepAwake} aria-label={'إبقاء الشاشة مضاءة'} className={st.keepAwake ? "w-12 h-7 rounded-full bg-dark-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change" : "w-12 h-7 rounded-full bg-dark-surface-container-highest border border-dark-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change"}>
                <span className={st.keepAwake ? "w-5 h-5 rounded-full bg-light-on-primary" : "w-5 h-5 rounded-full bg-light-on-surface"}>
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                الاهتزاز عند التنقل في المصحف
              </span>
              <button type={'button'} role={'switch'} onClick={() => settings.set({ mushafHaptics: !st.mushafHaptics })} aria-checked={st.mushafHaptics} aria-label={'الاهتزاز في المصحف'} className={st.mushafHaptics ? "w-12 h-7 rounded-full bg-dark-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change" : "w-12 h-7 rounded-full bg-dark-surface-container-highest border border-dark-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change"}>
                <span className={st.mushafHaptics ? "w-5 h-5 rounded-full bg-light-on-primary" : "w-5 h-5 rounded-full bg-light-on-surface"}>
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* 6. التقويم الهجري */}
        <section aria-label={'التقويم الهجري'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            التقويم الهجري
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/HijriDateAdjust'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  تعديل التاريخ الهجري
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  {h.day} {h.month} {h.year} هـ
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-mono text-mono-sm text-dark-secondary tabular-nums" data-design-text-token={'mono-sm'}>
                  {(st.hijriOffset > 0 ? '+' : st.hijriOffset < 0 ? '−' : '') + toArabicDigits(Math.abs(st.hijriOffset))}
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
          </div>
        </section>
        {/* 7. مجيب والأسئلة الفقهية */}
        <section aria-label={'مجيب والأسئلة الفقهية'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            مجيب والأسئلة الفقهية
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <button type={'button'} id={'open-marja-modal'} className="w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                مرجع التقليد
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span id={'selected-marja-label'} className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  السيد علي الحسيني...
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </button>
            <a href={'#/s/Mujeeb'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                مفتاح الاتصال الخاص
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  مفتاح جمناي
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
          </div>
        </section>
        {/* 8. البيانات والتخزين */}
        <section aria-label={'البيانات والتخزين'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            البيانات والتخزين
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/mine'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  أرشيف أدعيتي
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  الأدعية الأخيرة والأكثر قراءة
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/DataBackup'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  نسخ احتياطي يدوي
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  العلامات، الملاحظات، الختمات، والإعدادات
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/DataBackup'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  النسخ الاحتياطي التلقائي
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  حفظ يومي لبياناتك لآخر ٧ أيام
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/DataBackup'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                استعادة نسخة احتياطية
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/DataBackup'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-error" data-design-text-token={'title-md'}>
                مسح جميع البيانات
              </span>
              <span className="material-symbols-outlined text-dark-error text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* 9. حول التطبيق والدعم */}
        <section aria-label={'حول التطبيق والدعم'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            حول التطبيق والدعم
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  التحقق من التحديثات
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  تحديث مباشر مع الحفاظ على بياناتك
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/ManualCity'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  الدولة والمنطقة
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  تحديد بلدك
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  ما الجديد في هذا الإصدار
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  سجلّ التحديثات والمزايا المضافة
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  تواصل معنا عبر تلجرام
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  @baran_iq · للتواصل والاستفسارات فقط
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  تواصل معنا عبر واتساب
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  @baran_iq · للتواصل والدعم المباشر
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                مشاركة التطبيق
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                سياسة الخصوصية
              </span>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/AboutSupport'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                حول روافد
              </span>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                  الإصدار ٧.١.٠
                </span>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </a>
          </div>
        </section>
      </main>
    </div>
    {/* Marja Selection Modal */}
    <div id={'marja-modal'} className="hidden fixed inset-0 z-50 bg-light-on-surface/40 flex items-end justify-center p-page-margin" role={'dialog'} aria-modal={'true'} aria-labelledby={'marja-modal-title'}>
      <div className="w-full max-w-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 id={'marja-modal-title'} className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              مرجع التقليد
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              يعتمد «مجيب» هذا الاختيار عند الإجابة عن المسائل الفقهية
            </p>
          </div>
          <button type={'button'} id={'close-marja-modal'} aria-label={'إغلاق'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              close
            </span>
          </button>
        </div>
        <div id={'marja-options'} className="flex flex-col divide-y divide-dark-outline-variant border border-dark-outline-variant rounded-md" role={'radiogroup'} aria-label={'قائمة المراجع'}>
          <button type={'button'} data-marja-name={'السيد علي الحسيني السيستاني'} data-marja-short={'السيد علي الحسيني...'} aria-checked={'true'} className="marja-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
            <span className="font-title text-title-md text-dark-primary" data-design-text-token={'title-md'}>
              السيد علي الحسيني السيستاني
            </span>
            <span className="material-symbols-outlined text-dark-primary text-title-md shrink-0" aria-hidden={'true'}>
              check_circle
            </span>
          </button>
          <button type={'button'} data-marja-name={'السيد علي الحسيني الخامنئي'} data-marja-short={'السيد علي الخامنئي'} aria-checked={'false'} className="marja-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change">
            <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              السيد علي الحسيني الخامنئي
            </span>
            <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0 hidden" aria-hidden={'true'}>
              check_circle
            </span>
          </button>
          <button type={'button'} data-marja-name={'الشيخ محمد إسحاق الفياض'} data-marja-short={'الشيخ الفياض'} aria-checked={'false'} className="marja-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change">
            <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              الشيخ محمد إسحاق الفياض
            </span>
            <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0 hidden" aria-hidden={'true'}>
              check_circle
            </span>
          </button>
          <button type={'button'} data-marja-name={'الشيخ بشير حسين النجفي'} data-marja-short={'الشيخ بشير النجفي'} aria-checked={'false'} className="marja-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change">
            <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              الشيخ بشير حسين النجفي
            </span>
            <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0 hidden" aria-hidden={'true'}>
              check_circle
            </span>
          </button>
          <button type={'button'} data-marja-name={'السيد صادق الحسيني الشيرازي'} data-marja-short={'السيد صادق الشيرازي'} aria-checked={'false'} className="marja-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change">
            <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              السيد صادق الحسيني الشيرازي
            </span>
            <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0 hidden" aria-hidden={'true'}>
              check_circle
            </span>
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
