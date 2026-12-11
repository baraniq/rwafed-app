// منقول حرفيًا من الستيتش: _75/code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { hijri } from '../lib/hijri';
import { settings, useStore, type Mode } from '../lib/store';
import { toArabicDigits } from '../lib/hooks';

export default function Theme() {
  const st = useStore(settings);
  const h = hijri(st.hijriOffset);
  const setMode = (m: Mode) => settings.set({ mode: m });
  void setMode; void toArabicDigits; void h;
  useEffect(() => {
    const offs: Array<() => void> = [];
    const on = (el: Element | null, fn: () => void) => { if (!el) return; el.addEventListener('click', fn); offs.push(() => el.removeEventListener('click', fn)); };
    const mark = (group: NodeListOf<Element>, sel: Element) => group.forEach((g) => { const yes = g === sel; g.setAttribute('aria-checked', String(yes)); (g as HTMLElement).style.outline = yes ? '2px solid currentColor' : ''; (g as HTMLElement).style.outlineOffset = yes ? '2px' : ''; });
    const cur = settings.get();
    // لون المظهر
    const acc = document.querySelectorAll('[data-accent-hex]');
    acc.forEach((b) => { on(b, () => { settings.set({ accent: b.getAttribute('data-accent-hex') || cur.accent, themed: true }); mark(acc, b); }); if (b.getAttribute('data-accent-hex') === settings.get().accent) mark(acc, b); });
    // الزجاج: تشغيل/إيقاف
    const tog = document.getElementById('glass-toggle-btn');
    const paintTog = () => { if (!tog) return; const on2 = settings.get().glassOn; tog.setAttribute('aria-checked', String(on2)); tog.className = tog.className.replace(/bg-dark-primary|bg-dark-surface-container-highest/g, '') + (on2 ? ' bg-dark-primary' : ' bg-dark-surface-container-highest'); tog.style.justifyContent = on2 ? 'flex-end' : 'flex-start'; };
    on(tog, () => { settings.set({ glassOn: !settings.get().glassOn, themed: true }); paintTog(); });
    paintTog();
    // لون الزجاج
    const gl = document.querySelectorAll('[data-glass-rgb]');
    gl.forEach((b) => { on(b, () => { settings.set({ glassRgb: b.getAttribute('data-glass-rgb') || cur.glassRgb, themed: true }); mark(gl, b); }); if (b.getAttribute('data-glass-rgb') === settings.get().glassRgb) mark(gl, b); });
    // كثافة الزجاج
    const al = document.querySelectorAll('[data-alpha]');
    al.forEach((b) => { on(b, () => { settings.set({ glassAlpha: parseFloat(b.getAttribute('data-alpha') || '0.78'), themed: true }); al.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }); if (parseFloat(b.getAttribute('data-alpha') || '0') === settings.get().glassAlpha) al.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
    // زر الحفظ: التغييرات محفوظة فوراً، والزر يؤكد ذلك
    const save = document.getElementById('save-theme-btn'), lbl = document.getElementById('save-theme-label');
    on(save, () => { if (lbl) { const old = lbl.textContent; lbl.textContent = 'تم الحفظ'; setTimeout(() => { lbl.textContent = old; }, 1400); } });
    return () => offs.forEach((f) => f());
  }, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col pb-gutter-xl overflow-x-hidden">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/settings'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى الإعدادات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              الإعدادات · المظهر والعرض
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              لون المظهر
            </h1>
          </div>
        </div>
        <span id={'active-theme-badge'} className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant shrink-0">
          <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
            زمردي
          </span>
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Live Preview Card */}
        <section aria-label={'معاينة حية للون'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            المعاينة الحية
          </h2>
          <div id={'preview-backdrop'} className="rounded-lg p-gutter-lg border border-dark-outline-variant relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #004337 0%, #0F5C4D 60%, #7B5800 100%)' }}>
            <div id={'preview-glass-card'} className="rounded-md p-gutter-lg border border-dark-outline-variant/60 backdrop-blur-md flex flex-col gap-gutter-md transition-all duration-state-change" style={{ backgroundColor: 'rgba(28, 28, 25, 0.82)' }}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs">
                  <span id={'preview-accent-dot'} className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: '#004337' }}>
                  </span>
                  <span id={'preview-title'} className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    صلاة المغرب · النجف الأشرف
                  </span>
                </div>
                <span id={'preview-chip'} className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-dark-primary/15 text-dark-primary border border-dark-primary/40" data-design-text-token={'label-sm'}>
                  متبقي ٢٢ د
                </span>
              </div>
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                  <span id={'preview-subtitle'} className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    اللون: زمردي
                  </span>
                  <span id={'preview-time'} className="font-mono text-mono-sm text-dark-on-surface tabular-nums" data-design-text-token={'mono-sm'}>
                    ٠٥:٢٧ مساءً
                  </span>
                </div>
                <span id={'preview-btn'} className="inline-flex items-center gap-gutter-xs rounded px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary font-label text-label-sm" data-design-text-token={'label-sm'}>
                  <span>
                    التعقيبات
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* Display Mode: الدافئ / الأسود */}
        <section aria-label={'سمة العرض'} className="flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              سمة العرض
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              تُطبَّق تلقائياً على جميع شاشات التطبيق وملحقاته
            </p>
          </div>
          <div id={'mode-grid'} className="grid grid-cols-2 gap-gutter-sm" role={'radiogroup'} aria-label={'اختيار سمة العرض'}>
            <button type={'button'} data-display-mode={'paper'} aria-checked={st.mode === 'paper'} onClick={() => setMode('paper')} className={st.mode === 'paper'
              ? 'mode-opt rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-center gap-gutter-sm transition-colors duration-state-change'
              : 'mode-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change'}>
              <span className={'w-7 h-7 rounded-full border ' + (st.mode === 'paper' ? 'border-dark-primary' : 'border-dark-outline-variant')} style={{ backgroundColor: '#FCF9F4' }}>
              </span>
              <span className={'font-label text-label-sm ' + (st.mode === 'paper' ? 'text-dark-primary' : 'text-dark-on-surface')} data-design-text-token={'label-sm'}>
                دافئ
              </span>
            </button>
            <button type={'button'} data-display-mode={'black'} aria-checked={st.mode === 'black'} onClick={() => setMode('black')} className={st.mode === 'black'
              ? 'mode-opt rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-center gap-gutter-sm transition-colors duration-state-change'
              : 'mode-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change'}>
              <span className={'w-7 h-7 rounded-full border ' + (st.mode === 'black' ? 'border-dark-primary' : 'border-dark-outline-variant')} style={{ backgroundColor: '#0E0E0C' }}>
              </span>
              <span className={'font-label text-label-sm ' + (st.mode === 'black' ? 'text-dark-primary' : 'text-dark-on-surface')} data-design-text-token={'label-sm'}>
                أسود
              </span>
            </button>
          </div>
        </section>
        {/* Section 1: لون المظهر */}
        <section aria-label={'لون المظهر'} className="flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              لون المظهر
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              يُطبَّق على الأزرار والعناوين النشطة ومؤشرات التطبيق
            </p>
          </div>
          <div id={'accent-grid'} className="grid grid-cols-3 gap-gutter-sm" role={'radiogroup'} aria-label={'اختيار لون المظهر'}>
            <button type={'button'} data-accent-name={'زمردي'} data-accent-hex={'#004337'} data-accent-grad={'linear-gradient(135deg, #004337 0%, #0F5C4D 60%, #7B5800 100%)'} aria-checked={'true'} className="accent-opt rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-center gap-gutter-sm transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#004337' }}>
              </span>
              <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                زمردي
              </span>
            </button>
            <button type={'button'} data-accent-name={'لازوردي'} data-accent-hex={'#14487A'} data-accent-grad={'linear-gradient(135deg, #14487A 0%, #2468A2 60%, #7B5800 100%)'} aria-checked={'false'} className="accent-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#14487A' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                لازوردي
              </span>
            </button>
            <button type={'button'} data-accent-name={'ذهبي معتّق'} data-accent-hex={'#7B5800'} data-accent-grad={'linear-gradient(135deg, #7B5800 0%, #9E740B 60%, #004337 100%)'} aria-checked={'false'} className="accent-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#7B5800' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                ذهبي معتّق
              </span>
            </button>
            <button type={'button'} data-accent-name={'عنّابي'} data-accent-hex={'#602B1F'} data-accent-grad={'linear-gradient(135deg, #602B1F 0%, #8A4333 60%, #7B5800 100%)'} aria-checked={'false'} className="accent-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#602B1F' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                عنّابي
              </span>
            </button>
            <button type={'button'} data-accent-name={'زيتوني'} data-accent-hex={'#3F5A36'} data-accent-grad={'linear-gradient(135deg, #3F5A36 0%, #58784D 60%, #7B5800 100%)'} aria-checked={'false'} className="accent-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#3F5A36' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                زيتوني
              </span>
            </button>
            <button type={'button'} data-accent-name={'كحلي ليلي'} data-accent-hex={'#1E293B'} data-accent-grad={'linear-gradient(135deg, #1E293B 0%, #334155 60%, #7B5800 100%)'} aria-checked={'false'} className="accent-opt rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col items-center gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-8 h-8 rounded-full border border-dark-outline-variant" style={{ backgroundColor: '#1E293B' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                كحلي ليلي
              </span>
            </button>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-theme-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-theme-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ لون المظهر
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
