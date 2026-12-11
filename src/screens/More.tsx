// منقول حرفيًا من الستيتش: _67/code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { hijri } from '../lib/hijri';
import { settings, useStore, type Mode } from '../lib/store';
import { toArabicDigits } from '../lib/hooks';

export default function More() {
  const st = useStore(settings);
  const h = hijri(st.hijriOffset);
  const setMode = (m: Mode) => settings.set({ mode: m });
  void setMode; void toArabicDigits; void h;
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-36">
      {/* Top Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-dark-secondary tabular-nums" data-design-text-token={'label-sm'}>
            {h.day} {h.month} {h.year} هـ
          </span>
          <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
            المزيد
          </h1>
        </div>
        {/* COMPONENT: button-with-icon */}
        <button data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'button'} className="inline-flex items-center justify-center gap-gutter-xs bg-dark-surface-container-low/75 backdrop-blur-md text-dark-primary px-gutter-md py-gutter-sm rounded border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change">
          <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
            tune
          </span>
          <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
            تخصيص
          </span>
        </button>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Section 1: العبادة */}
        <section aria-label={'العبادة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            العبادة
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/prayer'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    schedule
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الصلاة
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    المواقيت والأذان والقبلة والتعقيب
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    auto_stories
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الأدعية والزيارات
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    الصحف والأدعية والزيارات والمناجاة
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/raghib'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    translate
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    مفردات القرآن والزيارات
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    معاني الألفاظ عند الراغب الأصفهاني
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/deeds'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    event_available
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    أعمال اليوم
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    الأعمال اليومية ومحاسبة النفس
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/HijriCalendar'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    calendar_month
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    التقويم الهجري
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    المناسبات وأعمال الأيام
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Istikhara'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    auto_awesome
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الاستخارة
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    استخارة القرآن بالصفحات
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/GroupKhatma'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    groups
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الختمات الجماعية
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    شارك في ختم القرآن مع المؤمنين
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Calculators'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    calculate
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الحاسبات
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    القضاء والمواريث والخمس
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* Section 2: القرآن والعلم */}
        <section aria-label={'القرآن والعلم'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            القرآن والعلم
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/MyLibrary'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    folder_special
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    مكتبتي
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    الملاحظات والمحفوظات وكتبي (PDF)
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/TajweedLessons'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    graphic_eq
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    دروس التجويد
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    ثلاثة وعشرون درساً تفاعلياً مع اختبارات
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/FiqhRisalah'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    balance
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الرسائل الفقهية
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    رسائل ٢٤ مرجعاً – بحث دون إنترنت
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/FiqhGlossary'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    menu_book
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    المصطلحات
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    قاموس المصطلحات الفقهية والأصولية
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/NahjAlBalagha'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    import_contacts
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    نهج البلاغة
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    الخطب والكتب والحكم – بحث دون إنترنت
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/HadithChecker'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    verified_user
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    كاشف الحديث
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    تحقّق من حال الحديث
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/JamiAlAhadith'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    library_books
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    جامع أحاديث الشيعة
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    موسوعة البروجردي مرتّبة على الأبواب – بحث دون إنترنت
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/RemindMe'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    notifications_active
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    ذكّرني
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    آية كل يوم كختمة أو عشوائية، وحديث من النهج أو جامع الأحاديث
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Mujeeb'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    forum
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    مجيب
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    الباحث في التفاسير والفتاوى بمفتاح Gemini المجاني
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* Section 3: المنشورات */}
        <section aria-label={'المنشورات'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              المنشورات
            </h2>
            <span className="font-label text-label-sm text-dark-secondary bg-dark-surface-container/75 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant/60" data-design-text-token={'label-sm'}>
              جديد
            </span>
          </div>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#/s/Publications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    article
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    منشورات إدارة روافد
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    منشورات مصنّفة حسب الموضوع مع البحث الفوري
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Publications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    menu_book
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    إصدارات قرآنية وتفسيرية
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    دراسات ومقالات في علوم القرآن والتدبّر
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/s/Publications'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    campaign
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    نشرات المناسبات والأيام
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    ملفات ومطويات إحياء المناسبات الإسلامية
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* Section 4: التطبيق */}
        <section aria-label={'التطبيق'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            التطبيق
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <a href={'#font-size'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    format_size
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الخط وحجم النص
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    لجميع الأقسام – بمقاس واحد متناسق
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
            <a href={'#/settings'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    tune
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                    الإعدادات
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                    التنبيهات والمواقيت والمصحف والتواصل
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
      </main>
      {/* Fixed Bottom Dock: Mini Player + 4-Tab Navigation */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto bg-dark-surface-container-low/75 backdrop-blur-md border-t border-dark-outline-variant/60">
        {/* 4-Tab Bottom Navigation */}
        <nav aria-label={'التنقل الرئيسي'} className="grid grid-cols-4 px-gutter-sm py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md">
          <a href={'#/'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-on-surface-variant hover:text-dark-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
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
          <a href={'#/more'} aria-current={'page'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-dark-primary">
            <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
              grid_view
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              المزيد
            </span>
          </a>
        </nav>
      </div>
    </div>
    </>
  );
}
