// @ts-nocheck
// منقول حرفيًا من الستيتش: _39\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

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

      var tabButtons = document.querySelectorAll('.lib-tab-btn');
      var panels = {
        notes: document.getElementById('panel-notes'),
        saved: document.getElementById('panel-saved'),
        books: document.getElementById('panel-books')
      };

      tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-lib-tab');
          tabButtons.forEach(function (b) {
            var active = b.getAttribute('data-lib-tab') === target;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('text-light-on-surface-variant', !active);
          });
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('hidden', k !== target);
          });
        });
      });

      // Add note
      var noteInput = document.getElementById('new-note-input');
      var addNoteBtn = document.getElementById('add-note-btn');
      var notesList = document.getElementById('notes-list');
      addNoteBtn.addEventListener('click', function () {
        var text = (noteInput.value || '').trim();
        if (!text) return;
        var card = document.createElement('article');
        card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs';
        card.innerHTML =
          '<div class="flex items-center justify-between gap-gutter-sm">' +
            '<span class="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">ملاحظة شخصية</span>' +
            '<span class="font-label text-label-sm text-light-on-surface-variant">الآن</span>' +
          '</div>' +
          '<p class="font-body text-body-md text-light-on-surface text-pretty"></p>';
        card.querySelector('p').textContent = text;
        notesList.insertBefore(card, notesList.firstChild);
        noteInput.value = '';
      });

      // Add PDF book from phone
      var pdfInput = document.getElementById('pdf-file-input');
      var pdfStatus = document.getElementById('pdf-status');
      var booksList = document.getElementById('books-list');
      var booksCountEl = document.getElementById('books-count');
      var bookCount = 3;

      pdfInput.addEventListener('change', function () {
        if (!pdfInput.files || !pdfInput.files[0]) return;
        var file = pdfInput.files[0];
        var mb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
        var card = document.createElement('article');
        card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md';
        card.innerHTML =
          '<div class="flex items-center gap-gutter-sm min-w-0">' +
            '<span class="w-10 h-10 rounded bg-light-error-container text-light-on-error-container flex items-center justify-center font-mono text-label-sm shrink-0">PDF</span>' +
            '<div class="flex flex-col min-w-0">' +
              '<span class="font-title text-title-md text-light-on-surface"></span>' +
              '<span class="font-label text-label-sm text-light-on-surface-variant tabular-nums">' + toArabicNum(mb) + ' ميجابايت • مضاف من الهاتف</span>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="px-gutter-sm py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary shrink-0">قراءة</button>';
        card.querySelector('.font-title').textContent = file.name.replace(/\.pdf$/i, '');
        booksList.insertBefore(card, booksList.firstChild);
        bookCount += 1;
        booksCountEl.textContent = toArabicNum(bookCount) + ' كتب';
        pdfStatus.textContent = 'تمت إضافة الكتاب بنجاح';
        pdfStatus.classList.remove('hidden');
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function MyLibrary() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
            مكتبتي
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Segmented Tabs: الملاحظات | محفوظاتي | كتبي */}
          <nav aria-label={'أقسام مكتبتي'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-3 gap-1">
            <button type={'button'} data-lib-tab={'notes'} className="lib-tab-btn py-gutter-sm px-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-lg flex items-center justify-center gap-1 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                edit_note
              </span>
              <span>
                الملاحظات
              </span>
            </button>
            <button type={'button'} data-lib-tab={'saved'} className="lib-tab-btn py-gutter-sm px-gutter-xs rounded-full text-light-on-surface-variant font-label text-label-lg flex items-center justify-center gap-1 hover:bg-light-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                bookmark
              </span>
              <span>
                محفوظاتي
              </span>
            </button>
            <button type={'button'} data-lib-tab={'books'} className="lib-tab-btn py-gutter-sm px-gutter-xs rounded-full text-light-on-surface-variant font-label text-label-lg flex items-center justify-center gap-1 hover:bg-light-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                menu_book
              </span>
              <span>
                كتبي
              </span>
            </button>
          </nav>
          {/* TAB 1: الملاحظات */}
          <section id={'panel-notes'} aria-label={'الملاحظات'} className="flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <label htmlFor={'new-note-input'} className="font-title text-label-lg text-light-on-surface">
                إضافة ملاحظة جديدة
              </label>
              <div className="flex items-center gap-gutter-sm">
                <input id={'new-note-input'} type={'text'} placeholder={'اكتب خاطرة أو فائدة قرآنية...'} className="min-w-0 flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" />
                <button id={'add-note-btn'} type={'button'} className="px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container shrink-0">
                  حفظ
                </button>
              </div>
            </div>
            <div id={'notes-list'} className="flex flex-col gap-gutter-sm">
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                    سورة الكهف • الآية ١٠
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    منذ يومين
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  تأمل في الدعاء القرآني: طلب الرحمة والتهيئة للرشد يسبق كل عمل صالح.
                </p>
              </article>
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    دعاء كميل
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ليلة الجمعة
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  مراجعة مقطع: «يا سريع الرضا اغفر لمن لا يملك إلا الدعاء» مع شرح العلامة المجلسي.
                </p>
              </article>
            </div>
          </section>
          {/* TAB 2: محفوظاتي */}
          <section id={'panel-saved'} aria-label={'محفوظاتي'} className="hidden flex flex-col gap-gutter-sm">
            <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
                    bookmark
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface">
                    آية الكرسي (البقرة: ٢٥٥)
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    محفوظة في المفضلة • صفحة ٤٢
                  </span>
                </div>
              </div>
              <a href={'#/mushaf'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                فتح
              </a>
            </article>
            <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
                    bookmark
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface">
                    زيارة عاشوراء
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    الأدعية والزيارات • قراءة يومية
                  </span>
                </div>
              </div>
              <a href={'#/duas'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                فتح
              </a>
            </article>
            <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
                    headphones
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface">
                    سورة الرحمن — ميثم التمار
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    مقطع صوتي محفوظ • ١٤:٢٢
                  </span>
                </div>
              </div>
              <a href={'#/s/SurahPlayer'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                تشغيل
              </a>
            </article>
          </section>
          {/* TAB 3: كتبي (مع زر إضافة كتب PDF من الهاتف) */}
          <section id={'panel-books'} aria-label={'كتبي بصيغة PDF'} className="hidden flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    picture_as_pdf
                  </span>
                </span>
                <div className="flex flex-col">
                  <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                    إضافة كتاب من الهاتف
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    استيراد ملفات الكتب بصيغة PDF لقراءتها في المكتبة
                  </span>
                </div>
              </div>
              <label htmlFor={'pdf-file-input'} className="w-full cursor-pointer bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md rounded-md font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-primary-container">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  upload_file
                </span>
                <span>
                  إضافة كتاب PDF من الهاتف
                </span>
              </label>
              <input id={'pdf-file-input'} type={'file'} accept={'application/pdf,.pdf'} className="sr-only" />
              <span id={'pdf-status'} className="font-label text-label-sm text-light-secondary text-center hidden">
              </span>
            </div>
            <div className="flex items-center justify-between px-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">
                كتبي المحفوظة
              </h3>
              <span id={'books-count'} className="font-label text-label-sm text-light-secondary tabular-nums">
                ٣ كتب
              </span>
            </div>
            <div id={'books-list'} className="flex flex-col gap-gutter-sm">
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-10 h-10 rounded bg-light-error-container text-light-on-error-container flex items-center justify-center font-mono text-label-sm shrink-0">
                    PDF
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-light-on-surface">
                      مفاتيح الجنان (نسخة مصورة)
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ١٨.٤ ميجابايت • ١٠٢٤ صفحة
                    </span>
                  </div>
                </div>
                <a href={'#/s/PdfReader'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                  قراءة
                </a>
              </article>
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-10 h-10 rounded bg-light-error-container text-light-on-error-container flex items-center justify-center font-mono text-label-sm shrink-0">
                    PDF
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-light-on-surface">
                      الصحيفة السجادية الكاملة
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ٦.٢ ميجابايت • ٣١٢ صفحة
                    </span>
                  </div>
                </div>
                <a href={'#/s/PdfReader'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                  قراءة
                </a>
              </article>
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-10 h-10 rounded bg-light-error-container text-light-on-error-container flex items-center justify-center font-mono text-label-sm shrink-0">
                    PDF
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-light-on-surface">
                      الميزان في تفسير القرآن — ج١
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ١٢.٨ ميجابايت • ٤٤٨ صفحة
                    </span>
                  </div>
                </div>
                <a href={'#/s/PdfReader'} className="px-gutter-sm py-1.5 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary shrink-0">
                  قراءة
                </a>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
