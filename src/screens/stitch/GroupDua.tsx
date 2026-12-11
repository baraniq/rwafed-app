// @ts-nocheck
// منقول حرفيًا من الستيتش: _31\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadGroup, commitKhatmat, commitFeed } from '../../stitch/group';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toAr(n) {
        return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      var DUA_FEED_KEY = 'tarateel_collective_dua_feed';
      var DEFAULT_FEED = [
        {
          id: 'd1',
          date: '٢٠٢٦/٨/١٩',
          time: '٨:١٣:٤٢ ص',
          cat: 'عام',
          text: 'هل فيك خير؟ روي عن أبي جعفر (عليه السلام) قال: إذا أردت أن تعلم أن فيك خيراً فانظر إلى قلبك، فإن كان يحب أهل طاعة الله ويبغض أهل معصيته ففيك خير والله يحبك وإن كان يبغض أهل طاعة الله ويحب أهل معصيته فليس فيك خير والله يبغضك، والمرء مع من أحب. م/ الكافي ج ٢ ص ١٢٧\n\nأدعو الله أن يستجيب دعوات المسلمين وأن يفرّج كرب المكروبين ويرزق الجميع الخير والبركة. اللَّهُمَّ صلِّ على محمد وآل محمد.',
          count: 15,
          prayed: false
        }
      ];

      function readFeed() { return window.__rwGrp.feed; }

      function writeFeed(items) { commitFeed(items); }

      var feedListEl = document.getElementById('dua-feed-list');

      function renderFeed() {
        var items = readFeed();
        feedListEl.innerHTML = items.map(function (item) {
          return (
            '<article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">' +
              '<div class="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">' +
                '<span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-secondary-container/40 text-light-secondary font-label text-label-sm">' + item.cat + '</span>' +
                '<span class="font-label text-label-sm text-light-on-surface-variant tabular-nums">' + item.date + ' • ' + item.time + '</span>' +
              '</div>' +
              '<p class="font-body text-body-lg text-light-on-surface leading-relaxed whitespace-pre-line">' + item.text + '</p>' +
              '<div class="flex items-center justify-end">' +
                '<button type="button" data-pray-id="' + item.id + '" aria-pressed="' + Boolean(item.prayed) + '" class="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full border transition-colors duration-state-change font-label text-label-sm tabular-nums ' + (item.prayed ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-variant') + '">' +
                  '<span class="material-symbols-outlined text-body-md" style="' + (item.prayed ? "font-variation-settings: 'FILL' 1;" : '') + '" aria-hidden="true">favorite</span>' +
                  '<span>أدعو لك (' + toAr(item.count) + ')</span>' +
                '</button>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        feedListEl.querySelectorAll('[data-pray-id]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-pray-id');
            var items = readFeed();
            items.forEach(function (x) {
              if (x.id === id) {
                x.prayed = !x.prayed;
                x.count += x.prayed ? 1 : -1;
              }
            });
            writeFeed(items);
            renderFeed();
          });
        });
      }

      document.getElementById('create-dua-req-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var bodyEl = document.getElementById('dua-body-input');
        var catEl = document.getElementById('dua-cat-select');
        var text = (bodyEl.value || '').trim();
        if (!text) return;
        var items = readFeed();
        items.unshift({
          id: 'd-' + Date.now(),
          date: 'اليوم',
          time: 'الآن',
          cat: catEl.value,
          text: text,
          count: 1,
          prayed: true
        });
        writeFeed(items);
        bodyEl.value = '';
        renderFeed();
      });

      renderFeed();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function GroupDua() {
  useEffect(() => { let off, alive = true; loadGroup().then((d) => { if (alive) { window.__rwGrp = d; off = runStitch(); } }); return () => { alive = false; if (off) off(); }; }, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-12">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token={'headline-md'}>
              الختمات الجماعية
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate" data-design-text-token={'label-sm'}>
              شارك في ختم القرآن مع المسلمين حول العالم
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-gutter-sm py-1 rounded-full bg-light-surface-variant text-light-primary border border-light-primary/20 font-label text-label-sm shrink-0">
            <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden={'true'}>
            </span>
            <span>
              مباشر
            </span>
          </span>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Segmented Tab Bar (الدعاء الجماعي active) */}
          <div role={'tablist'} aria-label={'أقسام الختمات الجماعية'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
            <a href={'#/s/GroupKhatma'} role={'tab'} aria-selected={'false'} className="inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                menu_book
              </span>
              <span>
                الختمات
              </span>
            </a>
            <span role={'tab'} aria-selected={'true'} className="inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                favorite
              </span>
              <span>
                الدعاء الجماعي
              </span>
            </span>
          </div>
          {/* Card: اطلب دعاءً من الجماعة */}
          <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs" data-design-text-token={'title-md'}>
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden={'true'}>
                send
              </span>
              <span>
                اطلب دعاءً من الجماعة
              </span>
            </h2>
            <form id={'create-dua-req-form'} className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <input id={'dua-author-input'} type={'text'} aria-label={'اسمك اختياري'} placeholder={'اسمك (اختياري)'} className="min-w-0 flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                <label className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface cursor-pointer shrink-0">
                  <input id={'dua-anon-check'} type={'checkbox'} defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                  <span>
                    مجهول
                  </span>
                </label>
              </div>
              <textarea id={'dua-body-input'} rows={2} aria-label={'نص طلب الدعاء'} placeholder={'اكتب حاجتك أو دعاءك ليؤمّن عليه المؤمنون...'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
              <div className="flex items-center justify-between gap-gutter-sm">
                <select id={'dua-cat-select'} aria-label={'تصنيف الدعاء'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full px-gutter-md py-gutter-xs font-label text-label-lg text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20">
                  <option value={'عام'}>
                    عام
                  </option>
                  <option value={'شفاء'}>
                    شفاء
                  </option>
                  <option value={'رزق'}>
                    رزق
                  </option>
                  <option value={'تيسير أمر'}>
                    تيسير أمر
                  </option>
                </select>
                {/* COMPONENT: button-primary */}
                <button data-component-id={'button-primary'} data-component-type={'button'} data-component-variant={'primary'} type={'submit'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm rounded border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    send
                  </span>
                  <span>
                    طلب الدعاء
                  </span>
                </button>
              </div>
            </form>
          </article>
          {/* Collective Prayer Feed */}
          <section id={'dua-feed-list'} aria-label={'طلبات الدعاء الجماعي'} className="flex flex-col gap-gutter-md">
            {/* Populated by JS */}
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
