// @ts-nocheck
// منقول حرفيًا من الستيتش: _49\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runTafsir } from '../../stitch/tafsir';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var tafsirData = {
        ahlulbayt: {
          source: 'تفسير أهل البيت عليهم السلام',
          texts: [
            'روي عنهم عليهم السلام أن الله أخذ الميثاق على بني إسرائيل بألا يسفك بعضهم دم بعض ولا يخرج بعضهم بعضاً من ديارهم، وهو عهد مؤكّد بالحرمة والولاية.',
            'ذمّهم الله على تفريقهم في العمل بأحكامه؛ فكانوا يتعاونون على القتل والإخراج ثم يفدون الأسرى، فأخذوا ببعض الكتاب وتركوا بعضه اتباعاً للهوى.',
            'من باع الآخرة بالدنيا وترك عهد الله وأوليائه استحقّ الخزي الدائم في الدنيا والعذاب الشديد في الآخرة دون نصير.'
          ]
        },
        mizan: {
          source: 'تفسير الميزان — ج١',
          texts: [
            'يذكّرهم الله تعالى بالميثاق المؤكد الذي أخذه عليهم في التوراة بعدم سفك الدماء وإخراج بعضهم بعضاً من الديار، وقد أقرّوا بذلك وشهدوا على أنفسهم بالالتزام به.',
            'توبيخ على التناقض في العمل بأحكام الكتاب؛ فقد حرّم الله القتل والإخراج كما أوجب فداء الأسرى، فتركوا الأول وأخذوا بالثاني انتصاراً للأهواء، وذلك خزي في الدنيا وعذاب شديد في الآخرة.',
            'استبدلوا متاع الدنيا الفاني بنعيم الآخرة الباقي، فلذلك لا يُفتر عنهم العذاب ولا يجدون ناصراً يدفع عنهم جزاء ما قدّموا.'
          ]
        },
        amthal: {
          source: 'تفسير الأمثل — ج١',
          texts: [
            'تؤكد الآية أن حرمة الدماء والأوطان من أصول الشرائع السماوية، وقد أقرّ بنو إسرائيل بهذا الميثاق صراحةً ليكون حجةً عليهم.',
            'التبعيض في الدين والانتقاء حسب المصالح الشخصية يفرّغ الإيمان من حقيقته؛ إذ لا يصح الإقرار بحكم الفداء مع نقض حرمة القتل والتهجير.',
            'تبيّن الآية الخسارة الفادحة لمن يفضّل المكاسب الدنيوية العاجلة على سعادة الآخرة الدائمة.'
          ]
        },
        shubbar: {
          source: 'تفسير شبر — ص٥١',
          texts: [
            'أي واذكروا إذ أخذنا عهدكم ألا يقتل بعضكم بعضاً ولا يخرج بعضكم بعضاً من مساكنهم، ثم اعترفتم بذلك وشهدتم على صحته.',
            'ثم أنتم يا هؤلاء يقتل بعضكم بعضاً وتُخرجون طائفةً منكم مظاهرةً للأعداء، وإن أُسروا فاديتموهم، فهل تؤمنون ببعض التوراة وتكفرون ببعضها؟',
            'أولئك الذين آثروا الدنيا على الآخرة لا يُخفَّف عنهم العذاب ولا يُمنعون من عقاب الله.'
          ]
        }
      };

      var ayahLookup = {
        'ghashiyah-23': { label: 'سورة الغاشية • آية ٢٣', text: 'إِلَّا مَن تَوَلَّىٰ وَكَفَرَ ﴿٢٣﴾', tafsir: { ahlulbayt: 'الوعيد متوجه إلى من أعرض عن الولاية والهداية وكفر بالله ورسوله.', mizan: 'استثناء من التذكير، أي لا يُسلَّط عليهم إلا من أعرض عن الحق وكفر به.', amthal: 'التولّي عن الحق والكفر به سبب مباشر لاستحقاق العذاب الأكبر.', shubbar: 'لكن من أعرض عن الإيمان وكفر بالله فسيعذبه الله العذاب الشديد.' } },
        'ghashiyah-24': { label: 'سورة الغاشية • آية ٢٤', text: 'فَيُعَذِّبُهُ اللَّهُ الْعَذَابَ الْأَكْبَرَ ﴿٢٤﴾', tafsir: { ahlulbayt: 'العذاب الأكبر هو عذاب الآخرة الدائم لمن جحد الحق.', mizan: 'العذاب الأكبر في مقابل عذاب الدنيا الأدنى الذي يصيب المكذبين.', amthal: 'وصف العذاب بالأكبر دلالة على شدته ودوامه يوم القيامة.', shubbar: 'يعذبه الله عذاب جهنم الذي هو أعظم من كل عذاب.' } },
        'ghashiyah-25': { label: 'سورة الغاشية • آية ٢٥', text: 'إِنَّ إِلَيْنَا إِيَابَهُمْ ﴿٢٥﴾', tafsir: { ahlulbayt: 'مرجع العباد جميعاً إلى الله تعالى بعد الموت للحساب.', mizan: 'الإياب هو الرجوع؛ أي إن رجوعهم ومصيرهم إلينا لا إلى غيرنا.', amthal: 'تأكيد على حتمية المعاد والرجوع إلى ساحة العدل الإلهي.', shubbar: 'إن إلينا رجوعهم بعد الموت.' } },
        'ghashiyah-26': { label: 'سورة الغاشية • آية ٢٦', text: 'ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُم ﴿٢٦﴾', tafsir: { ahlulbayt: 'يتولى الله محاسبة الخلق على أعمالهم بالعدل التام.', mizan: 'حسابهم علينا وحدنا، وفيه تسلية للنبي ﷺ وتهديد للمعرضين.', amthal: 'تأكيد مسؤولية الإنسان الكاملة أمام الحساب الإلهي الدقيق.', shubbar: 'ثم إن علينا مجازاتهم على أعمالهم.' } },
        'fajr-1': { label: 'سورة الفجر • آية ١', text: 'وَالْفَجْرِ ﴿١﴾', tafsir: { ahlulbayt: 'أقسم الله بالفجر لفضله ومكانته وبدايات النور والهداية.', mizan: 'قسم ببزوغ الفجر لما فيه من آية إلهية عظيمة بانبلاج النور.', amthal: 'القسم بالفجر يلفت النظر إلى اليقظة والتجدد وبداية يوم جديد.', shubbar: 'أقسم الله تعالى بوقت الفجر.' } },
        'fajr-2': { label: 'سورة الفجر • آية ٢', text: 'وَلَيَالٍ عَشْرٍ ﴿٢﴾', tafsir: { ahlulbayt: 'المراد بها الليالي العشر المباركة من ذي الحجة أو العشر الأواخر من رمضان.', mizan: 'ليالٍ مخصوصة بالشرف والبركة أقسم الله بها لعظمتها.', amthal: 'ليالي العبادة والتقرّب إلى الله التي تتضاعف فيها الحسنات.', shubbar: 'أي العشر الأول من ذي الحجة.' } },
        'fajr-3': { label: 'سورة الفجر • آية ٣', text: 'وَالشَّفْعِ وَالْوَتْرِ ﴿٣﴾', tafsir: { ahlulbayt: 'الوتر هو الله الواحد الأحد، والشفع جميع المخلوقات أو الصلوات.', mizan: 'قيل الشفع والوتر في الأعداد والخلق دلالة على التوحيد والتنوع.', amthal: 'تقابل الزوج والفرد في نظام الكون يشهد بوحدانية الخالق.', shubbar: 'الزوج والفرد من الأشياء والصلوات.' } },
        'fajr-4': { label: 'سورة الفجر • آية ٤', text: 'وَاللَّيْلِ إِذَا يَسْرِ ﴿٤﴾', tafsir: { ahlulbayt: 'أقسم بالليل حين يمضي ويسير بانتظام بأمر الله.', mizan: 'الليل إذا يمضي وينقضي أو يغشى الأرض بسكونه.', amthal: 'حركة الليل الهادئة آية من آيات النظام الكوني الدقيق.', shubbar: 'والليل إذا يمضي ويسير.' } },
        'fajr-5': { label: 'سورة الفجر • آية ٥', text: 'هَلْ فِي ذَٰلِكَ قَسَمٌ لِّذِي حِجْرٍ ﴿٥﴾', tafsir: { ahlulbayt: 'أي هل في هذه الأقسام مقنع وكفاية لصاحب العقل السليم.', mizan: 'الحِجر هو العقل الذي يحجر صاحبه عن القبيح ويدرك الحق.', amthal: 'خطاب لأولي الألباب ليتأملوا في عظمة هذه الآيات الكونية.', shubbar: 'هل في ذلك قسم مقنع لذي عقل؟' } },
        'fajr-6': { label: 'سورة الفجر • آية ٦', text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ ﴿٦﴾', tafsir: { ahlulbayt: 'تذكير بهلاك قوم عاد حين عتوا وكذبوا نبيهم هوداً عليه السلام.', mizan: 'استفهام تقريري يذكّر بعاقبة الطغاة من الأمم السابقة.', amthal: 'عبرة تاريخية تُظهر أن القوة المادية لا تحمي من العذاب الإلهي.', shubbar: 'ألم تعلم كيف أهلك ربك قوم عاد؟' } },
        'fajr-7': { label: 'سورة الفجر • آية ٧', text: 'إِرَمَ ذَاتِ الْعِمَادِ ﴿٧﴾', tafsir: { ahlulbayt: 'إرم قبيلة عاد أو مدينتهم ذات الأبنية والأساطين العظيمة.', mizan: 'وصف لقوة بنيانهم وشدة أبدانهم.', amthal: 'إشارة إلى ضخامة العمران الذي لم يغنِ عنهم من الله شيئاً.', shubbar: 'إرم ذات الأبنية الرفيعة.' } },
        'fajr-8': { label: 'سورة الفجر • آية ٨', text: 'الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ ﴿٨﴾', tafsir: { ahlulbayt: 'لم يُبنَ مثلها في القوة والعظم في سائر البلاد.', mizan: 'بيان لتفوقهم العمراني والبدني في زمانهم.', amthal: 'رغم بلوغهم الذروة في البناء لم ينجوا عند نزول العذاب.', shubbar: 'التي لم يُخلق مثلها في القوة والعظم.' } },
        'fajr-9': { label: 'سورة الفجر • آية ٩', text: 'وَثَمُودَ الَّذِينَ جَابُوا الصَّخْرَ بِالْوَادِ ﴿٩﴾', tafsir: { ahlulbayt: 'قوم صالح الذين نحتوا البيوت في صخور الجبال ببطن الوادي.', mizan: 'جابوا الصخر أي قطعوه ونحتوه مساكن لهم.', amthal: 'نحتهم للصخور دليل براعتهم الهندسية التي لم تنفعهم مع التكذيب.', shubbar: 'وقوم ثمود الذين نحتوا الصخر.' } },
        'fajr-21': { label: 'سورة الفجر • آية ٢١', text: 'كَلَّا إِذَا دُكَّتِ الْأَرْضُ دَكًّا دَكًّا ﴿٢١﴾', tafsir: { ahlulbayt: 'ردع للمغرورين؛ فالأرض تُدَك وتُسوّى يوم القيامة.', mizan: 'تُزلزل الأرض وتتفتت جبالها وتُبسط عند قيام الساعة.', amthal: 'تحذير من الانخداع بالدنيا وتذكير بأهوال يوم القيامة.', shubbar: 'إذا زُلزلت الأرض وكُسرت تكسراً متتابعاً.' } },
        'fajr-22': { label: 'سورة الفجر • آية ٢٢', text: 'وَجَاءَ رَبُّكَ وَالْمَلَكُ صَفًّا صَفًّا ﴿٢٢﴾', tafsir: { ahlulbayt: 'أي جاء أمر ربك وقضاؤه والملائكة صفوفاً صفوفاً للحساب.', mizan: 'ظهور أمر الله وحكمه العدل، واصطفاف الملائكة خضوعاً لجلاله.', amthal: 'تصوير مهيب لحضور الملائكة صفوفاً في ساحة المحشر.', shubbar: 'وجاء أمر ربك والملائكة مصطفين.' } }
      };

      var urlParams = new URLSearchParams(window.location.search);
      var selectedAyahId = urlParams.get('ayah');
      var selectedCard = document.getElementById('selected-ayah-card');
      var selectedBadge = document.getElementById('selected-ayah-badge');
      var selectedQuran = document.getElementById('selected-ayah-quran');
      var selectedTafsir = document.getElementById('selected-ayah-tafsir');
      var selectedSource = document.getElementById('selected-ayah-source');
      var headerSubtitle = document.getElementById('tafsir-header-subtitle');
      var currentSource = 'ahlulbayt';

      function renderSelectedAyah() {
        if (!selectedAyahId || !ayahLookup[selectedAyahId] || !selectedCard) return;
        var info = ayahLookup[selectedAyahId];
        selectedCard.classList.remove('hidden');
        if (headerSubtitle) headerSubtitle.textContent = info.label;
        if (selectedBadge) selectedBadge.textContent = info.label;
        if (selectedQuran) selectedQuran.textContent = info.text;
        if (selectedTafsir) selectedTafsir.textContent = info.tafsir[currentSource] || '';
        if (selectedSource && tafsirData[currentSource]) selectedSource.textContent = tafsirData[currentSource].source;
      }

      renderSelectedAyah();

      var tabs = document.querySelectorAll('.tafsir-tab');
      var articles = document.querySelectorAll('main article:not(#selected-ayah-card)');

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var key = tab.getAttribute('data-source');
          var entry = tafsirData[key];
          if (!entry) return;
          currentSource = key;

          tabs.forEach(function (t) {
            var active = t === tab;
            t.setAttribute('aria-pressed', active ? 'true' : 'false');
            if (active) {
              t.classList.remove('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant');
              t.classList.add('bg-light-primary', 'text-light-on-primary');
            } else {
              t.classList.remove('bg-light-primary', 'text-light-on-primary');
              t.classList.add('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant');
            }
          });

          renderSelectedAyah();

          articles.forEach(function (art, idx) {
            var bodyP = art.querySelector('.border-t > p');
            var srcSpan = art.querySelector('.tafsir-source');
            if (bodyP && entry.texts[idx]) bodyP.textContent = entry.texts[idx];
            if (srcSpan) srcSpan.textContent = entry.source;
          });
        });
      });

      var fontBtn = document.getElementById('tafsir-font-btn');
      var fontLabel = document.getElementById('tafsir-font-label');
      var fontSteps = [
        { label: 'عادي', quran: '22px', body: '15px' },
        { label: 'كبير', quran: '26px', body: '17px' },
        { label: 'كبير جداً', quran: '30px', body: '19px' }
      ];
      var fontIdx = 0;
      try {
        var savedStep = parseInt(localStorage.getItem('tarteel_tafsir_font_step') || '0', 10);
        if (savedStep >= 0 && savedStep < fontSteps.length) fontIdx = savedStep;
      } catch (e) {}

      function applyTafsirFont(idx) {
        fontIdx = idx % fontSteps.length;
        var st = fontSteps[fontIdx];
        try { localStorage.setItem('tarteel_tafsir_font_step', String(fontIdx)); } catch (e) {}
        if (fontLabel) fontLabel.textContent = st.label;
        document.querySelectorAll('main article .font-quran').forEach(function (el) { el.style.fontSize = st.quran; });
        document.querySelectorAll('main article .border-t > p').forEach(function (el) { el.style.fontSize = st.body; });
      }

      applyTafsirFont(fontIdx);
      if (fontBtn) {
        fontBtn.addEventListener('click', function () {
          applyTafsirFont(fontIdx + 1);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Tafsir() {
  useEffect(runTafsir, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-24">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-gutter-sm">
          <a href={'#/mushaf'} aria-label={'العودة إلى المصحف'} className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col">
            <h1 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
              التفسير والمعاني
            </h1>
            <span id={'tafsir-header-subtitle'} className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
              سورة البقرة • الآيات ٨٤–٨٦
            </span>
          </div>
        </div>
        <button id={'tafsir-font-btn'} type={'button'} aria-label={'خيارات الخط في التفسير'} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface hover:bg-light-surface-variant">
          <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
            format_size
          </span>
          <span id={'tafsir-font-label'} className="font-label text-label-sm">
            عادي
          </span>
        </button>
      </header>
      <main className="px-page-margin py-gutter-md flex-1 flex flex-col gap-gutter-md">
        {/* Tafsir Source Selector */}
        <section aria-label={'اختيار كتاب التفسير'} className="flex items-center gap-gutter-xs overflow-x-auto pb-1">
          <button type={'button'} data-source={'ahlulbayt'} aria-pressed={'true'} className="tafsir-tab inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0">
            <span data-design-text-token={'label-sm'}>
              تفسير أهل البيت
            </span>
          </button>
          <button type={'button'} data-source={'mizan'} aria-pressed={'false'} className="tafsir-tab inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm shrink-0">
            <span data-design-text-token={'label-sm'}>
              الميزان
            </span>
          </button>
          <button type={'button'} data-source={'amthal'} aria-pressed={'false'} className="tafsir-tab inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm shrink-0">
            <span data-design-text-token={'label-sm'}>
              الأمثل
            </span>
          </button>
          <button type={'button'} data-source={'shubbar'} aria-pressed={'false'} className="tafsir-tab inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 font-label text-label-sm shrink-0">
            <span data-design-text-token={'label-sm'}>
              شبر
            </span>
          </button>
        </section>
        {/* Focused Selected Ayah Card (shown when navigated from Mushaf with ?ayah=...) */}
        <article id={'selected-ayah-card'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border-2 border-accent rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-xs">
            <span id={'selected-ayah-badge'} className="font-label text-label-sm text-light-primary">
              الآية المحددة
            </span>
            <a href={'#/mushaf'} className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
              عرض في المصحف
            </a>
          </div>
          <p id={'selected-ayah-quran'} className="font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify text-pretty">
          </p>
          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <p id={'selected-ayah-tafsir'} className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
            </p>
            <div className="flex items-center justify-between pt-gutter-xs">
              <span id={'selected-ayah-source'} className="font-label text-label-sm text-light-primary">
                تفسير أهل البيت عليهم السلام
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button type={'button'} aria-label={'استماع للآية المحددة'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    volume_up
                  </span>
                  <span>
                    استماع
                  </span>
                </button>
                <button type={'button'} aria-label={'نسخ التفسير'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span>
                    نسخ
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>
        {/* Ayah 84 Tafsir Card */}
        <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <p className="font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify text-pretty" data-design-text-token={'headline-md'}>
            وَإِذْ أَخَذْنَا مِيثَاقَكُمْ لَا تَسْفِكُونَ دِمَاءَكُمْ وَلَا تُخْرِجُونَ أَنفُسَكُم مِّن دِيَارِكُمْ ثُمَّ أَقْرَرْتُمْ وَأَنتُمْ تَشْهَدُونَ
            <span className="relative inline-flex items-center justify-center w-8 h-8 align-middle text-light-on-surface" aria-label={'الآية ٨٤'}>
              <svg viewBox={'0 0 36 36'} className="w-8 h-8" fill={'none'} stroke={'currentColor'} strokeWidth={'1.1'} strokeLinecap={'round'} strokeLinejoin={'round'} aria-hidden={'true'}>
                <path d={'M13.2 7.4 C15.2 5.4 16.8 3.6 18 1.8 C19.2 3.6 20.8 5.4 22.8 7.4'}>
                </path>
                <circle cx={'13'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <circle cx={'23'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <path d={'M29.2 16.4 C31.5 17.4 31.5 20.6 29.2 21.6'}>
                </path>
                <path d={'M6.8 16.4 C4.5 17.4 4.5 20.6 6.8 21.6'}>
                </path>
                <path d={'M16.2 30.1 Q18 33.6 19.8 30.1'}>
                </path>
                <circle cx={'18'} cy={'19'} r={'11.2'} className="fill-light-surface" strokeWidth={'1.15'}>
                </circle>
                <circle cx={'18'} cy={'19'} r={'9.2'} className="fill-light-surface" strokeWidth={'0.7'}>
                </circle>
              </svg>
              <span className="absolute font-label text-label-sm leading-none text-light-on-surface tabular-nums" data-design-text-token={'label-sm'}>
                ٨٤
              </span>
            </span>
          </p>
          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty" data-design-text-token={'body-md'}>
              روي عنهم عليهم السلام أن الله أخذ الميثاق على بني إسرائيل بألا يسفك بعضهم دم بعض ولا يخرج بعضهم بعضاً من ديارهم، وهو عهد مؤكّد بالحرمة والولاية.
            </p>
            <div className="flex items-center justify-between pt-gutter-xs">
              <span className="tafsir-source font-label text-label-sm text-light-primary" data-design-text-token={'label-sm'}>
                تفسير أهل البيت عليهم السلام
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button type={'button'} aria-label={'استماع للآية ٨٤'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    volume_up
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    استماع
                  </span>
                </button>
                <button type={'button'} aria-label={'نسخ التفسير'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    نسخ
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>
        {/* Ayah 85 Tafsir Card */}
        <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <p className="font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify text-pretty" data-design-text-token={'headline-md'}>
            ثُمَّ أَنتُمْ هَٰؤُلَاءِ تَقْتُلُونَ أَنفُسَكُمْ وَتُخْرِجُونَ فَرِيقًا مِّنكُم مِّن دِيَارِهِمْ تَظَاهَرُونَ عَلَيْهِم بِالْإِثْمِ وَالْعُدْوَانِ وَإِن يَأْتُوكُمْ أُسَارَىٰ تُفَادُوهُمْ وَهُوَ مُحَرَّمٌ عَلَيْكُمْ إِخْرَاجُهُمْ ۚ أَفَتُؤْمِنُونَ بِبَعْضِ الْكِتَابِ وَتَكْفُرُونَ بِبَعْضٍ
            <span className="relative inline-flex items-center justify-center w-8 h-8 align-middle text-light-on-surface" aria-label={'الآية ٨٥'}>
              <svg viewBox={'0 0 36 36'} className="w-8 h-8" fill={'none'} stroke={'currentColor'} strokeWidth={'1.1'} strokeLinecap={'round'} strokeLinejoin={'round'} aria-hidden={'true'}>
                <path d={'M13.2 7.4 C15.2 5.4 16.8 3.6 18 1.8 C19.2 3.6 20.8 5.4 22.8 7.4'}>
                </path>
                <circle cx={'13'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <circle cx={'23'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <path d={'M29.2 16.4 C31.5 17.4 31.5 20.6 29.2 21.6'}>
                </path>
                <path d={'M6.8 16.4 C4.5 17.4 4.5 20.6 6.8 21.6'}>
                </path>
                <path d={'M16.2 30.1 Q18 33.6 19.8 30.1'}>
                </path>
                <circle cx={'18'} cy={'19'} r={'11.2'} className="fill-light-surface" strokeWidth={'1.15'}>
                </circle>
                <circle cx={'18'} cy={'19'} r={'9.2'} className="fill-light-surface" strokeWidth={'0.7'}>
                </circle>
              </svg>
              <span className="absolute font-label text-label-sm leading-none text-light-on-surface tabular-nums" data-design-text-token={'label-sm'}>
                ٨٥
              </span>
            </span>
          </p>
          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty" data-design-text-token={'body-md'}>
              ذمّهم الله على تفريقهم في العمل بأحكامه؛ فكانوا يتعاونون على القتل والإخراج ثم يفدون الأسرى، فأخذوا ببعض الكتاب وتركوا بعضه اتباعاً للهوى.
            </p>
            <div className="flex items-center justify-between pt-gutter-xs">
              <span className="tafsir-source font-label text-label-sm text-light-primary" data-design-text-token={'label-sm'}>
                تفسير أهل البيت عليهم السلام
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button type={'button'} aria-label={'استماع للآية ٨٥'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    volume_up
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    استماع
                  </span>
                </button>
                <button type={'button'} aria-label={'نسخ التفسير'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    نسخ
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>
        {/* Ayah 86 Tafsir Card */}
        <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <p className="font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify text-pretty" data-design-text-token={'headline-md'}>
            أُولَٰئِكَ الَّذِينَ اشْتَرَوُا الْحَيَاةَ الدُّنْيَا بِالْآخِرَةِ ۖ فَلَا يُخَفَّفُ عَنْهُمُ الْعَذَابُ وَلَا هُمْ يُنصَرُونَ
            <span className="relative inline-flex items-center justify-center w-8 h-8 align-middle text-light-on-surface" aria-label={'الآية ٨٦'}>
              <svg viewBox={'0 0 36 36'} className="w-8 h-8" fill={'none'} stroke={'currentColor'} strokeWidth={'1.1'} strokeLinecap={'round'} strokeLinejoin={'round'} aria-hidden={'true'}>
                <path d={'M13.2 7.4 C15.2 5.4 16.8 3.6 18 1.8 C19.2 3.6 20.8 5.4 22.8 7.4'}>
                </path>
                <circle cx={'13'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <circle cx={'23'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                </circle>
                <path d={'M29.2 16.4 C31.5 17.4 31.5 20.6 29.2 21.6'}>
                </path>
                <path d={'M6.8 16.4 C4.5 17.4 4.5 20.6 6.8 21.6'}>
                </path>
                <path d={'M16.2 30.1 Q18 33.6 19.8 30.1'}>
                </path>
                <circle cx={'18'} cy={'19'} r={'11.2'} className="fill-light-surface" strokeWidth={'1.15'}>
                </circle>
                <circle cx={'18'} cy={'19'} r={'9.2'} className="fill-light-surface" strokeWidth={'0.7'}>
                </circle>
              </svg>
              <span className="absolute font-label text-label-sm leading-none text-light-on-surface tabular-nums" data-design-text-token={'label-sm'}>
                ٨٦
              </span>
            </span>
          </p>
          <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty" data-design-text-token={'body-md'}>
              من باع الآخرة بالدنيا وترك عهد الله وأوليائه استحقّ الخزي الدائم في الدنيا والعذاب الشديد في الآخرة دون نصير.
            </p>
            <div className="flex items-center justify-between pt-gutter-xs">
              <span className="tafsir-source font-label text-label-sm text-light-primary" data-design-text-token={'label-sm'}>
                تفسير أهل البيت عليهم السلام
              </span>
              <div className="flex items-center gap-gutter-sm">
                <button type={'button'} aria-label={'استماع للآية ٨٦'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    volume_up
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    استماع
                  </span>
                </button>
                <button type={'button'} aria-label={'نسخ التفسير'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span data-design-text-token={'label-sm'}>
                    نسخ
                  </span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </main>
      {/* Fixed 4-Tab Bottom Navigation */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto">
        <nav aria-label={'التنقل الرئيسي'} className="grid grid-cols-4 px-gutter-sm py-gutter-xs bg-light-surface-container-lowest/80 backdrop-blur-md border-t border-light-outline-variant">
          <a href={'#/'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-on-surface-variant hover:text-light-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              home
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الرئيسية
            </span>
          </a>
          <a href={'#/mushaf'} aria-current={'page'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-primary">
            <span className="material-symbols-outlined text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }} aria-hidden={'true'}>
              menu_book
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              المصحف
            </span>
          </a>
          <a href={'#/duas'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-on-surface-variant hover:text-light-on-surface">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              auto_stories
            </span>
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الأدعية
            </span>
          </a>
          <a href={'#/more'} className="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs text-light-on-surface-variant hover:text-light-on-surface">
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
    </>
  );
}
