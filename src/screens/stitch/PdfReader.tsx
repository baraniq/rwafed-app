import { useEffect } from 'react';
import { runPdfReader } from '../../stitch/pdfReader';
// منقول حرفيًا من الستيتش: _4\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
export default function PdfReader() {
  useEffect(runPdfReader, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col pb-gutter-xl">
      {/* Full-Screen Reader Top Bar */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/s/Publications'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المنشورات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <span className="font-label text-label-sm text-light-primary bg-light-surface-variant px-gutter-md py-gutter-xs rounded-full" data-design-text-token={'label-sm'}>
            إدارة روافد
          </span>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button type={'button'} aria-label={'نسخ نص المنشور'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              content_copy
            </span>
          </button>
          <button type={'button'} aria-label={'مشاركة المنشور'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-primary border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              share
            </span>
          </button>
        </div>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Full-Screen Article Body */}
        <article className="flex flex-col gap-gutter-lg">
          <header className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                1448/06/17
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                وقت القراءة: ٤ دقائق
              </span>
            </div>
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance" data-design-text-token={'headline-lg'}>
              برنامج إحياء ليالي جمادى الآخرة والتدبّر القرآني
            </h1>
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              بقلم: إدارة روافد العلمية
            </span>
          </header>
          <div className="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-lg">
            <p className="font-quran text-quran-md text-light-primary text-center" data-design-text-token={'quran-md'}>
              أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
            </p>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-light-on-surface text-pretty" data-design-text-token={'body-lg'}>
              يمثّل إحياء الليالي المباركة بالقرآن الكريم والأدعية المأثورة محطةً روحيةً لتجديد العهد مع الله تعالى، واستلهام السكينة والوعي في مسيرة المؤمن اليومية.
            </p>
            <p className="font-body text-body-lg text-light-on-surface text-pretty" data-design-text-token={'body-lg'}>
              يُستحب البدء بقراءة ما تيسّر من السور المباركة بتدبّر وهدوء، ثم الانتقال إلى قراءة دعاء كميل أو المناجاة الشعبانية، مع تخصيص دقائق لمحاسبة النفس وتدوين الخواطر في المكتبة الخاصة.
            </p>
          </div>
          {/* Copy & Share Actions Bar */}
          <div className="flex items-center gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            {/* COMPONENT: button-with-icon */}
            <button data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'button'} className="flex-1 inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                content_copy
              </span>
              <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                نسخ النص
              </span>
            </button>
            <button data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'button'} className="flex-1 inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                share
              </span>
              <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                مشاركة المنشور
              </span>
            </button>
          </div>
        </article>
        {/* Online-Only Comments Section */}
        <section aria-label={'التعليقات'} className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              التعليقات (٢)
            </h2>
            <span className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant">
              <span className="material-symbols-outlined text-label-lg" aria-hidden={'true'}>
                wifi
              </span>
              <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                متصل · التعليق أونلاين حصراً
              </span>
            </span>
          </div>
          {/* Comment Composer (Online Only) */}
          <form className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm">
            <label htmlFor={'comment-input'} className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
              أضف تعليقك (يتطلب اتصالاً بالإنترنت)
            </label>
            <textarea id={'comment-input'} rows={2} placeholder={'اكتب تعليقك أو تأملك حول المنشور...'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary" />
            <div className="flex justify-end">
              {/* COMPONENT: button-primary */}
              <button data-component-id={'button-primary'} data-component-type={'button'} data-component-variant={'primary'} type={'submit'} className="inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                  إرسال التعليق
                </span>
              </button>
            </div>
          </form>
          {/* Comments List */}
          <div className="flex flex-col gap-gutter-sm">
            <article className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  حسين العلي
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  منذ ساعتين
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                بارك الله فيكم، ترتيب الأعمال مع جدول التلاوة اليومي عملي جداً ومفيد.
              </p>
            </article>
            <article className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  زهراء الموسوي
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  أمس
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                نسأل الله التوفيق لإحياء هذه الليالي المباركة، جزاكم الله خيراً.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
