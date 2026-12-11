import { useEffect } from 'react';
import { runAdminPublish } from '../../stitch/adminPublish';
// منقول حرفيًا من الستيتش: _3\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
export default function AdminPublish() {
  useEffect(runAdminPublish, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col pb-gutter-xl">
      {/* Task Flow Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/s/Publications'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المنشورات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              حساب المشرف
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              إرسال منشور جديد
            </h1>
          </div>
        </div>
        <span className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant shrink-0">
          <span className="material-symbols-outlined text-label-lg" aria-hidden={'true'}>
            verified_user
          </span>
          <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
            مشرف متصل
          </span>
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Access Key Field (Silent Sync) */}
        <section aria-label={'التحقق'} className="flex flex-col gap-gutter-sm">
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-xs">
            <label htmlFor={'admin-publish-key'} className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              المفتاح
            </label>
            <div className="flex items-center gap-gutter-sm">
              <input id={'admin-publish-key'} type={'password'} dir={'ltr'} placeholder={'••••••••••••'} defaultValue={'tarateelAdminKey9842xK7mP'} className="flex-1 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary" />
              <button type={'button'} aria-label={'إظهار أو إخفاء المفتاح'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface-variant border border-light-outline-variant/60 hover:bg-light-surface-container shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  visibility
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Post Composer Form */}
        <section aria-label={'إنشاء المنشور'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            بيانات المنشور
          </h2>
          <form className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={'post-title'} className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
                عنوان المنشور
              </label>
              <input id={'post-title'} type={'text'} placeholder={'مثال: آداب تلاوة القرآن في شهر رجب'} defaultValue={'آداب التلاوة والتدبّر في ليالي الجمعة'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
                التصنيف الموضوعي
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm" role={'group'} aria-label={'اختر التصنيف'}>
                <button data-component-id={'chip-filter-selected'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'true'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary border border-light-primary">
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    إدارة روافد
                  </span>
                </button>
                <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container">
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    قرآنيات
                  </span>
                </button>
                <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container">
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    مناسبات
                  </span>
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={'post-body'} className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
                نص المنشور
              </label>
              <textarea id={'post-body'} rows={5} placeholder={'اكتب نص المنشور أو الصق المحتوى بصيغة Markdown...'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary" defaultValue={"يُستحب في ليلة الجمعة الإكثار من تلاوة سورة الكهف وقراءة دعاء كميل بن زياد، مع استحضار القلب والتدبّر في معاني الآيات المباركة."} />
            </div>
            <div className="flex items-center gap-gutter-sm pt-gutter-sm">
              {/* COMPONENT: button-with-icon */}
              <button data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'submit'} className="flex-1 inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  send
                </span>
                <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                  إرسال ونشر
                </span>
              </button>
              {/* COMPONENT: button-secondary */}
              <button data-component-id={'button-secondary'} data-component-type={'button'} data-component-variant={'secondary'} type={'button'} className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-light-surface-container-lowest/75 backdrop-blur-md text-light-primary border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
                <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                  مسودة
                </span>
              </button>
            </div>
          </form>
        </section>
        {/* Recent Published Posts */}
        <section aria-label={'سجل الإرسال الأخير'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            آخر المنشورات المرسلة
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  برنامج إحياء ليالي جمادى الآخرة
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  1448/06/17
                </span>
              </div>
              <span className="font-label text-label-sm text-light-primary bg-light-surface-variant px-gutter-sm py-gutter-xs rounded-full shrink-0" data-design-text-token={'label-sm'}>
                منشور
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  إضاءات في مخارج الحروف والوقف
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  1448/06/14
                </span>
              </div>
              <span className="font-label text-label-sm text-light-primary bg-light-surface-variant px-gutter-sm py-gutter-xs rounded-full shrink-0" data-design-text-token={'label-sm'}>
                منشور
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
