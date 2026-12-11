// @ts-nocheck
// منقول حرفيًا من الستيتش: _43\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runGlossary } from '../../stitch/fiqh';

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

      var TERMS = [
        { term: 'الآحاد', letter: 'ا', cat: 'risalah', catLabel: 'الرسائل العملية', def: 'عشرة فما دون — الجواهر ج ٢١ ص ٩٦.' },
        { term: 'آفة سماوية', letter: 'ا', cat: 'risalah', catLabel: 'الرسائل العملية', def: 'هي التلف أو النقص الحاصل للشيء بالقهر ومن غير قصد أو فعل آدمي.' },
        { term: 'الآكلة', letter: 'ا', cat: 'risalah', catLabel: 'الرسائل العملية', def: 'قرحة في البدن تأكل ما حولها من اللحم، وذكر الفقهاء جواز قطعها إذا خيف سريانها.' },
        { term: 'الأصل العملي', letter: 'ا', cat: 'usul', catLabel: 'أصولية', def: 'القاعدة التي يرجع إليها الفقيه عند الشك وعدم وجود دليل اجتهادي، كالبراءة والاستصحاب والاحتياط والتخيير.' },
        { term: 'براءة الذمة', letter: 'ب', cat: 'fiqh', catLabel: 'فقهية', def: 'خلو المكلف من التكليف أو الضمان بعد أداء الواجب أو سقوطه.' },
        { term: 'التواتر', letter: 'ت', cat: 'rijal', catLabel: 'رجالية', def: 'خبر جماعة يمتنع تواطؤهم على الكذب عادةً، فيفيد العلم واليقين بصدور الرواية.' },
        { term: 'الثقة', letter: 'ث', cat: 'rijal', catLabel: 'رجالية', def: 'وصف للراوي المأمون في نقله والضابط لحديثه، وهو مدار قبول خبر الواحد.' },
        { term: 'الجبيرة', letter: 'ج', cat: 'risalah', catLabel: 'الرسائل العملية', def: 'ما يوضع على العضو المصاب من خرقة أو رباط أو دواء ويُمسح عليها في الوضوء والغسل.' },
        { term: 'الاحتياط الوجوبي', letter: 'ح', cat: 'fiqh', catLabel: 'فقهية', def: 'حكم يتوقف فيه المجتهد في الفتوى ويلزم المكلف بالعمل به أو الرجوع إلى الأعلم فالأعلم.' },
        { term: 'خبر الواحد', letter: 'خ', cat: 'usul', catLabel: 'أصولية', def: 'الخبر الذي لم يبلغ حد التواتر، وتثبت حجيته بوثاقة الراوي وفق الضوابط الأصولية.' },
        { term: 'الدية', letter: 'د', cat: 'fiqh', catLabel: 'فقهية', def: 'المال الواجب بالجناية على النفس أو ما دونها من الأعضاء والجروح.' }
      ];

      var listEl = document.getElementById('glossary-list');
      var countEl = document.getElementById('glossary-count');
      var searchInput = document.getElementById('glossary-search');
      var currentCat = 'all';
      var currentLetter = 'all';

      function render() {
        var q = (searchInput.value || '').trim();
        var filtered = TERMS.filter(function (t) {
          var catOk = currentCat === 'all' || t.cat === currentCat;
          var letOk = currentLetter === 'all' || t.letter === currentLetter;
          var qOk = !q || t.term.indexOf(q) !== -1 || t.def.indexOf(q) !== -1;
          return catOk && letOk && qOk;
        });

        countEl.textContent = (currentCat === 'all' && currentLetter === 'all' && !q)
          ? '٢٤٥١ مصطلحاً'
          : toArabicNum(filtered.length) + ' مصطلحاً';

        listEl.innerHTML = '';
        filtered.forEach(function (t) {
          var card = document.createElement('article');
          card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs';
          card.innerHTML =
            '<div class="flex items-center justify-between gap-gutter-sm">' +
              '<div class="flex items-center gap-gutter-sm min-w-0">' +
                '<span class="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-title text-label-lg shrink-0">' + t.letter + '</span>' +
                '<h2 class="font-title text-title-md text-light-on-surface">' + t.term + '</h2>' +
              '</div>' +
              '<span class="px-2 py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">' + t.catLabel + '</span>' +
            '</div>' +
            '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + t.def + '</p>';
          listEl.appendChild(card);
        });
      }

      document.querySelectorAll('.cat-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          currentCat = chip.getAttribute('data-cat');
          document.querySelectorAll('.cat-chip').forEach(function (c) {
            var active = c.getAttribute('data-cat') === currentCat;
            c.classList.toggle('bg-light-primary', active);
            c.classList.toggle('text-light-on-primary', active);
            c.classList.toggle('bg-light-surface-container-lowest', !active);
            c.classList.toggle('border', !active);
            c.classList.toggle('border-light-outline-variant', !active);
            c.classList.toggle('text-light-on-surface', !active);
          });
          render();
        });
      });

      document.querySelectorAll('.letter-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          currentLetter = chip.getAttribute('data-letter');
          document.querySelectorAll('.letter-chip').forEach(function (c) {
            var active = c.getAttribute('data-letter') === currentLetter;
            c.classList.toggle('bg-light-secondary-container', active);
            c.classList.toggle('text-light-on-secondary-container', active);
            c.classList.toggle('bg-light-surface-container-lowest', !active);
            c.classList.toggle('border', !active);
            c.classList.toggle('border-light-outline-variant', !active);
            c.classList.toggle('text-light-on-surface', !active);
          });
          render();
        });
      });

      searchInput.addEventListener('input', render);
      render();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function FiqhGlossary() {
  useEffect(runGlossary, []);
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
          <div className="flex flex-col items-center">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              المصطلحات الفقهية
            </h1>
            <span className="font-label text-label-sm text-light-secondary">
              قاموس المصطلحات الفقهية والأصولية والرجالية
            </span>
          </div>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {/* Offline Search Bar */}
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg px-gutter-md py-2 flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
              search
            </span>
            <input id={'glossary-search'} type={'search'} placeholder={'ابحث عن مصطلح أو كلمة في التعريف...'} className="min-w-0 flex-1 bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0" />
          </div>
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            <button type={'button'} data-cat={'all'} className="cat-chip px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              الكل
            </button>
            <button type={'button'} data-cat={'risalah'} className="cat-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الرسائل العملية
            </button>
            <button type={'button'} data-cat={'fiqh'} className="cat-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              فقهية
            </button>
            <button type={'button'} data-cat={'usul'} className="cat-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              أصولية
            </button>
            <button type={'button'} data-cat={'rijal'} className="cat-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              رجالية
            </button>
          </div>
          {/* Alphabetical Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button type={'button'} data-letter={'all'} className="letter-chip px-gutter-sm py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
              الكل
            </button>
            <button type={'button'} data-letter={'ا'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ا
            </button>
            <button type={'button'} data-letter={'ب'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ب
            </button>
            <button type={'button'} data-letter={'ت'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ت
            </button>
            <button type={'button'} data-letter={'ث'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ث
            </button>
            <button type={'button'} data-letter={'ج'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ج
            </button>
            <button type={'button'} data-letter={'ح'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              ح
            </button>
            <button type={'button'} data-letter={'خ'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              خ
            </button>
            <button type={'button'} data-letter={'د'} className="letter-chip w-8 h-8 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm shrink-0">
              د
            </button>
          </div>
          {/* Count Row */}
          <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-1.5 flex items-center justify-between">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              يعمل دون إنترنت
            </span>
            <span id={'glossary-count'} className="font-mono text-label-lg text-light-primary tabular-nums">
              ٢٤٥١ مصطلحاً
            </span>
          </div>
          {/* Terms List */}
          <div id={'glossary-list'} className="flex flex-col gap-gutter-sm">
          </div>
        </main>
      </div>
    </div>
    </>
  );
}
