import { useEffect } from 'react';
import { runPublications } from '../../stitch/publications';
// منقول حرفيًا من الستيتش: _73\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
export default function Publications() {
  useEffect(runPublications, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-20">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/more'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              إدارة روافد
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              المنشورات
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          {/* COMPONENT: button-icon */}
          <button data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} type={'button'} aria-label={'تحديث قائمة المنشورات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-primary border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              refresh
            </span>
          </button>
          {/* COMPONENT: button-with-icon */}
          <a href={'#/s/AdminPublish'} data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} className="inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              edit_square
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              حساب المشرف
            </span>
          </a>
        </div>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg flex-1">
        {/* Search Input */}
        <div className="relative">
          <label htmlFor={'publications-search'} className="sr-only">
            ابحث في المنشورات
          </label>
          <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md absolute right-gutter-md top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden={'true'}>
            search
          </span>
          <input id={'publications-search'} type={'search'} placeholder={'ابحث في المنشورات والموضوعات...'} className="w-full rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 pr-10 pl-gutter-md py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
        </div>
        {/* Topic Filter Chips */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs" role={'group'} aria-label={'تصنيف المنشورات'}>
          {/* COMPONENT: chip-filter-selected */}
          <button data-component-id={'chip-filter-selected'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'true'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary border border-dark-primary shrink-0 transition-colors duration-state-change ease-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الكل
            </span>
          </button>
          {/* COMPONENT: chip-action */}
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change ease-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              إدارة روافد
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change ease-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              قرآنيات
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change ease-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              مناسبات
            </span>
          </button>
        </div>
        {/* Publications Feed */}
        <section aria-label={'أحدث المنشورات'} className="flex flex-col gap-gutter-md">
          {/* COMPONENT: card-elevated */}
          <article data-component-id={'card-elevated'} data-component-type={'card'} data-component-variant={'elevated'} className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary bg-dark-surface-variant px-gutter-sm py-gutter-xs rounded-full" data-design-text-token={'label-sm'}>
                إدارة روافد
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                1448/06/17
              </span>
            </header>
            <h2 className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              برنامج إحياء ليالي جمادى الآخرة والتدبّر القرآني
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              دليل مختصر لأعمال الليالي المباركة مع جدول التلاوة اليومية والأدعية المأثورة من مفاتيح الجنان.
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">
              <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                وقت القراءة: ٤ دقائق
              </span>
              <a href={'#post-1'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                <span>
                  اقرأ المنشور
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </footer>
          </article>
          {/* Post 2 */}
          <article data-component-id={'card-elevated'} data-component-type={'card'} data-component-variant={'elevated'} className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-secondary bg-dark-surface-container/75 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant/60" data-design-text-token={'label-sm'}>
                قرآنيات
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                1448/06/14
              </span>
            </header>
            <h2 className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              إضاءات في مخارج الحروف والوقف والابتداء
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              خلاصة تطبيقية للباحثين عن إتقان التلاوة وفق القواعد المعتمدة في دروس التجويد التفاعلية.
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">
              <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                وقت القراءة: ٦ دقائق
              </span>
              <a href={'#post-2'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                <span>
                  اقرأ المنشور
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </footer>
          </article>
          {/* Post 3 */}
          <article data-component-id={'card-elevated'} data-component-type={'card'} data-component-variant={'elevated'} className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-dark-primary bg-dark-surface-variant px-gutter-sm py-gutter-xs rounded-full" data-design-text-token={'label-sm'}>
                مناسبات
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                1448/06/03
              </span>
            </header>
            <h2 className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              منهج السيدة الزهراء عليها السلام في الدعاء والمناجاة
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              قراءة في أدعية الصحيفة الفاطمية ودلالاتها التربوية في بناء الوعي الروحي للمؤمن.
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">
              <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                وقت القراءة: ٥ دقائق
              </span>
              <a href={'#post-3'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                <span>
                  اقرأ المنشور
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </footer>
          </article>
        </section>
      </main>
      {/* Fixed Bottom Dock: Navigation */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto bg-dark-surface-container-low/75 backdrop-blur-md border-t border-dark-outline-variant/60">
        <nav aria-label={'التنقل الرئيسي'} className="grid grid-cols-3 px-gutter-sm py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md">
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
