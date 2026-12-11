// منقول حرفيًا من الستيتش: _66/code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect, useRef, useState } from 'react';
import { getSections, normalize, getSection } from '../lib/data';
import { gregorian, hijri } from '../lib/hijri';
import { toArabicDigits, useAsync } from '../lib/hooks';
import { library, settings, useStore } from '../lib/store';
import { prayerTimes, nextPrayer, hm, ampm, countdown, SHIA_NAME, PRAYER_AR, type PrayerKey } from '../lib/prayer';
import { prayerPrefs } from '../lib/store';

const SLOTS: [PrayerKey, string][] = [['fajr', 'الفجر'], ['sunrise', 'الشروق'], ['dhuhr', 'الظهرين'], ['maghrib', 'العشاءين']];
import { go } from '../lib/router';
import { loadHC } from '../stitch/hadithData';
import { weekActs, weekPanelHtml, COL as WKCOL } from '../lib/weekActs';

// المنقول من روافد ك: الأعمال المأثورة؛ تُطابق بعنوانها مع اليوم والشهر الهجريين (مثل «الليلة 1 - رجب»)
const MONTHS: Record<string, string> = { 'محرم': 'محرم', 'صفر': 'صفر', 'ربيع الأول': 'ربيع الأول', 'ربيع الآخر': 'ربيع الثاني', 'جمادى الأولى': 'جمادى الأول', 'جمادى الآخرة': 'جمادى الثاني', 'رجب': 'رجب', 'شعبان': 'شعبان', 'رمضان': 'رمضان', 'شوال': 'شوال', 'ذو القعدة': 'ذي القعدة', 'ذو الحجة': 'ذي الحجة' };
const latin = (a: string) => a.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export default function Home() {
  const st = useStore(settings);
  const lib = useStore(library);
  const h = hijri(st.hijriOffset);
  // مواقيت الصلاة (نظام الثلاثة أوقات في بطاقة الستيتش) والعدّ التنازلي
  useStore(prayerPrefs);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(i); }, []);
  const times = prayerTimes(new Date(now));
  const next = nextPrayer(new Date(now));
  const nextName = SHIA_NAME[next.key] || PRAYER_AR[next.key];
  const progress = Math.min(100, Math.max(0, ((now - next.prev.getTime()) / (next.at.getTime() - next.prev.getTime())) * 100));
  const activeSlot = next.key === 'asr' ? 'dhuhr' : next.key === 'isha' ? 'maghrib' : next.key;
  const { data: sections } = useAsync(getSections, []);
  const [qaOpen, setQaOpen] = useState(false);
  const [wkOpen, setWkOpen] = useState(false);
  const [hd, setHd] = useState<any>(null);
  useEffect(() => { loadHC().then(() => { const L = ((window as any).__rwHC || []).filter((x: any) => x.f.length > 60 && x.f.length < 1600); if (!L.length) return; const D = new Date(); setHd(L[(D.getFullYear() * 372 + D.getMonth() * 31 + D.getDate()) % L.length]); }); }, []);
  const wk = weekActs(new Date());
  const track = useRef<HTMLDivElement>(null);
  const [card, setCard] = useState(0);
  const month = MONTHS[h.month] || h.month;
  const day = latin(h.day);
  // أعمال الليلة واليوم: عناوين الأعمال التي تذكر هذا اليوم من الشهر، ثم أعمال الشهر العامة
  const { data: amalData } = useAsync(() => getSection('amal'), []);
  const amal: [string, string][] = (amalData || []).map((d) => [d.id, d.title]);
  const amalToday = amal.filter(([, t]) => normalize(t).includes(normalize(month)) && new RegExp('(^|\\D)' + day + '(\\D|$)').test(t.split('-')[0]));
  const amalMonth = amal.filter(([, t]) => normalize(t).includes(normalize(month)) && !amalToday.some((x) => x[1] === t));
  // تقدّم أعمال اليوم من الشاشة 27
  const deedsDone = (() => { try { return Object.values(JSON.parse(localStorage.getItem('rawafed_daily_deeds_checked') || '{}')).filter(Boolean).length; } catch { return 0; } })();
  const last = lib.recent[0];
  const lastSection = last && (last.section === 'mine' ? 'أدعيتي' : sections?.find((x) => x.key === last.section)?.title);
  const scrollTo = (i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    if (!el || !track.current) return;
    const k = Math.max(0, Math.min(5, i));
    setCard(k);
    track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft - (track.current.clientWidth - el.clientWidth), behavior: 'smooth' });
  };
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-dark-background flex flex-col justify-between pb-24">
      {/* Top Search & Theme Header */}
      <header className="px-page-margin pt-gutter-md pb-gutter-sm flex items-center gap-gutter-sm bg-dark-surface/75 backdrop-blur-md sticky top-0 z-10 border-b border-dark-outline-variant">
        <div className="relative flex-1 flex items-center">
          <span className="material-symbols-outlined text-title-md text-dark-on-surface-variant absolute right-3 pointer-events-none" aria-hidden={'true'}>
            search
          </span>
          <input type={'search'} onKeyDown={(e) => { if (e.key === 'Enter') go('search?q=' + encodeURIComponent((e.target as HTMLInputElement).value)); }} aria-label={'البحث في القرآن والتفاسير والأدعية والرسائل'} placeholder={'ابحث في القرآن والتفاسير والأدعية...'} className="w-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-full pr-10 pl-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary" />
        </div>
        <button type={'button'} onClick={() => settings.set({ mode: st.mode === 'black' ? 'paper' : 'black' })} aria-label={'تبديل المظهر'} className="w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 text-dark-secondary flex items-center justify-center shrink-0 hover:bg-dark-surface-container">
          <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
            wb_sunny
          </span>
        </button>
      </header>
      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-lg">
        {/* Prayer Times Hero Card (Tall Full-Image Layout) */}
        <section aria-label={'مواقيت الصلاة'} className="relative min-h-[420px] bg-dark-surface-container-lowest text-dark-on-surface rounded-lg overflow-hidden border border-dark-outline-variant flex flex-col justify-between" style={{ background: 'linear-gradient(160deg,#705A46 0%,#4E3B2B 55%,#2A1D12 100%)' }}>
          <img onError={(e) => { e.currentTarget.style.display = "none"; }} src={(typeof localStorage !== 'undefined' && localStorage.getItem('rw_pc_bg')) || 'https://lh3.googleusercontent.com/aida/ALJJyrA4IjqcXm_9lzisga7s6478lj56xcDso3C6voym1ta7ItxhxenNzF7Db9_GECNa98KgUsPtTAlf2NtZeMSw0NQRqN0SZcZJ2yJUwjAvj3ca_FzB9AZRU8fJo6EaLRFIIZrmnsJT6RmEJH_r4mUl5Avak9O6cD8ffpCNn3ClkuimsVp-ur31T1GjKmw1E7ly8HsQ0YzWeBUP3LjfOsIwENoSc2cQLp0nMBinGpkbESHMQbxeWtQOyB1jxHYu'} alt={'خلفية بطاقة الصلاة'} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(54,39,27,0.78) 0%, rgba(54,39,27,0.05) 32%, rgba(54,39,27,0.05) 60%, rgba(54,39,27,0.88) 100%)' }}>
          </div>
          {/* Top Compact Bar: Dates & Next Prayer */}
          <div className="relative z-10 p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-dark-on-surface tabular-nums" data-design-text-token={'title-md'}>
                {h.day} {h.month}
              </span>
              <span className="font-label text-label-sm text-dark-on-primary-container tabular-nums" data-design-text-token={'label-sm'}>
                {gregorian()}
              </span>
            </div>
            <div className="rounded-full bg-dark-surface-container-lowest/90 border border-light-on-primary-container/40 px-gutter-md py-gutter-xs flex items-center gap-gutter-xs shrink-0">
              <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                {nextName}
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                {hm(next.at)}
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                {ampm(next.at)}
              </span>
            </div>
          </div>
          {/* Open Center Spacer to Showcase Full Image */}
          <div className="relative z-10 flex-1 min-h-[210px]" aria-hidden={'true'}>
          </div>
          {/* Bottom Compact Dock: Countdown & Daily Strip */}
          <div className="relative z-10 p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm bg-dark-surface-container-lowest/85 border border-light-on-primary-container/30 rounded-md px-gutter-md py-gutter-xs">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                  المتبقّي لل{nextName.replace(/^ال/, '')}
                </span>
                <div className="w-16 h-1.5 bg-dark-primary-container rounded-full overflow-hidden">
                  <div className="h-full bg-dark-secondary-container rounded-full" style={{ width: progress + '%' }}>
                  </div>
                </div>
              </div>
              <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                {countdown(next.at.getTime() - now)}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-gutter-xs bg-dark-surface-container-low/95 text-dark-on-surface rounded-md p-1.5">
              {SLOTS.map(([k, label]) => k === activeSlot ? (
              <div key={k} className="bg-dark-primary text-dark-on-primary rounded py-gutter-xs px-1 flex flex-col items-center text-center">
                <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                  {label}
                </span>
                <span className="font-label text-label-sm tabular-nums" data-design-text-token={'label-sm'}>
                  {hm(times[k])}
                </span>
              </div>
              ) : (
              <div key={k} className="py-gutter-xs px-1 flex flex-col items-center text-center">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  {label}
                </span>
                <span className="font-label text-label-sm text-dark-on-surface tabular-nums" data-design-text-token={'label-sm'}>
                  {hm(times[k])}
                </span>
              </div>
              ))}
            </div>
          </div>
        </section>
        {/* Daily Animated Cards Carousel (أعمال اليوم والبطائق المتحركة) */}
        <section aria-label={'أعمال اليوم والبطائق المتحركة'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              أعمال اليوم
            </h2>
            <div className="flex items-center gap-1.5">
              <button id={'daily-prev-btn'} type={'button'} onClick={() => scrollTo(card - 1)} aria-label={'البطاقة السابقة'} className="w-7 h-7 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 text-dark-on-surface-variant flex items-center justify-center hover:bg-dark-surface-container">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  chevron_right
                </span>
              </button>
              <button id={'daily-next-btn'} type={'button'} onClick={() => scrollTo(card + 1)} aria-label={'البطاقة التالية'} className="w-7 h-7 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 text-dark-on-surface-variant flex items-center justify-center hover:bg-dark-surface-container">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </button>
            </div>
          </div>
          <div ref={track} id={'daily-cards-track'} className="flex gap-gutter-sm overflow-x-auto snap-x snap-mandatory pb-1 scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {/* 1. أعمال اليوم */}
            <article data-daily-card={'0'} className="w-[86%] shrink-0 snap-start bg-dark-secondary-container text-dark-on-secondary-container rounded-md p-gutter-md border border-accent flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-surface-container-low/75 backdrop-blur-md text-dark-secondary px-2 py-0.5 rounded-full font-label text-label-sm border border-accent" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      event_available
                    </span>
                    أعمال اليوم
                  </span>
                  <span className="font-label text-label-sm text-dark-on-secondary-container" data-design-text-token={'label-sm'}>
                    من مفاتيح الجنان
                  </span>
                </div>
                <p className="font-title text-title-md text-dark-on-secondary-container mt-1" data-design-text-token={'title-md'}>
                  أعمال الليلة واليوم المباركة
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {amalToday.map(([id, t]) => (
                  <a key={id} href={'#/read/amal/' + id} className="inline-flex items-center bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm hover:bg-dark-surface-container">
                    <span data-design-text-token={'label-sm'}>{t.trim()}</span>
                  </a>
                ))}
                <a href={amalMonth[0] ? '#/read/amal/' + amalMonth[0][0] : '#/duas'} className="inline-flex items-center bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm hover:bg-dark-surface-container">
                  <span data-design-text-token={'label-sm'}>
                    أعمال الشهر ({toArabicDigits(amalMonth.length)})
                  </span>
                </a>
              </div>
            </article>
            {/* 2. مناسبة اليوم */}
            <article data-daily-card={'1'} className="w-[86%] shrink-0 snap-start bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface rounded-md p-gutter-md border border-dark-outline-variant/60 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-surface-variant text-dark-primary px-2 py-0.5 rounded-full font-label text-label-sm" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      celebration
                    </span>
                    مناسبة اليوم
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                    {h.day} {h.month}
                  </span>
                </div>
                <p className="font-title text-title-md text-dark-on-surface mt-1" data-design-text-token={'title-md'}>
                  {amalToday[0] ? amalToday[0][1].trim() : h.day + ' ' + h.month + ' ' + h.year + ' هـ'}
                </p>
                <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  {amalToday.length ? 'من الأعمال المأثورة لهذا اليوم' : 'لا توجد أعمال مأثورة خاصة بهذا اليوم في البيانات'}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <a href={'#/s/HijriCalendar'} className="inline-flex items-center gap-1 font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                  <span>
                    التقويم والمناسبات
                  </span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    chevron_left
                  </span>
                </a>
              </div>
            </article>
            {/* 3. حديث اليوم وصحته */}
            <article data-daily-card={'2'} className="w-[86%] shrink-0 snap-start bg-dark-primary text-dark-on-primary rounded-md p-gutter-md border border-dark-outline-variant flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-primary-container text-dark-on-primary-container px-2 py-0.5 rounded-full font-label text-label-sm border border-light-on-primary-container" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      format_quote
                    </span>
                    حديث اليوم
                  </span>
                  <span className="inline-flex items-center gap-1 bg-dark-secondary-container text-dark-on-secondary-container px-2 py-0.5 rounded-full font-label text-label-sm" data-design-text-token={'label-sm'}>
                    صحيح السند
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-primary mt-1 leading-relaxed" data-design-text-token={'body-md'}>
                  قال الإمام الصادق (ع): «صِلَةُ الرَّحِمِ تُزَكِّي الأَعْمَالَ وَتُنْمِي الأَمْوَالَ وَتَدْفَعُ البَلْوَى».
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                  الكافي • ج ٢ ص ١٥٠
                </span>
                <a href={'#/s/HadithChecker'} className="font-label text-label-sm text-dark-on-primary underline" data-design-text-token={'label-sm'}>
                  التخريج
                </a>
              </div>
            </article>
            {/* 4. سؤال ديني */}
            <article data-daily-card={'3'} className="w-[86%] shrink-0 snap-start bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface rounded-md p-gutter-md border border-dark-outline-variant/60 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-surface-variant text-dark-primary px-2 py-0.5 rounded-full font-label text-label-sm" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      help
                    </span>
                    حديث اليوم
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                    {hd ? hd.v : ""}
                  </span>
                </div>
                <p className="font-title text-title-md text-dark-on-surface mt-1" data-design-text-token={'title-md'}>
                  {hd ? hd.q.slice(0, 170) : "جارٍ تحميل تحقيق اليوم…"}
                </p>
                <p id={'daily-qa-answer'} className={(qaOpen ? '' : 'hidden ') + "font-body text-body-md text-dark-primary bg-dark-surface-container/75 backdrop-blur-sm rounded p-gutter-sm border border-dark-outline-variant/60"} data-design-text-token={'body-md'}>
                  {hd ? hd.f.slice(0, 260) + (hd.f.length > 260 ? " …" : "") : ""}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <button id={'daily-qa-toggle'} type={'button'} aria-expanded={qaOpen} onClick={() => setQaOpen((o) => !o)} className="inline-flex items-center gap-1 bg-dark-primary text-dark-on-primary px-gutter-md py-gutter-xs rounded-full font-label text-label-sm hover:bg-dark-primary-container">
                  <span id={'daily-qa-label'} data-design-text-token={'label-sm'}>
                    {qaOpen ? 'إخفاء الإجابة' : 'إظهار الإجابة'}
                  </span>
                </button>
                <a href={"#/s/HadithChecker"} className="font-label text-label-sm text-dark-on-surface-variant hover:text-dark-primary" data-design-text-token={'label-sm'}>
                  التحقيق كاملاً
                </a>
              </div>
            </article>
            {/* 5. سنن اليوم */}
            <article data-daily-card={'4'} onClick={() => setWkOpen(true)} role={'button'} className="w-[86%] shrink-0 snap-start cursor-pointer bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface rounded-md p-gutter-md border border-dark-outline-variant/60 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-surface-variant text-dark-primary px-2 py-0.5 rounded-full font-label text-label-sm" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      wb_twilight
                    </span>
                    سنن اليوم
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                    {wk.day}{wk.hd ? ' · ' + toArabicDigits(wk.hd) + ' من الشهر' : ''}
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface mt-1" data-design-text-token={'body-md'}>
                  {'السفر: ' + (wk.travel.v > 0 ? 'جيد' : 'مع الصدقة') + ' · الشعر: ' + (wk.hair.v > 0 ? 'يصلح' : 'لا يصلح') + ' · الثياب: ' + (wk.cloth.v > 0 ? 'يصلح' : 'لا يصلح')}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {([['قص الأظافر', wk.nails], ['الحجامة', wk.cup]] as [string, { v: number }][]).concat(wk.nura.v < 0 ? [['النورة', wk.nura]] : []).concat(wk.ghusl.v > 0 ? [['الغسل', wk.ghusl]] : []).map(([n, x]) => (
                  <span key={n} style={{ background: (WKCOL as Record<number, string>)[x.v] }} className="text-white px-2.5 py-0.5 rounded-full font-label text-label-sm">
                    {n + ': ' + (x.v > 0 ? 'مستحب' : x.v < 0 ? (n === 'النورة' ? 'مكروهة' : 'غير مناسب') : 'مباح')}
                  </span>
                ))}
              </div>
            </article>
            {/* 6. أعمالي */}
            <article data-daily-card={'5'} className="w-[86%] shrink-0 snap-start bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface rounded-md p-gutter-md border border-dark-outline-variant/60 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-1 bg-dark-surface-variant text-dark-primary px-2 py-0.5 rounded-full font-label text-label-sm" data-design-text-token={'label-sm'}>
                    <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                      checklist
                    </span>
                    أعمالي
                  </span>
                  <span className="font-label text-label-sm text-dark-primary tabular-nums" data-design-text-token={'label-sm'}>
                    {toArabicDigits(deedsDone)} من ٧ مكتمل
                  </span>
                </div>
                <p className="font-title text-title-md text-dark-on-surface mt-1" data-design-text-token={'title-md'}>
                  وردك اليومي ومحاسبة النفس
                </p>
                <div className="w-full h-1.5 bg-dark-surface-container-high rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-dark-primary rounded-full" style={{ width: Math.round((deedsDone / 7) * 100) + '%' }}>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  {deedsDone >= 7 ? 'أتممت أعمال اليوم' : 'المتبقي: ' + toArabicDigits(7 - deedsDone) + ' من أعمال اليوم'}
                </span>
                <a href={'#/deeds'} className="font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                  متابعة
                </a>
              </div>
            </article>
          </div>
          {/* Carousel Dot Indicators */}
          <div id={'daily-dots'} className="flex items-center justify-center gap-1.5" aria-label={'مؤشرات البطاقات'}>
            <button type={'button'} data-dot={'0'} onClick={() => scrollTo(0)} aria-label={'أعمال اليوم'} className={(card === 0 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
            <button type={'button'} data-dot={'1'} onClick={() => scrollTo(1)} aria-label={'مناسبة اليوم'} className={(card === 1 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
            <button type={'button'} data-dot={'2'} onClick={() => scrollTo(2)} aria-label={'حديث اليوم'} className={(card === 2 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
            <button type={'button'} data-dot={'3'} onClick={() => scrollTo(3)} aria-label={'سؤال ديني'} className={(card === 3 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
            <button type={'button'} data-dot={'4'} onClick={() => scrollTo(4)} aria-label={'سنن اليوم'} className={(card === 4 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
            <button type={'button'} data-dot={'5'} onClick={() => scrollTo(5)} aria-label={'أعمالي'} className={(card === 5 ? 'w-5 h-1.5 rounded-full bg-dark-primary' : 'w-1.5 h-1.5 rounded-full bg-light-outline-variant') + ' transition-all'}>
            </button>
          </div>
        </section>
        {/* Continue Reading Banner (تابع القراءة) */}
        <a href={last ? '#/read/' + last.section + '/' + last.id : '#/duas'} className={(last ? '' : 'hidden ') + "bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container"}>
          <div className="flex items-center gap-gutter-md min-w-0">
            <div className="w-12 h-14 rounded bg-dark-primary text-dark-on-primary border border-accent flex flex-col items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                menu_book
              </span>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                تابع القراءة
              </span>
              <span className="font-headline text-headline-md text-dark-on-surface tabular-nums" data-design-text-token={'headline-md'}>
                {last?.title}
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                {lastSection}
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-title-md text-dark-on-surface-variant shrink-0" aria-hidden={'true'}>
            chevron_left
          </span>
        </a>
        {/* Your Sections Grid (أقسامك + تخصيص) */}
        <section aria-label={'أقسامك'} className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              أقسامك
            </h2>
            <button id={'customize-btn'} type={'button'} aria-pressed={'false'} className="inline-flex items-center gap-gutter-xs bg-dark-surface-container-low/75 backdrop-blur-md text-dark-primary px-gutter-md py-gutter-xs rounded-full border border-dark-outline-variant/60 hover:bg-dark-surface-container">
              <span id={'customize-label'} className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                تخصيص
              </span>
            </button>
          </div>
          <div id={'sections-grid'} className="grid grid-cols-2 gap-gutter-sm items-stretch">
            {/* 1. الصلاة */}
            <a href={'#/s/Prayer'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  schedule
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  الصلاة
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  المواقيت والأذان
                </span>
              </div>
            </a>
            {/* 2. مكتبتي */}
            <a href={'#/s/MyLibrary'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  folder
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  مكتبتي
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  ملاحظات وكتب ومحفوظات
                </span>
              </div>
            </a>
            {/* 3. التقويم الهجري */}
            <a href={'#/s/HijriCalendar'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  calendar_month
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  التقويم الهجري
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  المناسبات والأعمال
                </span>
              </div>
            </a>
            {/* 4. أعمال اليوم */}
            <a href={'#/duas'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  fact_check
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  أعمال اليوم
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  ومحاسبة النفس
                </span>
              </div>
            </a>
            {/* 5. الاستخارة */}
            <a href={'#/s/Istikhara'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  auto_awesome
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  الاستخارة
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  بالقرآن
                </span>
              </div>
            </a>
            {/* 6. مجيب */}
            <a href={'#/s/Mujeeb'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chat_bubble_outline
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  مجيب
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  الباحث الذكي
                </span>
              </div>
            </a>
            {/* 7. جامع أحاديث الشيعة */}
            <a href={'#/s/JamiAlAhadith'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  library_books
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  جامع أحاديث الشيعة
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  للبروجردي
                </span>
              </div>
            </a>
            {/* 8. دروس التجويد */}
            <a href={'#/s/TajweedLessons'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  graphic_eq
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  دروس التجويد
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  دروس واختبارات
                </span>
              </div>
            </a>
            {/* 9. المنشورات */}
            <a href={'#/s/Publications'} className="h-full bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-md flex items-center gap-gutter-sm hover:bg-dark-surface-container">
              <div className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  article
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  المنشورات
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  منشورات القناة مصنّفة
                </span>
              </div>
            </a>
            {/* 10. أضف قسماً */}
            <a href={'#/more'} className="h-full bg-dark-surface-container/75 backdrop-blur-sm border border-dashed border-dark-outline rounded-md p-gutter-md flex items-center gap-gutter-sm text-right hover:bg-dark-surface-container-high">
              <div className="w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-primary border border-dark-outline-variant/60 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  add
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  أضف قسماً
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  اختر ما تحتاجه دون حدّ
                </span>
              </div>
            </a>
          </div>
        </section>
      </main>
      {/* Fixed 4-Tab Bottom Navigation */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto bg-dark-surface-container-low/75 backdrop-blur-md border-t border-dark-outline-variant/60">
        <nav aria-label={'التنقل الرئيسي'} className="grid grid-cols-4 px-gutter-sm py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md">
          <a href={'#/'} aria-current={'page'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-primary">
            <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
              home
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الرئيسية
            </span>
          </a>
          <a href={'#/mushaf'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-on-surface-variant hover:text-dark-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              menu_book
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              المصحف
            </span>
          </a>
          <a href={'#/duas'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-on-surface-variant hover:text-dark-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              auto_stories
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الأدعية
            </span>
          </a>
          <a href={'#/more'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-on-surface-variant hover:text-dark-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              grid_view
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              المزيد
            </span>
          </a>
        </nav>
      </div>
    </div>
    {wkOpen && (
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={() => setWkOpen(false)}>
        <style>{'.wk-c{margin:8px 0;padding:11px 13px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-inline-start:4px solid var(--c)}.wk-c.now{outline:2px solid var(--c)}.wk-h{display:flex;justify-content:space-between;gap:8px;font-size:14px}.wk-h i{font-style:normal;font-size:11.5px;padding:2px 9px;border-radius:99px;color:#fff;background:var(--c)}.wk-c p{margin:6px 0 0;font-size:13.5px;line-height:1.95}.wk-how{font-size:12px;opacity:.75}.wk-sm{font-size:12px;opacity:.75;margin:6px 2px}.wk-body h4{margin:14px 0 4px;font-weight:700}'}</style>
        <div className="w-full max-w-md max-h-[85vh] overflow-y-auto bg-dark-surface text-dark-on-surface rounded-t-lg p-gutter-md" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between mb-2">
            <b className="font-title text-title-md">سنن اليوم والأسبوع</b>
            <button type={'button'} aria-label={'إغلاق'} onClick={() => setWkOpen(false)} className="material-symbols-outlined text-title-md">close</button>
          </div>
          <div className="wk-body" dangerouslySetInnerHTML={{ __html: weekPanelHtml() }} />
        </div>
      </div>
    )}
    </>
  );
}
