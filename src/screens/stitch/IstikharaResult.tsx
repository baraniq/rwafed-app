// @ts-nocheck
// منقول حرفيًا من الستيتش: _25\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadIst, istEntry } from '../../stitch/istikhara';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toArabicNum(n) {
        return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      var DATA = window.__rwIst;
      var params = new URLSearchParams(location.hash.split('?')[1] || '');
      var page = parseInt(params.get('page'), 10);
      if (isNaN(page) || page < 1 || page > 603 || page % 2 === 0) {
        page = 313;
      }

      var headerTitle = document.getElementById('result-header-title');
      var verseMeta = document.getElementById('verse-meta');
      var verseText = document.getElementById('verse-text');

      headerTitle.textContent = 'نتيجة الصفحة ' + toArabicNum(page);

      var entry = istEntry(DATA, page);
      if (!entry) return;
      verseMeta.textContent = entry.head;
      verseText.textContent = entry.verse;

      function applyStyle(cardId, badgeId, tagId, textId, section) {
        var card = document.getElementById(cardId);
        var badge = document.getElementById(badgeId);
        var tag = document.getElementById(tagId);
        var textEl = document.getElementById(textId);

        badge.textContent = section.badge;
        tag.textContent = section.tag;
        if (true) {
          textEl.textContent = section.text;
        }

        if (section.level === 'bad') {
          card.classList.remove('border-r-light-primary', 'border-r-light-primary-container');
          card.classList.add('border-r-light-error');
          badge.className = 'inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-error-container text-light-on-error-container border border-light-error/25 font-label text-label-sm';
          tag.className = 'inline-flex items-center px-gutter-sm py-0.5 rounded bg-light-error-container text-light-on-error-container border border-light-error/30 font-label text-label-sm ml-1';
        } else if (section.level === 'conditional') {
          card.classList.remove('border-r-light-primary', 'border-r-light-primary-container');
          card.classList.add('border-r-light-secondary');
          badge.className = 'inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-secondary border border-light-secondary/30 font-label text-label-sm';
          tag.className = 'inline-flex items-center px-gutter-sm py-0.5 rounded bg-light-surface-container-low text-light-secondary border border-light-secondary/30 font-label text-label-sm ml-1';
        }
      }

      applyStyle('card-general', 'badge-general', 'tag-general', 'text-general', entry.general);
      applyStyle('card-transaction', 'badge-transaction', 'tag-transaction', 'text-transaction', entry.transaction);
      applyStyle('card-marriage', 'badge-marriage', 'tag-marriage', 'text-marriage', entry.marriage);

      // Copy result button
      var btnCopy = document.getElementById('btn-copy-result');
      var copyIcon = document.getElementById('copy-icon');
      var copyLabel = document.getElementById('copy-label');

      btnCopy.addEventListener('click', function () {
        var textToCopy =
          'الاستخارة بالقرآن الكريم — روافد\n' +
          'نتيجة الصفحة ' + toArabicNum(page) + ' (' + verseMeta.textContent + ')\n' +
          verseText.textContent + '\n\n' +
          '• عامّة (' + entry.general.badge + '): ' + entry.general.tag + document.getElementById('text-general').textContent + '\n\n' +
          '• المعاملة (' + entry.transaction.badge + '): ' + entry.transaction.tag + document.getElementById('text-transaction').textContent + '\n\n' +
          '• الزواج (' + entry.marriage.badge + '): ' + entry.marriage.tag + document.getElementById('text-marriage').textContent;

        function markCopied() {
          copyIcon.textContent = 'check';
          copyLabel.textContent = 'تم النسخ';
          setTimeout(function () {
            copyIcon.textContent = 'content_copy';
            copyLabel.textContent = 'نسخ النتيجة';
          }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy).then(markCopied).catch(markCopied);
        } else {
          markCopied();
        }
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function IstikharaResult() {
  useEffect(() => { let off, alive = true; loadIst().then((d) => { if (alive) { window.__rwIst = d; off = runStitch(); } }); return () => { alive = false; if (off) off(); }; }, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/s/Istikhara'} aria-label={'العودة إلى الاستخارة'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 id={'result-header-title'} className="font-headline text-headline-md text-light-on-surface tabular-nums truncate" data-design-text-token={'headline-md'}>
            نتيجة الصفحة ٣١٣
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {/* Verse Card */}
          <section aria-label={'الآية القرآنية'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col items-center gap-gutter-sm text-center">
            <span id={'verse-meta'} className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
              صفحة 313 آية رقم 13 من سورة طه
            </span>
            <p id={'verse-text'} className="font-quran text-headline-md text-light-on-surface leading-loose text-balance">
              ﴿وَأَنَا اخْتَرْتُكَ فَاسْتَمِعْ لِمَا يُوحَىٰ﴾
            </p>
          </section>
          {/* Result Card 1: عامّة */}
          <article id={'card-general'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-r-4 border-r-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                عامّة
              </h2>
              <span id={'badge-general'} className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-primary border border-light-primary/25 font-label text-label-sm" data-design-text-token={'label-sm'}>
                ممتازة · جيدة جدًا
              </span>
            </header>
            <p className="font-body text-body-lg text-light-on-surface leading-relaxed" data-design-text-token={'body-lg'}>
              <span id={'tag-general'} className="inline-flex items-center px-gutter-sm py-0.5 rounded bg-light-surface-variant text-light-primary border border-light-primary/30 font-label text-label-sm ml-1">
                جيدة جداً
              </span>
              <span id={'text-general'}>
                ، لقد اختارك الله للقيام بهذا العمل يسبب ويوجد لك الراحة والسكينة وفيها قضاءٌ لحوائج البعض بحيث تنال خير دعائهم، احذر من خلف الوعود وارتكاب المحرامات
              </span>
            </p>
          </article>
          {/* Result Card 2: المعاملة */}
          <article id={'card-transaction'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-r-4 border-r-light-primary-container rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                المعاملة
              </h2>
              <span id={'badge-transaction'} className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-primary border border-light-primary/25 font-label text-label-sm" data-design-text-token={'label-sm'}>
                جيدة
              </span>
            </header>
            <p className="font-body text-body-lg text-light-on-surface leading-relaxed" data-design-text-token={'body-lg'}>
              <span id={'tag-transaction'} className="inline-flex items-center px-gutter-sm py-0.5 rounded bg-light-surface-variant text-light-primary border border-light-primary/30 font-label text-label-sm ml-1">
                جيدة
              </span>
              <span id={'text-transaction'}>
                ، بادر وأسرع، على الرغم من أنها غير مربحة كثيراً ولكن فيها منافع وإيجابيات من جوانب أخرى.
              </span>
            </p>
          </article>
          {/* Result Card 3: الزواج */}
          <article id={'card-marriage'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-r-4 border-r-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                الزواج
              </h2>
              <span id={'badge-marriage'} className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant text-light-primary border border-light-primary/25 font-label text-label-sm" data-design-text-token={'label-sm'}>
                ممتازة · جيدة جدًا
              </span>
            </header>
            <p className="font-body text-body-lg text-light-on-surface leading-relaxed" data-design-text-token={'body-lg'}>
              <span id={'tag-marriage'} className="inline-flex items-center px-gutter-sm py-0.5 rounded bg-light-surface-variant text-light-primary border border-light-primary/30 font-label text-label-sm ml-1">
                جيدة جداً
              </span>
              <span id={'text-marriage'}>
                ، وممتاز أنت وزوجك كفؤان ومناسبان ولائقان لبعضكما البعض تعرضان لتعجب وتحير المقربين إليكم، اكتب آية
                <span className="font-quran">
                  ﴿وَإِن يَكَادُ الَّذِينَ كَفَرُوا لَيُزْلِقُونَكَ بِأَبْصَارِهِمْ لَمَّا سَمِعُوا الذِّكْرَ وَيَقُولُونَ إِنَّهُ لَمَجْنُونٌ﴾
                </span>
                للعين واحملها معك دائماً، أقدم على هذا الزواج
              </span>
            </p>
          </article>
          {/* Action Buttons: نسخ النتيجة & استخارة أخرى */}
          <section aria-label={'إجراءات النتيجة'} className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
            {/* COMPONENT: button-with-icon */}
            <button id={'btn-copy-result'} data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'button'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md text-light-primary px-gutter-md py-gutter-md rounded border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span id={'copy-icon'} className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                content_copy
              </span>
              <span id={'copy-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                نسخ النتيجة
              </span>
            </button>
            {/* COMPONENT: button-primary */}
            <a href={'#/s/Istikhara'} data-component-id={'button-primary'} data-component-type={'button'} data-component-variant={'primary'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-md py-gutter-md rounded border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                refresh
              </span>
              <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                استخارة أخرى
              </span>
            </a>
          </section>
          {/* Rating Color Legend */}
          <section aria-label={'دليل ألوان النتيجة'} className="pt-gutter-sm pb-gutter-md flex flex-col gap-gutter-xs items-center">
            <div className="flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary" aria-hidden={'true'}>
                </span>
                ممتازة · جيدة جدًا
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary-container" aria-hidden={'true'}>
                </span>
                جيدة
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary-container" aria-hidden={'true'}>
                </span>
                جيدة بشروط
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-gutter-xs">
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" aria-hidden={'true'}>
                </span>
                محيرة · وسط
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-tertiary" aria-hidden={'true'}>
                </span>
                غير جيدة · سيئة
              </span>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-light-error" aria-hidden={'true'}>
                </span>
                سيئة جدًا
              </span>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
