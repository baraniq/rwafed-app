// @ts-nocheck
// منقول حرفيًا من الستيتش: _62\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var checkBtn = document.getElementById('check-update-btn');
      var checkLabel = document.getElementById('check-update-label');
      var badge = document.getElementById('update-status-badge');
      var desc = document.getElementById('update-status-desc');

      if (checkBtn && checkLabel) {
        checkBtn.addEventListener('click', function () {
          checkLabel.textContent = 'جارٍ التحقق من التحديثات...';
          if (badge) badge.textContent = 'فحص...';
          setTimeout(function () {
            checkLabel.textContent = 'التحقق من وجود تحديث';
            if (badge) badge.textContent = 'أحدث إصدار';
            if (desc) desc.textContent = 'أنت تستخدم أحدث إصدار من روافد (٧.١.٠) حالياً.';
          }, 1100);
        });
      }

      var shareBtn = document.getElementById('share-app-btn');
      var shareLabel = document.getElementById('share-app-label');
      if (shareBtn && shareLabel) {
        shareBtn.addEventListener('click', function () {
          shareLabel.textContent = 'تم نسخ رابط مشاركة التطبيق';
          setTimeout(function () {
            shareLabel.textContent = 'مشاركة تطبيق روافد';
          }, 2000);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function AboutSupport() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col pb-gutter-xl overflow-x-hidden">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/settings'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى الإعدادات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              الإعدادات · التطبيق
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              حول التطبيق والدعم
            </h1>
          </div>
        </div>
        <span className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm tabular-nums shrink-0" data-design-text-token={'label-sm'}>
          ٧.١.٠
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* App Identity & Direct In-App Update Card */}
        <section aria-label={'هوية التطبيق والتحديث المباشر'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-14 h-14 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="font-display text-headline-lg" style={{ fontFamily: '\'NT Panorama Naskh\', serif' }}>
                ت
              </span>
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <h2 className="font-headline text-headline-lg text-light-primary" data-design-text-token={'headline-lg'}>
                تطبيق روافد
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                الإصدار ٧.١.٠ · رفيقك اليومي للقرآن والعبادة
              </p>
            </div>
          </div>
          <div className="rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                التحديثات المباشرة
              </span>
              <span id={'update-status-badge'} className="font-label text-label-sm text-light-primary" data-design-text-token={'label-sm'}>
                محدّث
              </span>
            </div>
            <p id={'update-status-desc'} className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              يتم التحقق وتنزيل التحديثات مباشرة داخل التطبيق مع الحفاظ الكامل على علاماتك وملاحظاتك.
            </p>
            <button type={'button'} id={'check-update-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                system_update
              </span>
              <span id={'check-update-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                التحقق من وجود تحديث
              </span>
            </button>
          </div>
        </section>
        {/* What's New in v7.1.0 */}
        <section aria-label={'ما الجديد في هذا الإصدار'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            ما الجديد في الإصدار ٧.١.٠
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                mic
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  التسميع الدقيق بالذكاء الاصطناعي
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  إظهار الكلمات في موضعها الفعلي بالمصحف مع تنبيه صوتي وتقرير الأخطاء
                </span>
              </div>
            </div>
            <div className="p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                notifications_active
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  متابعة الصلاة وحاسبة القضاء
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تذكير بعد الأذان بـ ١٥ دقيقة وإضافة تلقائية لحاسبة القضاء عند النسيان
                </span>
              </div>
            </div>
            <div className="p-gutter-md flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                palette
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  مظهر الزجاج وبوصلة القبلة الدقيقة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تخصيص ألوان الواجهة مع حساب فلكي دقيق لزاوية القبلة
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* Direct Support & Contact (Telegram & WhatsApp ONLY for contact) */}
        <section aria-label={'التواصل والدعم المباشر'} className="flex flex-col gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              التواصل والدعم
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              للاستفسارات والاقتراحات والدعم المباشر فقط
            </p>
          </div>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <a href={'https://t.me/baran_iq'} target={'_blank'} rel={'noopener'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex items-center gap-gutter-sm min-w-0 flex-1">
                <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                  send
                </span>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                    تواصل معنا عبر تلجرام
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                    @baran_iq · للتواصل والاستفسارات فقط
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                open_in_new
              </span>
            </a>
            <a href={'#whatsapp-baran'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex items-center gap-gutter-sm min-w-0 flex-1">
                <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                  chat
                </span>
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                    تواصل معنا عبر واتساب
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                    @baran_iq · للتواصل والدعم المباشر
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                open_in_new
              </span>
            </a>
          </div>
        </section>
        {/* Share & Privacy */}
        <section aria-label={'المشاركة والخصوصية'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
          <button type={'button'} id={'share-app-btn'} className="w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-sm min-w-0 flex-1">
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                share
              </span>
              <span id={'share-app-label'} className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                مشاركة تطبيق روافد
              </span>
            </div>
            <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
              chevron_left
            </span>
          </button>
          <div className="p-gutter-md flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
              verified_user
            </span>
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                الخصوصية وحفظ البيانات
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                تُحفظ علاماتك وقضاء صلواتك ومفتاحك الخاص على جهازك فقط دون إعلانات أو تتبع.
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
