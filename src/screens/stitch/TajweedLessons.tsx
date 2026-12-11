// @ts-nocheck
// منقول حرفيًا من الستيتش: _40\code.html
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

      var LESSONS = [
        { title: 'مراتب التلاوة', desc: 'مراتب التلاوة ثلاث: التحقيق (البطء والاطمئنان للتعليم)، والتدوير (التوسط)، والحدر (الإسراع مع مراعاة الأحكام).', example: '﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾', q: 'أي مرتبة من مراتب التلاوة تتوسط بين التحقيق والحدر؟', opts: ['التدوير', 'الترتيل السريع', 'المد اللازم'], ans: 0 },
        { title: 'الاستعاذة والبسملة', desc: 'تُستحب الاستعاذة عند بدء التلاوة، وتُقرأ البسملة في أوائل السور عدا سورة براءة.', example: '﴿فَإِذَا قَرَأْتَ الْقُرْآنَ فَاسْتَعِذْ بِاللَّهِ﴾', q: 'ما السورة التي تبدأ دون بسملة في المصحف؟', opts: ['سورة الأنفال', 'سورة التوبة (براءة)', 'سورة النمل'], ans: 1 },
        { title: 'مخارج الحروف العامة', desc: 'المخارج الرئيسية خمسة: الجوف، والحلق، واللسان، والشفتان، والخيشوم.', example: '﴿خَلَقَ الْإِنسَانَ ۝ عَلَّمَهُ الْبَيَانَ﴾', q: 'كم عدد المخارج العامة لحروف الهجاء؟', opts: ['ثلاثة مخارج', 'خمسة مخارج', 'سبعة مخارج'], ans: 1 },
        { title: 'صفات الحروف', desc: 'تنقسم إلى صفات متضادة كالجهر والهمس والشدة والرخاوة، وصفات غير متضادة كالصفير والقلقلة.', example: '﴿فَإِذَا فَرَغْتَ فَانصَبْ﴾', q: 'ما ضد صفة الهمس؟', opts: ['الجهر', 'الاستعلاء', 'القلقلة'], ans: 0 },
        { title: 'الإظهار الحلقي', desc: 'إخراج النون الساكنة أو التنوين من مخرجهما من غير غنة زائدة إذا أتى بعدها حرف حلقي: (ء هـ ع ح غ خ).', example: '﴿مَنْ خَشِيَ الرَّحْمَٰنَ بِالْغَيْبِ﴾', q: 'أي حرف من الحروف الآتية يسبب الإظهار الحلقي؟', opts: ['النون', 'الخاء', 'الباء'], ans: 1 },
        { title: 'الإدغام بغنة وبغير غنة', desc: 'إدخال النون الساكنة أو التنوين في أحد حروف (يرملون): بغنة في (ينمو)، وبغير غنة في (ل ر).', example: '﴿مَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ﴾', q: 'حرفا الإدغام بغير غنة هما:', opts: ['اللام والراء', 'الميم والنون', 'الياء والواو'], ans: 0 },
        { title: 'الإقلاب', desc: 'قلب النون الساكنة أو التنوين ميماً مخفاة بغنة عند ملاقاة حرف الباء.', example: '﴿مِن بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَاتُ﴾', q: 'ما الحرف الوحيد الذي يقع بعد النون في الإقلاب؟', opts: ['الميم', 'الباء', 'الفاء'], ans: 1 },
        { title: 'الإخفاء الحقيقي', desc: 'النطق بالنون الساكنة أو التنوين بصفة بين الإظهار والإدغام مع بقاء الغنة عند حروفه الخمسة عشر.', example: '﴿مِن شَرِّ مَا خَلَقَ﴾', q: 'كم عدد حروف الإخفاء الحقيقي؟', opts: ['٦ حروف', '١٥ حرفاً', '١٠ حروف'], ans: 1 },
        { title: 'أحكام الميم الساكنة', desc: 'للميم الساكنة ثلاثة أحكام: الإخفاء الشفوي عند الباء، والإدغام الشفوي عند الميم، والإظهار الشفوي عند باقي الحروف.', example: '﴿تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ﴾', q: 'ما حكم الميم الساكنة إذا أتى بعدها باء؟', opts: ['إظهار شفوي', 'إخفاء شفوي', 'إقلاب'], ans: 1 },
        { title: 'النون والميم المشددتان', desc: 'يجب إظهار الغنة بمقدار حركتين في كل نون أو ميم مشددتين وصلاً ووقفاً.', example: '﴿إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ﴾', q: 'ما مقدار الغنة في النون والميم المشددتين؟', opts: ['حركة واحدة', 'حركتان', 'أربع حركات'], ans: 1 },
        { title: 'اللام الشمسية والقمرية', desc: 'لام التعريف تُظهر عند حروف (ابغ حجك وخف عقيمه) وتُدغم في الحروف الأربعة عشر الباقية.', example: '﴿وَالشَّمْسِ وَضُحَاهَا ۝ وَالْقَمَرِ إِذَا تَلَاهَا﴾', q: 'ما حكم اللام في كلمة (القمر)؟', opts: ['إظهار قمري', 'إدغام شمسي', 'إخفاء'], ans: 0 },
        { title: 'التفخيم والترقيق', desc: 'حروف الاستعلاء (خص ضغط قظ) مفخمة دائماً، وباقي الحروف مرققة عدا الألف واللام والراء في بعض حالاتها.', example: '﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾', q: 'أي مجموعة تمثل حروف التفخيم الدائم؟', opts: ['خص ضغط قظ', 'قطب جد', 'يرملون'], ans: 0 },
        { title: 'أحكام الراء', desc: 'تُفخم الراء إذا كانت مفتوحة أو مضمومة، وتُرقق إذا كانت مكسورة، ولها حالات خاصة عند السكون.', example: '﴿إِنَّ رَبَّكَ لَبِالْمِرْصَادِ﴾', q: 'ما حكم الراء المكسورة؟', opts: ['التفخيم', 'الترقيق', 'القلقلة'], ans: 1 },
        { title: 'القلقلة ومراتبها', desc: 'اضطراب المخرج عند النطق بأحد حروف (قطب جد) الساكنة؛ كبرى عند الوقف المشدد أو الساكن، وصغرى وسط الكلمة.', example: '﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ﴾', q: 'ما حروف القلقلة؟', opts: ['قطب جد', 'فحثه شخص سكت', 'أجد قط بكت'], ans: 0 },
        { title: 'المد الطبيعي ومقداره', desc: 'المد الأصلي الذي لا تقوم ذات الحرف إلا به، ولا يتوقف على همز أو سكون، ويمد حركتين.', example: '﴿قَالُوا سَمِعْنَا وَأَطَعْنَا﴾', q: 'كم حركة يمد المد الطبيعي؟', opts: ['حركتان', 'أربع حركات', 'ست حركات'], ans: 0 },
        { title: 'المد المتصل والمنفصل', desc: 'المتصل: حرف المد والهمز في كلمة واحدة (٤–٥ حركات). المنفصل: حرف المد آخر الكلمة والهمز أول التالية.', example: '﴿إِذَا جَاءَ نَصْرُ اللَّهِ﴾', q: 'ما نوع المد في كلمة (السماء)؟', opts: ['مد منفصل', 'مد متصل', 'مد بدل'], ans: 1 },
        { title: 'المد العارض للسكون ومد اللين', desc: 'العارض للسكون: وقوع سكون عارض لأجل الوقف بعد حرف المد، ويمد ٢ أو ٤ أو ٦ حركات.', example: '﴿الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ﴾', q: 'كم وجهاً يجوز في مد العارض للسكون؟', opts: ['حركتان فقط', '٢ أو ٤ أو ٦ حركات', '٦ حركات وجوباً'], ans: 1 },
        { title: 'المد اللازم', desc: 'أن يأتي بعد حرف المد سكون أصلي وصلاً ووقفاً في كلمة أو حرف من فواتح السور، ويمد ٦ حركات.', example: '﴿وَلَا الضَّالِّينَ﴾', q: 'كم حركة يمد المد اللازم؟', opts: ['٤ حركات', '٦ حركات', 'حركتان'], ans: 1 },
        { title: 'مد البدل والعوض والصلة', desc: 'مد البدل: تقدم الهمز على حرف المد. العوض: الوقف على تنوين الفتح بألف. الصلة: هاء الضمير بين متحركين.', example: '﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ﴾', q: 'ما نوع المد في كلمة (آمن)؟', opts: ['مد بدل', 'مد لازم', 'مد لين'], ans: 0 },
        { title: 'التقاء الساكنين وهمزة الوصل', desc: 'إذا التقى ساكنان حُذف الأول إن كان حرف مد أو حُرِّك الساكن الأول، وتُسقط همزة الوصل في درج الكلام.', example: '﴿قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ﴾', q: 'متى تُقرأ همزة الوصل؟', opts: ['في درج الكلام', 'عند الابتداء بها فقط', 'لا تُقرأ أبداً'], ans: 1 },
        { title: 'السكت والإشمام والروم', desc: 'السكت: قطع الصوت زمناً يسيراً دون تنفس. الروم: الإتيان ببعض الحركة. الإشمام: ضم الشفتين دون صوت.', example: '﴿كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم﴾', q: 'ما السكت في التجويد؟', opts: ['الوقف مع التنفس', 'قطع الصوت زمناً يسيراً بلا تنفس', 'إطالة المد'], ans: 1 },
        { title: 'علامات الوقف في المصحف', desc: 'رموز ضبط المصحف للوقف: (مـ) وقف لازم، (قلى) الوقف أولى، (صلى) الوصل أولى، (ج) جواز الأمرين، (لا) لا تقف.', example: '﴿ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ﴾', q: 'على ماذا تدل علامة (مـ) في المصحف؟', opts: ['الوقف اللازم', 'الوصل أولى', 'ممنوع الوقف'], ans: 0 },
        { title: 'مصطلحات الضبط في المصحف', desc: 'رموز الرسم والضبط العثماني: الصفر المستدير (ْ) لزيادة الحرف فلا يُنطق، الصفر المستطيل (۟) للزيادة وصلاً لا وقفاً، والميم الصغيرة (م) للإقلاب.', example: '﴿وَلَا تَقُولُوا لِمَا تَصِفُ أَلْسِنَتُكُمُ الْكَذِبَ﴾', q: 'على ماذا يدل وضع الصفر المستدير فوق الألف في المصحف؟', opts: ['زيادة الحرف وعدم نطقه وصلاً ووقفاً', 'المد ست حركات', 'وجوب الإقلاب'], ans: 0 }
      ];

      var activeIdx = 0;
      var completed = {};
      var listEl = document.getElementById('lessons-list');
      var progressBadge = document.getElementById('tajweed-progress-badge');
      var explainBtn = document.getElementById('mode-explain-btn');
      var quizBtn = document.getElementById('mode-quiz-btn');
      var explainPanel = document.getElementById('lesson-explain-panel');
      var quizPanel = document.getElementById('lesson-quiz-panel');
      var quizFeedback = document.getElementById('quiz-feedback');

      function setMode(isQuiz) {
        explainBtn.classList.toggle('bg-light-primary', !isQuiz);
        explainBtn.classList.toggle('text-light-on-primary', !isQuiz);
        explainBtn.classList.toggle('text-light-on-surface-variant', isQuiz);
        quizBtn.classList.toggle('bg-light-primary', isQuiz);
        quizBtn.classList.toggle('text-light-on-primary', isQuiz);
        quizBtn.classList.toggle('text-light-on-surface-variant', !isQuiz);
        explainPanel.classList.toggle('hidden', isQuiz);
        quizPanel.classList.toggle('hidden', !isQuiz);
      }
      explainBtn.addEventListener('click', function () { setMode(false); });
      quizBtn.addEventListener('click', function () { setMode(true); });

      function renderActiveLesson(idx) {
        activeIdx = idx;
        var item = LESSONS[idx];
        document.getElementById('active-lesson-num').textContent = toArabicNum(idx + 1);
        document.getElementById('active-lesson-title').textContent = item.title;
        document.getElementById('active-lesson-desc').textContent = item.desc;
        document.getElementById('active-lesson-example').textContent = item.example;
        document.getElementById('quiz-question').textContent = item.q;
        quizFeedback.classList.add('hidden');

        var optsEl = document.getElementById('quiz-options');
        optsEl.innerHTML = '';
        item.opts.forEach(function (optText, optIdx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w-full text-right px-gutter-md py-2 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-body-md text-light-on-surface hover:bg-light-surface-variant transition-colors';
          btn.textContent = optText;
          btn.addEventListener('click', function () {
            quizFeedback.classList.remove('hidden', 'bg-light-surface-variant', 'text-light-primary', 'bg-light-error-container', 'text-light-on-error-container');
            if (optIdx === item.ans) {
              quizFeedback.textContent = 'أحسنت! إجابة صحيحة';
              quizFeedback.classList.add('bg-light-surface-variant', 'text-light-primary');
              completed[idx] = true;
              updateProgress();
              renderList();
            } else {
              quizFeedback.textContent = 'حاول مرة أخرى';
              quizFeedback.classList.add('bg-light-error-container', 'text-light-on-error-container');
            }
          });
          optsEl.appendChild(btn);
        });
      }

      function updateProgress() {
        var count = Object.keys(completed).length;
        progressBadge.textContent = toArabicNum(count) + '/٢٣';
      }

      function renderList() {
        listEl.innerHTML = '';
        LESSONS.forEach(function (item, idx) {
          var isSelected = idx === activeIdx;
          var isDone = !!completed[idx];
          var row = document.createElement('button');
          row.type = 'button';
          row.className = 'w-full p-gutter-md flex items-center justify-between gap-gutter-sm text-right transition-colors ' +
            (isSelected ? 'bg-light-surface-container-low' : 'hover:bg-light-surface-container-low');
          row.innerHTML =
            '<div class="flex items-center gap-gutter-sm min-w-0">' +
              '<span class="w-8 h-8 rounded-full flex items-center justify-center font-mono text-label-sm tabular-nums shrink-0 ' +
                (isDone ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container text-light-primary') + '">' +
                toArabicNum(idx + 1) +
              '</span>' +
              '<span class="font-title text-title-md text-light-on-surface">' + item.title + '</span>' +
            '</div>' +
            '<span class="font-label text-label-sm shrink-0 ' + (isDone ? 'text-light-primary' : 'text-light-secondary') + '">' +
              (isDone ? 'مكتمل' : 'شرح واختبار') +
            '</span>';
          row.addEventListener('click', function () {
            renderActiveLesson(idx);
            renderList();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
          listEl.appendChild(row);
        });
      }

      renderActiveLesson(0);
      renderList();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function TajweedLessons() {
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
          <div className="flex flex-col items-center">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              دروس التجويد
            </h1>
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              ٢٣ درساً • من مراتب التلاوة حتى مصطلحات الضبط
            </span>
          </div>
          <span id={'tajweed-progress-badge'} className="px-2.5 py-1 rounded-full bg-light-surface-variant text-light-primary font-mono text-label-sm tabular-nums shrink-0">
            ٠/٢٣
          </span>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Active Lesson Card (Explanation & Interactive Quiz) */}
          <section id={'active-lesson-card'} aria-label={'الدرس النشط'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span id={'active-lesson-num'} className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-mono text-label-lg tabular-nums shrink-0">
                  ١
                </span>
                <h2 id={'active-lesson-title'} className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                  مراتب التلاوة
                </h2>
              </div>
            </div>
            {/* Switcher: الشرح | الاختبار */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
              <button id={'mode-explain-btn'} type={'button'} className="py-1.5 px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg">
                شرح الدرس
              </button>
              <button id={'mode-quiz-btn'} type={'button'} className="py-1.5 px-gutter-sm rounded-full text-light-on-surface-variant font-label text-label-lg">
                اختبار تفاعلي
              </button>
            </div>
            {/* Explanation Panel */}
            <div id={'lesson-explain-panel'} className="flex flex-col gap-gutter-sm">
              <p id={'active-lesson-desc'} className="font-body text-body-md text-light-on-surface text-pretty leading-relaxed">
                مراتب التلاوة ثلاث: التحقيق (البطء والاطمئنان للتعليم)، والتدوير (التوسط بين السرعة والبطء)، والحدر (الإسراع في القراءة مع المحافظة على أحكام التجويد).
              </p>
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-md text-center">
                <span className="font-label text-label-sm text-light-secondary block mb-1">
                  الشاهد القرآني
                </span>
                <p id={'active-lesson-example'} className="font-quran text-title-md text-light-on-surface">
                  ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾
                </p>
              </div>
            </div>
            {/* Interactive Quiz Panel */}
            <div id={'lesson-quiz-panel'} className="hidden flex flex-col gap-gutter-sm">
              <p id={'quiz-question'} className="font-title text-title-md text-light-on-surface text-pretty">
                أي مرتبة من مراتب التلاوة تتوسط بين التحقيق والحدر؟
              </p>
              <div id={'quiz-options'} className="flex flex-col gap-2">
              </div>
              <div id={'quiz-feedback'} className="hidden rounded-md px-gutter-md py-2 font-label text-label-lg text-center">
              </div>
            </div>
          </section>
          {/* 22 Lessons Curriculum List */}
          <section aria-label={'قائمة الدروس'} className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between px-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                منهج التجويد الكامل
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                اضغط للشرح والاختبار
              </span>
            </div>
            <div id={'lessons-list'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant">
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
