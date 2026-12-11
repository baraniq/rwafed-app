// @ts-nocheck
// منقول حرفيًا من الستيتش: _42\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runRisalah } from '../../stitch/fiqh';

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

      var MARAJI = [
        { name: 'منهاج الصالحين — السيد السيستاني', topic: 'ibadat', desc: 'المجلدات الثلاثة • العبادات والمعاملات', masala: 'مسألة ٥١٢: من فاتته صلوات يومية وجب عليه قضاؤها، ولا يجب الترتيب إلا بين الظهرين والعشاءين من يوم واحد.' },
        { name: 'أجوبة الاستفتاءات — السيد الخامنئي', topic: 'khums', desc: 'العبادات والمعاملات والاستفتاءات الحديثة', masala: 'سؤال ٨٩٠: يتعلق الخمس بما زاد عن مؤونة السنة عند حلول رأس السنة الخمسية.' },
        { name: 'الرسالة العملية — السيد الحكيم', topic: 'ibadat', desc: 'منهاج الصالحين والفتاوى الميسرة', masala: 'مسألة ٣٤٠: يُشترط في صحة الوضوء طهارة الماء وإباحته وموالاة أفعاله.' },
        { name: 'منهاج الصالحين — الشيخ الفياض', topic: 'muamalat', desc: 'العبادات والمعاملات والأحكام الشرعية', masala: 'مسألة ٢١٨: يصح البيع بالمعاطاة كما يصح بالإيجاب والقبول اللفظيين.' },
        { name: 'منهاج الصالحين — الشيخ بشير النجفي', topic: 'ibadat', desc: 'العبادات والمعاملات • فتاوى معاصرة', masala: 'مسألة ١٩٠: يجب الغسل عند تحقق موجباته مع مراعاة الترتيب أو الارتماس.' },
        { name: 'المسائل المنتخبة — السيد الخوئي', topic: 'ibadat', desc: 'الرسالة العملية المعتمدة في العبادات والمعاملات', masala: 'مسألة ١١٥: يكفي في التيمم ضربة واحدة للوجه والكفين على الأحوط.' },
        { name: 'تحرير الوسيلة — الإمام الخميني', topic: 'muamalat', desc: 'موسوعة فقهية شاملة في العبادات والمعاملات', masala: 'مسألة ١٢: يجب على المكلف تعلم المسائل التي يبتلي بها عادة في يومه.' },
        { name: 'توضيح المسائل — الشيخ الوحيد الخراساني', topic: 'khums', desc: 'أحكام الطهارة والصلاة والخمس', masala: 'مسألة ١٧٤٠: إذا اشترى شيئاً للمؤونة وبقي زائداً إلى رأس السنة وجب تخميسه.' },
        { name: 'منهاج الصالحين — السيد صادق الروحاني', topic: 'ibadat', desc: 'الرسالة العملية الكاملة', masala: 'مسألة ٢٠٤: أوقات الصلوات الخمس محددة شرعاً بين الفجر ومنتصف الليل.' },
        { name: 'توضيح المسائل — السيد صادق الشيرازي', topic: 'ibadat', desc: 'أحكام العبادات والمعاملات', masala: 'مسألة ٩٨: الماء الجاري لا ينجس بملاقاة النجاسة ما لم يتغير لونه أو طعمه أو ريحه.' },
        { name: 'منهاج الصالحين — السيد محمد الصدر', topic: 'muamalat', desc: 'الرسالة العملية • فقه الأخلاق والمعاملات', masala: 'مسألة ٤٠٥: تجب النية في كل عمل عبادي قربة إلى الله تعالى.' },
        { name: 'الفتاوى الواضحة — السيد محمد باقر الصدر', topic: 'ibadat', desc: 'العبادات بأسلوب فقهي حديث', masala: 'قاعدة: الطهارة من الحدث والخبث شرط أساسي لصحة الصلاة.' },
        { name: 'توضيح المسائل — الشيخ مكارم الشيرازي', topic: 'khums', desc: 'الاستفتاءات والأحكام الشرعية الميسرة', masala: 'مسألة ١٤٩٠: أرباح المكاسب تخضع للخمس بعد استثناء مؤونة السنة.' },
        { name: 'توضيح المسائل — السيد شبيري الزنجاني', topic: 'ibadat', desc: 'الرسالة العملية في العبادات والمعاملات', masala: 'مسألة ٣١٠: يستحب الأذان والإقامة قبل الفرائض اليومية.' },
        { name: 'توضيح المسائل — الشيخ صافي الكلبايكاني', topic: 'ibadat', desc: 'الرسالة العملية الكاملة', masala: 'مسألة ٢٢٥: يشترط في صلاة الجماعة عدالة الإمام.' },
        { name: 'توضيح المسائل — الشيخ نوري الهمداني', topic: 'muamalat', desc: 'العبادات والمعاملات والأحكام الاجتماعية', masala: 'مسألة ٦١٠: الربا محرم في المعاملات القرضية والمعاوضية.' },
        { name: 'توضيح المسائل — السيد محمود الهاشمي', topic: 'khums', desc: 'منهاج الصالحين والفقه المقارن', masala: 'مسألة ١١٢٠: يجوز احتساب الدَّين المتعلق بمؤونة السنة من أرباحها.' },
        { name: 'الرسالة العملية — الشيخ جواد التبريزي', topic: 'ibadat', desc: 'منهاج الصالحين في العبادات والمعاملات', masala: 'مسألة ٤٥٠: القصر في السفر مشروط ببلوغ المسافة الشرعية ثمانية فراسخ.' },
        { name: 'توضيح المسائل — الشيخ محمد تقي بهجت', topic: 'ibadat', desc: 'الرسالة العملية والإرشادات السلوكية', masala: 'مسألة ٨٨: الحفاظ على أول وقت الصلاة من أعظم القربات.' },
        { name: 'توضيح المسائل — الشيخ فاضل اللنكراني', topic: 'muamalat', desc: 'الأحكام الشرعية المبسطة', masala: 'مسألة ٧٤٠: الوفاء بالعقود والشروط المشروعة واجب.' },
        { name: 'منهاج الصالحين — السيد عبد الأعلى السبزواري', topic: 'ibadat', desc: 'مهذب الأحكام والرسالة العملية', masala: 'مسألة ٣٠١: تكبيرة الإحرام ركن تبطل الصلاة بتركها عمداً أو سهواً.' },
        { name: 'توضيح المسائل — السيد محمد رضا الكلبيكاني', topic: 'khums', desc: 'الرسالة العملية الكاملة', masala: 'مسألة ١٦٨٠: الخمس واجب في الغنائم والمعادن والكنوز وفاضل المؤونة.' },
        { name: 'العروة الوثقى — السيد محمد كاظم اليزدي', topic: 'ibadat', desc: 'أمهات المسائل الفقهية وتعليقات المراجع', masala: 'مسألة ١: يجب على كل مكلف في عباداته ومعاملاته أن يكون مجتهداً أو مقلداً أو محتاطاً.' },
        { name: 'منهاج الصالحين — السيد محسن الحكيم', topic: 'muamalat', desc: 'الأساس الفقهي للرسائل العملية المعاصرة', masala: 'مسألة ١٤: تقليد الأعلم واجب في موارد الاختلاف في الفتوى.' }
      ];

      var listEl = document.getElementById('fiqh-list');
      var countEl = document.getElementById('fiqh-count');
      var searchInput = document.getElementById('fiqh-search');
      var currentTopic = 'all';

      function render() {
        var q = (searchInput.value || '').trim();
        var filtered = MARAJI.filter(function (m) {
          var topicMatch = currentTopic === 'all' || m.topic === currentTopic;
          var textMatch = !q || m.name.indexOf(q) !== -1 || m.desc.indexOf(q) !== -1 || m.masala.indexOf(q) !== -1;
          return topicMatch && textMatch;
        });

        countEl.textContent = toArabicNum(filtered.length) + ' مرجعاً';
        listEl.innerHTML = '';

        filtered.forEach(function (m) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w-full p-gutter-md flex items-center justify-between gap-gutter-sm text-right hover:bg-light-surface-container-low';
          btn.innerHTML =
            '<div class="flex flex-col min-w-0">' +
              '<span class="font-title text-title-md text-light-on-surface">' + m.name + '</span>' +
              '<span class="font-body text-body-md text-light-on-surface-variant">' + m.desc + '</span>' +
            '</div>' +
            '<span class="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden="true">chevron_left</span>';
          btn.addEventListener('click', function () {
            document.getElementById('preview-marja').textContent = m.name;
            document.getElementById('preview-book').textContent = m.desc;
            document.getElementById('preview-masala').textContent = m.masala;
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
          listEl.appendChild(btn);
        });
      }

      document.querySelectorAll('.fiqh-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          currentTopic = chip.getAttribute('data-topic');
          document.querySelectorAll('.fiqh-chip').forEach(function (c) {
            var active = c.getAttribute('data-topic') === currentTopic;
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

      searchInput.addEventListener('input', render);
      render();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function FiqhRisalah() {
  useEffect(runRisalah, []);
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
              الرسائل الفقهية
            </h1>
            <span className="font-label text-label-sm text-light-secondary tabular-nums">
              رسائل ٢٤ مرجعاً • بحث دون إنترنت
            </span>
          </div>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Offline Search Bar */}
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg px-gutter-md py-2 flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
              search
            </span>
            <input id={'fiqh-search'} type={'search'} placeholder={'ابحث في المسائل الفقهية أو اسم المرجع...'} className="min-w-0 flex-1 bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0" />
          </div>
          {/* Topic Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            <button type={'button'} data-topic={'all'} className="fiqh-chip px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              الكل (٢٤)
            </button>
            <button type={'button'} data-topic={'ibadat'} className="fiqh-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              العبادات
            </button>
            <button type={'button'} data-topic={'muamalat'} className="fiqh-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              المعاملات
            </button>
            <button type={'button'} data-topic={'khums'} className="fiqh-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الخمس والزكاة
            </button>
          </div>
          {/* Active Risalah Preview Card */}
          <section id={'risalah-preview'} aria-label={'الرسالة المختارة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 id={'preview-marja'} className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                منهاج الصالحين — السيد السيستاني
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                متاح دون إنترنت
              </span>
            </div>
            <p id={'preview-book'} className="font-body text-body-md text-light-on-surface-variant text-pretty">
              المجلد الأول (العبادات) • المجلد الثاني والثالث (المعاملات) — مع فهرسة شاملة لأبواب الطهارة والصلاة والصيام والخمس.
            </p>
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-secondary">
                مسألة مختارة (الصلاة):
              </span>
              <p id={'preview-masala'} className="font-body text-body-md text-light-on-surface text-pretty">
                مسألة ٥١٢: من فاتته صلوات يومية وجب عليه قضاؤها، ولا يجب الترتيب إلا بين الظهرين والعشاءين من يوم واحد.
              </p>
            </div>
          </section>
          {/* Maraji List */}
          <section aria-label={'قائمة الرسائل العملية'} className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between px-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">
                الرسائل العملية للمراجع
              </h3>
              <span id={'fiqh-count'} className="font-label text-label-sm text-light-secondary tabular-nums">
                ٢٤ مرجعاً
              </span>
            </div>
            <div id={'fiqh-list'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant">
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
