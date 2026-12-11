// @ts-nocheck
// منقول حرفيًا من الستيتش: _72\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runMujeeb } from '../../stitch/mujeeb';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      const keyInput = document.getElementById('gemini-api-key');
      const toggleBtn = document.getElementById('toggle-key-btn');
      const toggleIcon = document.getElementById('toggle-key-icon');
      const saveBtn = document.getElementById('save-key-btn');
      const saveLabel = document.getElementById('save-key-label');
      const statusText = document.getElementById('gemini-status-text');

      if (toggleBtn && keyInput && toggleIcon) {
        toggleBtn.addEventListener('click', () => {
          const isPass = keyInput.type === 'password';
          keyInput.type = isPass ? 'text' : 'password';
          toggleIcon.textContent = isPass ? 'visibility_off' : 'visibility';
        });
      }

      if (saveBtn && keyInput && saveLabel && statusText) {
        saveBtn.addEventListener('click', () => {
          const hasKey = keyInput.value.trim().length > 0;
          try {
            localStorage.setItem('tarateel_gemini_key', keyInput.value.trim());
          } catch (e) {}
          statusText.textContent = hasKey ? 'مفتاح فعّال' : 'بانتظار المفتاح';
          saveLabel.textContent = hasKey ? 'تم الحفظ' : 'أدخل المفتاح';
          setTimeout(() => {
            saveLabel.textContent = 'حفظ';
          }, 1800);
        });
      }

      const scopeGroup = document.querySelector('[aria-label="نطاق البحث"]');
      if (scopeGroup) {
        const chips = scopeGroup.querySelectorAll('button');
        chips.forEach((chip) => {
          chip.addEventListener('click', () => {
            chips.forEach((c) => {
              const active = c === chip;
              c.setAttribute('aria-pressed', active ? 'true' : 'false');
              c.classList.toggle('bg-dark-primary', active);
              c.classList.toggle('text-dark-on-primary', active);
              c.classList.toggle('border-dark-primary', active);
              c.classList.toggle('bg-dark-surface-container', !active);
              c.classList.toggle('text-dark-on-surface', !active);
              c.classList.toggle('border-dark-outline-variant', !active);
            });
          });
        });
      }

      const groundedExamples = {
        hadith: {
          q: 'ما معنى حديث: «أفضل العبادة إدمان التفكّر في الله»؟',
          source: 'جامع أحاديث الشيعة · كتاب العقل',
          body: 'ورد عن الإمام الصادق عليه السلام في الكافي؛ ويدلّ على أن التفكّر المستمر في عظمة الخالق ونعمه يعمّق المعرفة والخشوع ويزيد أثر العبادة في النفس.',
          ref: 'الباب ٤ · حديث ١٢'
        },
        term: {
          q: 'ما المقصود بمصطلح «الاحتياط الوجوبي»؟',
          source: 'قاموس المصطلحات الفقهية',
          body: 'حكمٌ احتياطيٌّ يُلزم المكلّف بالعمل به أو الرجوع فيه إلى فقيه آخر أعلم فالأعلم، لعدم جزم الفقيه بفتوى معيّنة في المسألة.',
          ref: 'قسم الأصول والفقه'
        },
        fiqh: {
          q: 'متى يقصر المسافر صلاته وفق الرسائل الفقهية؟',
          source: 'الرسائل الفقهية · صلاة المسافر',
          body: 'يقصر المسافر الصلاة الرباعية إلى ركعتين إذا قصد قطع المسافة الشرعية (ثمانية فراسخ امتدادية أو ملفّقة) ولم يكن سفره معصيةً أو من دون قصد الإقامة عشرة أيام.',
          ref: 'مسألة ٩١٤'
        }
      };

      const thread = document.getElementById('mujeeb-thread');
      const form = document.getElementById('mujeeb-form');
      const input = document.getElementById('mujeeb-input');

      function appendQA(question, answer) {
        if (!thread) return;
        const qDiv = document.createElement('div');
        qDiv.className = 'self-start max-w-[85%] rounded-md bg-dark-primary text-dark-on-primary px-gutter-md py-gutter-sm';
        qDiv.innerHTML = '<p class="font-body text-body-md">' + question + '</p>';

        const aArt = document.createElement('article');
        aArt.className = 'rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm';
        aArt.innerHTML =
          '<header class="flex items-center justify-between gap-gutter-sm">' +
          '<span class="font-title text-title-md text-dark-primary">مجيب</span>' +
          '<span class="font-label text-label-sm text-dark-secondary bg-dark-surface-container px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant">' + answer.source + '</span>' +
          '</header>' +
          '<p class="font-body text-body-md text-dark-on-surface text-pretty">' + answer.body + '</p>' +
          '<footer class="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">' +
          '<span class="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums">' + answer.ref + '</span>' +
          '<span class="font-label text-label-sm text-dark-primary">موثّق</span>' +
          '</footer>';

        thread.appendChild(qDiv);
        thread.appendChild(aArt);
      }

      document.querySelectorAll('[data-sample]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = groundedExamples[btn.getAttribute('data-sample')];
          if (item) appendQA(item.q, item);
        });
      });

      if (form && input) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = input.value.trim();
          if (!val) return;
          appendQA(val, {
            source: 'مصادر التطبيق الموثّقة',
            body: 'تم البحث في التفاسير والأحاديث والمصطلحات والرسائل الفقهية المحفوظة في التطبيق لعرض النص الموثّق المرتبط بسؤالك دون إضافة غير موثّقة.',
            ref: 'توثيق داخلي'
          });
          input.value = '';
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Mujeeb() {
  useEffect(runMujeeb, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-24">
      {/* Contextual Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/more'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              الباحث في التفاسير والفتاوى
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              مجيب
            </h1>
          </div>
        </div>
        <span id={'gemini-status-pill'} className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant shrink-0">
          <span className="material-symbols-outlined text-label-lg" aria-hidden={'true'}>
            auto_awesome
          </span>
          <span id={'gemini-status-text'} className="font-label text-label-sm" data-design-text-token={'label-sm'}>
            مفتاح فعّال
          </span>
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg flex-1">
        {/* Free Gemini API Key Card */}
        <section aria-label={'إعداد مفتاح Gemini المجاني'} className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label htmlFor={'gemini-api-key'} className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              مفتاح Gemini المجاني
            </label>
            <span className="font-label text-label-sm text-dark-secondary bg-dark-surface-container/75 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant/60" data-design-text-token={'label-sm'}>
              مجاني · محلي
            </span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
            أدخل مفتاح Gemini API المجاني الخاص بك لتشغيل الخادم مباشرة دون اشتراك، ويُحفظ المفتاح على جهازك فقط.
          </p>
          <div className="flex items-center gap-gutter-sm">
            <input id={'gemini-api-key'} type={'password'} dir={'ltr'} placeholder={'AIzaSy...'} defaultValue={'AIzaSyFreeGeminiKey9283xLmQ'} className="flex-1 rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
            <button id={'toggle-key-btn'} type={'button'} aria-label={'إظهار أو إخفاء المفتاح'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface-variant border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0">
              <span id={'toggle-key-icon'} className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                visibility
              </span>
            </button>
            <button id={'save-key-btn'} type={'button'} className="inline-flex items-center justify-center rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container transition-colors duration-state-change shrink-0">
              <span id={'save-key-label'} className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                حفظ
              </span>
            </button>
          </div>
          <div className="pt-gutter-xs">
            <a href={'https://aistudio.google.com/apikey'} target={'_blank'} rel={'noopener noreferrer'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                open_in_new
              </span>
              <span>
                انقر للحصول على المفتاح
              </span>
            </a>
          </div>
        </section>
        {/* Grounded Mode Notice */}
        <div className="flex items-center justify-between gap-gutter-sm rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-xs">
        </div>
        {/* Scope Filter Chips */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs" role={'group'} aria-label={'نطاق البحث'}>
          <button data-component-id={'chip-filter-selected'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'true'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary border border-dark-primary shrink-0 transition-colors duration-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الكل
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              التفاسير
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الأحاديث
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              المصطلحات
            </span>
          </button>
          <button data-component-id={'chip-action'} data-component-type={'chip'} data-component-variant={'filter'} type={'button'} aria-pressed={'false'} className="inline-flex items-center justify-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high shrink-0 transition-colors duration-state-change">
            <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
              الرسائل الفقهية
            </span>
          </button>
        </div>
        {/* Conversation Thread */}
        <section id={'mujeeb-thread'} aria-label={'المحادثة'} className="flex flex-col gap-gutter-md">
          {/* User Question */}
          <div className="self-start max-w-[85%] rounded-md bg-dark-primary text-dark-on-primary px-gutter-md py-gutter-sm">
            <p className="font-body text-body-md" data-design-text-token={'body-md'}>
              ما تفسير قوله تعالى: أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ؟
            </p>
          </div>
          {/* Mujeeb Response */}
          <article className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-dark-primary" data-design-text-token={'title-md'}>
                مجيب
              </span>
              <span className="font-label text-label-sm text-dark-secondary bg-dark-surface-container/75 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded-full border border-dark-outline-variant/60" data-design-text-token={'label-sm'}>
                تفسير الميزان · ج١١
              </span>
            </header>
            <p className="font-body text-body-md text-dark-on-surface text-pretty" data-design-text-token={'body-md'}>
              يشير العلامة الطباطبائي إلى أن سكون القلب وطمأنينته الحقيقية لا تتحقق بالأسباب المادية الزائلة، بل بالاتصال بالله وذكره سبحانه، لأن الذكر يربط النفس بالمصدر الثابت للكمال والأمان.
            </p>
            <footer className="flex items-center justify-between pt-gutter-sm border-t border-dark-outline-variant">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                سورة الرعد · ٢٨
              </span>
              <div className="flex items-center gap-gutter-md">
                <a href={'#/mushaf'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-secondary hover:underline" data-design-text-token={'label-sm'}>
                  <span>
                    فتح في التفسير
                  </span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    chevron_left
                  </span>
                </a>
                <button type={'button'} className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-dark-primary hover:underline" data-design-text-token={'label-sm'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span>
                    نسخ
                  </span>
                </button>
              </div>
            </footer>
          </article>
        </section>
        {/* Quick Sample Prompts */}
        <div className="flex flex-wrap items-center gap-gutter-xs" aria-label={'أمثلة سريعة'}>
          <button type={'button'} data-sample={'hadith'} className="rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface-variant border border-dark-outline-variant/60 hover:bg-dark-surface-container-high font-label text-label-sm" data-design-text-token={'label-sm'}>
            شرح حديث من الكافي
          </button>
          <button type={'button'} data-sample={'term'} className="rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface-variant border border-dark-outline-variant/60 hover:bg-dark-surface-container-high font-label text-label-sm" data-design-text-token={'label-sm'}>
            معنى «الاحتياط الوجوبي»
          </button>
          <button type={'button'} data-sample={'fiqh'} className="rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface-variant border border-dark-outline-variant/60 hover:bg-dark-surface-container-high font-label text-label-sm" data-design-text-token={'label-sm'}>
            حكم صلاة المسافر
          </button>
        </div>
      </main>
      {/* Fixed Bottom Question Composer */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto bg-dark-surface-container-low/75 backdrop-blur-md border-t border-dark-outline-variant/60 px-page-margin py-gutter-sm">
        <form id={'mujeeb-form'} className="flex items-center gap-gutter-sm">
          <label htmlFor={'mujeeb-input'} className="sr-only">
            اسأل مجيب
          </label>
          <input id={'mujeeb-input'} type={'text'} placeholder={'اسأل عن آية، حديث، مصطلح، أو مسألة فقهية...'} className="flex-1 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-lg py-gutter-sm font-body text-body-md text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
          <button type={'submit'} aria-label={'إرسال السؤال'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              send
            </span>
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
