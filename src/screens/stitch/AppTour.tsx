// @ts-nocheck
// منقول حرفيًا من الستيتش: _77\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var currentStep = 0;
      var totalSteps = 5;
      var xp = 0;
      var arabicNums = ['١', '٢', '٣', '٤', '٥'];

      var slides = document.querySelectorAll('[data-tour-slide]');
      var dots = document.querySelectorAll('[data-step-dot]');
      var stepBadge = document.getElementById('tour-step-badge');
      var xpEl = document.getElementById('tour-xp-count');
      var prevBtn = document.getElementById('tour-prev-btn');
      var nextBtn = document.getElementById('tour-next-btn');
      var nextLabel = document.getElementById('tour-next-label');

      function addXp(amount) {
        xp += amount;
        if (xpEl) xpEl.textContent = String(xp);
      }

      function renderStep(idx) {
        currentStep = Math.max(0, Math.min(totalSteps - 1, idx));
        slides.forEach(function (s, i) {
          s.classList.toggle('hidden', i !== currentStep);
        });
        dots.forEach(function (d, i) {
          d.classList.toggle('bg-dark-primary', i <= currentStep);
          d.classList.toggle('bg-dark-surface-container-highest', i > currentStep);
        });
        if (stepBadge) stepBadge.textContent = arabicNums[currentStep] + ' / ٥';
        if (prevBtn) {
          prevBtn.disabled = currentStep === 0;
          prevBtn.classList.toggle('text-dark-on-surface-variant', currentStep === 0);
          prevBtn.classList.toggle('text-dark-on-surface', currentStep !== 0);
        }
        if (nextLabel) {
          nextLabel.textContent = currentStep === totalSteps - 1 ? 'ابدأ رحلتك الآن' : 'المحطة التالية';
        }
      }

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          renderStep(Number(dot.getAttribute('data-step-dot')));
        });
      });

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          renderStep(currentStep - 1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (currentStep < totalSteps - 1) {
            renderStep(currentStep + 1);
          } else {
            window.location.href = '../zip-pages/page_1.html';
          }
        });
      }

      // Station 1: Interactive Prayer Card Demo
      var prayerDemos = {
        fajr: {
          pill: 'الفجر · ٠٥:٢٦ ص',
          rem: 'المتبقي لصلاة الفجر',
          timer: '04:18:22',
          scrim: 'linear-gradient(180deg, rgba(54,39,27,0.78) 0%, rgba(54,39,27,0.04) 36%, rgba(54,39,27,0.04) 62%, rgba(54,39,27,0.88) 100%)'
        },
        dhuhr: {
          pill: 'الظهرين · ١١:٥٥ ص',
          rem: 'المتبقي لصلاة الظهرين',
          timer: '02:05:10',
          scrim: 'linear-gradient(180deg, rgba(123,88,0,0.72) 0%, rgba(123,88,0,0.04) 36%, rgba(123,88,0,0.04) 62%, rgba(54,39,27,0.86) 100%)'
        },
        isha: {
          pill: 'العشاءين · ٠٥:١٢ م',
          rem: 'المتبقي لصلاة العشاءين',
          timer: '00:42:15',
          scrim: 'linear-gradient(180deg, rgba(19,20,17,0.82) 0%, rgba(19,20,17,0.06) 36%, rgba(19,20,17,0.06) 62%, rgba(19,20,17,0.90) 100%)'
        }
      };

      document.querySelectorAll('.prayer-demo-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-prayer-demo');
          var data = prayerDemos[key];
          if (!data) return;
          document.querySelectorAll('.prayer-demo-btn').forEach(function (b) {
            var active = b === btn;
            b.className = active
              ? 'prayer-demo-btn rounded-md py-gutter-sm px-gutter-sm bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change'
              : 'prayer-demo-btn rounded-md py-gutter-sm px-gutter-sm bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change';
          });
          document.getElementById('tour-prayer-pill').textContent = data.pill;
          document.getElementById('tour-prayer-remaining').textContent = data.rem;
          document.getElementById('tour-prayer-timer').textContent = data.timer;
          document.getElementById('tour-prayer-scrim').style.background = data.scrim;
          addXp(5);
        });
      });

      // Station 2: Reveal Quran Word Challenge
      var revealBtn = document.getElementById('reveal-word-btn');
      var revealText = document.getElementById('reveal-word-text');
      var revealFeedback = document.getElementById('reveal-feedback');
      var revealed = false;
      if (revealBtn && revealText) {
        revealBtn.addEventListener('click', function () {
          if (revealed) return;
          revealed = true;
          revealText.textContent = 'الصَّمَدُ';
          revealBtn.classList.remove('bg-dark-surface-variant', 'text-dark-primary');
          revealBtn.classList.add('bg-dark-primary', 'text-dark-on-primary');
          if (revealFeedback) revealFeedback.classList.remove('hidden');
          addXp(10);
        });
      }

      // Station 3: Mujeeb Demo Chips
      var mujeebAnswers = {
        shakk: {
          title: 'حكم الشك بين الثالثة والرابعة',
          body: 'يبني المصلّي على الرابعة ويُتمّ صلاته، ثم يأتي بركعة احتياط من قيام أو ركعتين من جلوس بعد السلام مباشرة.',
          source: 'المصدر: المسائل المنتخبة · وفق تقليدك المختار'
        },
        istikhara: {
          title: 'الاستخارة بالقرآن الكريم',
          body: 'تقرأ الفاتحة والإخلاص ثلاثاً ثم تدعو وتفتح المصحف في الصفحة اليمنى؛ يعرض لك التطبيق الآية ومعناها والنتيجة فوراً.',
          source: 'قسم الاستخارة · روافد'
        },
        kumayl: {
          title: 'وقت قراءة دعاء كميل',
          body: 'يُستحب قراءته في ليلة الجمعة (مساء الخميس) وفي ليلة النصف من شعبان، وتجده في قسم الأدعية مع الصوت والمناجاة.',
          source: 'مفاتيح الجنان · قسم الأدعية'
        }
      };

      document.querySelectorAll('.mujeeb-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          var key = chip.getAttribute('data-mujeeb-q');
          var ans = mujeebAnswers[key];
          if (!ans) return;
          document.querySelectorAll('.mujeeb-chip').forEach(function (c) {
            var active = c === chip;
            c.className = active
              ? 'mujeeb-chip rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change'
              : 'mujeeb-chip rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low text-dark-on-surface border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change';
          });
          document.getElementById('mujeeb-demo-title').textContent = ans.title;
          document.getElementById('mujeeb-demo-body').textContent = ans.body;
          document.getElementById('mujeeb-demo-source').textContent = ans.source;
          addXp(5);
        });
      });

      // Station 4: Tactile Mini Tasbih
      var tasbihCount = 0;
      var tasbihTap = document.getElementById('tour-tasbih-tap');
      var tasbihNum = document.getElementById('tour-tasbih-num');
      var tasbihBar = document.getElementById('tour-tasbih-bar');
      var tasbihDhikr = document.getElementById('tour-tasbih-dhikr');
      if (tasbihTap && tasbihNum && tasbihBar) {
        tasbihTap.addEventListener('click', function () {
          tasbihCount += 1;
          if (tasbihCount > 34) {
            tasbihCount = 1;
            if (tasbihDhikr) tasbihDhikr.textContent = 'الحمد لله';
          }
          tasbihNum.textContent = String(tasbihCount);
          tasbihBar.style.width = Math.max(4, Math.round((tasbihCount / 34) * 100)) + '%';
          addXp(2);
        });
      }

      // Station 5: Focus Picks
      document.querySelectorAll('.focus-pick-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var isSelected = btn.classList.contains('border-2');
          btn.classList.toggle('border-2', !isSelected);
          btn.classList.toggle('border-dark-primary', !isSelected);
          btn.classList.toggle('border', isSelected);
          btn.classList.toggle('border-dark-outline-variant', isSelected);
          var title = btn.querySelector('span:nth-child(2)');
          if (title) {
            title.classList.toggle('text-dark-primary', !isSelected);
            title.classList.toggle('text-dark-on-surface', isSelected);
          }
          addXp(5);
        });
      });

      renderStep(0);
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function AppTour() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-gutter-xl overflow-x-hidden">
      {/* Top Story Progress & Navigation */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-sm bg-dark-surface/75 backdrop-blur-md sticky top-0 z-20 border-b border-dark-outline-variant">
        {/* 5 Segmented Story Progress Bars */}
        <div className="grid grid-cols-5 gap-gutter-xs" role={'tablist'} aria-label={'محطات الجولة'}>
          <button type={'button'} data-step-dot={'0'} aria-label={'المحطة ١: بطاقة الصلاة'} className="h-1.5 rounded-full bg-dark-primary transition-colors duration-state-change">
          </button>
          <button type={'button'} data-step-dot={'1'} aria-label={'المحطة ٢: التسميع الذكي'} className="h-1.5 rounded-full bg-dark-surface-container-highest transition-colors duration-state-change">
          </button>
          <button type={'button'} data-step-dot={'2'} aria-label={'المحطة ٣: مجيب والاستخارة'} className="h-1.5 rounded-full bg-dark-surface-container-highest transition-colors duration-state-change">
          </button>
          <button type={'button'} data-step-dot={'3'} aria-label={'المحطة ٤: المسبحة التفاعلية'} className="h-1.5 rounded-full bg-dark-surface-container-highest transition-colors duration-state-change">
          </button>
          <button type={'button'} data-step-dot={'4'} aria-label={'المحطة ٥: خصص تجربتك'} className="h-1.5 rounded-full bg-dark-surface-container-highest transition-colors duration-state-change">
          </button>
        </div>
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs">
            <span id={'tour-step-badge'} className="inline-flex items-center gap-1 rounded-full px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant font-label text-label-sm" data-design-text-token={'label-sm'}>
              ١ / ٥
            </span>
            <span id={'tour-xp-badge'} className="inline-flex items-center gap-1 rounded-full px-gutter-md py-gutter-xs bg-dark-secondary-container text-dark-on-secondary-container border border-accent font-label text-label-sm" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                auto_awesome
              </span>
              <span id={'tour-xp-count'}>
                ٠
              </span>
              نقاط تجربة
            </span>
          </div>
          <a href={'#/settings'} className="inline-flex items-center gap-1 rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface-variant border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change" data-design-text-token={'label-sm'}>
            <span>
              تخطي
            </span>
            <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
              close
            </span>
          </a>
        </div>
      </header>
      {/* Interactive Stations Stage */}
      <main className="px-page-margin py-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
        {/* Station 1: Live Interactive Prayer Card */}
        <section data-tour-slide={'0'} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المحطة ١ · جرّب بنفسك
            </span>
            <h1 className="font-headline text-headline-lg text-dark-on-surface" data-design-text-token={'headline-lg'}>
              بطاقة صلاة تنبض بالحياة
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              صورة كاملة بلا عوائق في المنتصف، وأوقات الصلاة تتبدّل بأناقة. اضغط على أي وقت لتجرّب تغيّر البطاقة:
            </p>
          </div>
          {/* Mini Playable Tall Prayer Card */}
          <div id={'tour-prayer-card'} className="relative min-h-[280px] rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface flex flex-col justify-between">
            <img src={'https://lh3.googleusercontent.com/aida/ALJJyrA4IjqcXm_9lzisga7s6478lj56xcDso3C6voym1ta7ItxhxenNzF7Db9_GECNa98KgUsPtTAlf2NtZeMSw0NQRqN0SZcZJ2yJUwjAvj3ca_FzB9AZRU8fJo6EaLRFIIZrmnsJT6RmEJH_r4mUl5Avak9O6cD8ffpCNn3ClkuimsVp-ur31T1GjKmw1E7ly8HsQ0YzWeBUP3LjfOsIwENoSc2cQLp0nMBinGpkbESHMQbxeWtQOyB1jxHYu'} alt={'مشهد بطاقة الصلاة'} className="absolute inset-0 w-full h-full object-cover" />
            <div id={'tour-prayer-scrim'} className="absolute inset-0 pointer-events-none transition-all duration-state-change" style={{ background: 'linear-gradient(180deg, rgba(54,39,27,0.78) 0%, rgba(54,39,27,0.04) 36%, rgba(54,39,27,0.04) 62%, rgba(54,39,27,0.88) 100%)' }}>
            </div>
            <div className="relative z-10 p-gutter-md flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                النجف الأشرف
              </span>
              <span id={'tour-prayer-pill'} className="rounded-full bg-dark-surface-container-lowest/90 border border-light-on-primary-container/40 px-gutter-md py-gutter-xs font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                الفجر · ٠٥:٢٦ ص
              </span>
            </div>
            <div className="relative z-10 flex-1 min-h-[120px]" aria-hidden={'true'}>
            </div>
            <div className="relative z-10 p-gutter-md flex flex-col gap-gutter-xs">
              <div className="bg-dark-surface-container-lowest/85 border border-light-on-primary-container/30 rounded-md px-gutter-md py-gutter-xs flex items-center justify-between">
                <span id={'tour-prayer-remaining'} className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                  المتبقي لصلاة الفجر
                </span>
                <span id={'tour-prayer-timer'} className="font-mono text-mono-sm text-dark-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  04:18:22
                </span>
              </div>
            </div>
          </div>
          {/* Interactive Time Switcher Pills */}
          <div className="grid grid-cols-3 gap-gutter-sm" role={'group'} aria-label={'تجربة أوقات الصلاة'}>
            <button type={'button'} data-prayer-demo={'fajr'} className="prayer-demo-btn rounded-md py-gutter-sm px-gutter-sm bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change">
              فجر هادئ
            </button>
            <button type={'button'} data-prayer-demo={'dhuhr'} className="prayer-demo-btn rounded-md py-gutter-sm px-gutter-sm bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
              ظهر مشرق
            </button>
            <button type={'button'} data-prayer-demo={'isha'} className="prayer-demo-btn rounded-md py-gutter-sm px-gutter-sm bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
              عشاء روحاني
            </button>
          </div>
        </section>
        {/* Station 2: Interactive Quran Memory Challenge */}
        <section data-tour-slide={'1'} className="hidden flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المحطة ٢ · تحدّي الحفظ السريع
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface" data-design-text-token={'headline-lg'}>
              تسميع ذكي بلا رتابة
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              أخفِ الكلمات واختبر حفظك أو دع المساعد الصوتي يصحّح تلاوتك لحظة بلحظة. اضغط على الفراغ لكشف الكلمة:
            </p>
          </div>
          <article className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-surah text-surah-md text-dark-primary">
                سورة الإخلاص
              </span>
              <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
                آية ١ — ٣
              </span>
            </div>
            <div className="bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded-md p-gutter-md text-center flex flex-col gap-gutter-sm">
              <p className="font-quran text-quran-md text-dark-on-surface leading-loose">
                قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ
                <button type={'button'} id={'reveal-word-btn'} className="inline-flex items-center gap-1 mx-1 px-gutter-md py-gutter-xs rounded bg-dark-surface-variant text-dark-primary border border-dark-primary font-label text-label-lg hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    visibility
                  </span>
                  <span id={'reveal-word-text'}>
                    اكشف الكلمة
                  </span>
                </button>
                ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾
              </p>
            </div>
            <div id={'reveal-feedback'} className="hidden rounded-md bg-dark-surface-variant border border-dark-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between">
              <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                أحسنت! تم إتقان الآية بنجاح
              </span>
              <span className="font-mono text-mono-sm text-dark-secondary" dir={'ltr'} data-design-text-token={'mono-sm'}>
                +10 XP
              </span>
            </div>
          </article>
        </section>
        {/* Station 3: Mujeeb & Quick Istikhara */}
        <section data-tour-slide={'2'} className="hidden flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المحطة ٣ · اسأل وجرّب الآن
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface" data-design-text-token={'headline-lg'}>
              مجيب الذكي والاستخارة
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              ابحث في الفقه والتفسير والحديث، أو افتح استخارة قرآنية بضغطة زر. اختر سؤالاً لتشاهد الرد الفوري:
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            <button type={'button'} data-mujeeb-q={'shakk'} className="mujeeb-chip rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change">
              الشك بين الثالثة والرابعة
            </button>
            <button type={'button'} data-mujeeb-q={'istikhara'} className="mujeeb-chip rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
              كيف أستخير بالقرآن؟
            </button>
            <button type={'button'} data-mujeeb-q={'kumayl'} className="mujeeb-chip rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
              وقت دعاء كميل
            </button>
          </div>
          <article className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  smart_toy
                </span>
              </span>
              <span id={'mujeeb-demo-title'} className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                حكم الشك بين الثالثة والرابعة
              </span>
            </div>
            <p id={'mujeeb-demo-body'} className="font-body text-body-md text-dark-on-surface-variant leading-relaxed" data-design-text-token={'body-md'}>
              يبني المصلّي على الرابعة ويُتمّ صلاته، ثم يأتي بركعة احتياط من قيام أو ركعتين من جلوس بعد السلام مباشرة.
            </p>
            <span id={'mujeeb-demo-source'} className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المصدر: المسائل المنتخبة · وفق تقليدك المختار
            </span>
          </article>
        </section>
        {/* Station 4: Tactile Mini Tasbih */}
        <section data-tour-slide={'3'} className="hidden flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المحطة ٤ · مسبحة الزهراء (ع)
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface" data-design-text-token={'headline-lg'}>
              تسبّح بلمسة واحدة مريحة
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              مسبحة تفاعلية تحسب لك تسبيح الزهراء (ع) وتنتقل تلقائياً بين الأذكار. جرّب الضغط على الدائرة:
            </p>
          </div>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-lg p-gutter-lg flex flex-col items-center gap-gutter-md">
            <span id={'tour-tasbih-dhikr'} className="font-headline text-headline-md text-dark-primary" data-design-text-token={'headline-md'}>
              الله أكبر
            </span>
            <button type={'button'} id={'tour-tasbih-tap'} aria-label={'اضغط للتسبيح'} className="tour-float w-36 h-36 rounded-full bg-dark-primary text-dark-on-primary border-4 border-light-secondary-container flex flex-col items-center justify-center gap-1 hover:bg-dark-primary-container active:scale-95 transition-all duration-state-change">
              <span id={'tour-tasbih-num'} className="font-display text-display-lg tabular-nums" dir={'ltr'}>
                0
              </span>
              <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                من ٣٤ · اضغط هنا
              </span>
            </button>
            <div className="w-full h-2 bg-dark-surface-container-high rounded-full overflow-hidden">
              <div id={'tour-tasbih-bar'} className="h-full bg-dark-primary rounded-full transition-all duration-state-change" style={{ width: '4%' }}>
              </div>
            </div>
          </div>
        </section>
        {/* Station 5: Personalize & Launch */}
        <section data-tour-slide={'4'} className="hidden flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المحطة ٥ · بصمتك الخاصة
            </span>
            <h2 className="font-headline text-headline-lg text-dark-on-surface" data-design-text-token={'headline-lg'}>
              ما الذي يهمّك أولاً؟
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              اختر اهتماماتك اليومية لنُرتّب لك الواجهة الرئيسية بما يناسبك تماماً:
            </p>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button type={'button'} data-focus-pick={''} className="focus-pick-btn rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-md flex flex-col items-start gap-gutter-xs text-right transition-colors duration-state-change">
              <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden={'true'}>
                menu_book
              </span>
              <span className="font-title text-title-md text-dark-primary" data-design-text-token={'title-md'}>
                ختمة يومية
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                ورد القرآن والتفسير
              </span>
            </button>
            <button type={'button'} data-focus-pick={''} className="focus-pick-btn rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-md flex flex-col items-start gap-gutter-xs text-right hover:bg-dark-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-headline-md text-dark-secondary" aria-hidden={'true'}>
                schedule
              </span>
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                مواقيت وأذان
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                تنبيهات الصلاة والقبلة
              </span>
            </button>
            <button type={'button'} data-focus-pick={''} className="focus-pick-btn rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-md flex flex-col items-start gap-gutter-xs text-right hover:bg-dark-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-headline-md text-dark-primary" aria-hidden={'true'}>
                auto_stories
              </span>
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                أدعية وزيارات
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                مفاتيح الجنان والصحيفة
              </span>
            </button>
            <button type={'button'} data-focus-pick={''} className="focus-pick-btn rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-md flex flex-col items-start gap-gutter-xs text-right hover:bg-dark-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-headline-md text-dark-secondary" aria-hidden={'true'}>
                mic
              </span>
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                تسميع وتجويد
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                حفظ وتصحيح التلاوة
              </span>
            </button>
          </div>
          <div id={'tour-ready-banner'} className="rounded-md bg-dark-surface-variant border border-dark-outline-variant p-gutter-md flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-dark-primary shrink-0" aria-hidden={'true'}>
              celebration
            </span>
            <span className="font-body text-body-md text-dark-on-surface" data-design-text-token={'body-md'}>
              أصبحت جاهزاً! كل أقسام روافد مضبوطة وجاهزة لرحلتك الإيمانية.
            </span>
          </div>
        </section>
        {/* Bottom Tour Controls */}
        <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-md">
          <button type={'button'} id={'tour-prev-btn'} className="inline-flex items-center justify-center gap-1 rounded px-gutter-md py-gutter-md bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface-variant border border-dark-outline-variant/60 font-label text-label-lg hover:bg-dark-surface-container-high transition-colors duration-state-change" disabled>
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
            <span>
              السابق
            </span>
          </button>
          <button type={'button'} id={'tour-next-btn'} className="flex-1 inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container font-label text-label-lg transition-colors duration-state-change">
            <span id={'tour-next-label'}>
              المحطة التالية
            </span>
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_back
            </span>
          </button>
        </footer>
      </main>
    </div>
    </>
  );
}
