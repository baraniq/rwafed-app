// @ts-nocheck
// منقول حرفيًا من الستيتش: _45\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadHC } from '../../stitch/hadithData';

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

      var API_ENDPOINT = 'https://dnobqgcnueyhwwpgcotm.supabase.co/rest/v1/rpc/search_hadiths';
      var API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRub2JxZ2NudWV5aHd3cGdjb3RtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk2NzQ0NDMsImV4cCI6MjEwNTI1MDQ0M30.9LBI6qBDVz_j-cT0hkCQClW-FV6JDrWia8e_hW8fukY';

      // Embedded real fallback investigations (used instantly before/without network)
      var RAW_OFFLINE = window.__rwHC;
      var HADITHS = RAW_OFFLINE.map(function (r) {
        return {
          verdict: r.v,
          level: classifyLevel(r.v),
          attributed: r.a,
          date: formatArabicDate(r.d),
          key: r.k || r.q, question: r.q,
          full: r.f
        };
      });
      var totalCount = HADITHS.length;

      function classifyLevel(verdict) {
        var v = (verdict || '').trim();
        if (!v || v === 'غير محدد') return 'neutral';
        if (v.indexOf('مكذوب') !== -1 || v.indexOf('موضوع') !== -1 || v.indexOf('لا أصل') !== -1) return 'fabricated';
        if (v.indexOf('ضعيف') !== -1 || v.indexOf('لا مصدر') !== -1 || v.indexOf('محرف') !== -1) return 'weak';
        if (v.indexOf('صحيح') !== -1 || v.indexOf('معتبر') !== -1 || v.indexOf('متواتر') !== -1) return 'authentic';
        return 'neutral';
      }

      function sanitizeText(txt) {
        return String(txt || '')
          .replace(/✍️[^\n]*/g, '')
          .replace(/https?:\/\/\S+/g, '')
          .trim();
      }

      function formatArabicDate(iso) {
        if (!iso) return '';
        try {
          var d = new Date(iso);
          return new Intl.DateTimeFormat('ar-IQ', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
        } catch (e) {
          return toArabicNum(String(iso).slice(0, 10));
        }
      }

      function getBadgeClass(level) {
        if (level === 'fabricated') return 'bg-light-error text-light-on-error';
        if (level === 'weak') return 'bg-light-tertiary text-light-on-tertiary';
        if (level === 'authentic') return 'bg-light-primary text-light-on-primary';
        return 'bg-light-surface-variant text-light-on-surface-variant';
      }

      function getBorderClass(level) {
        if (level === 'fabricated') return 'border-r-4 border-r-light-error';
        if (level === 'weak') return 'border-r-4 border-r-light-tertiary';
        if (level === 'authentic') return 'border-r-4 border-r-light-primary';
        return 'border-r-4 border-r-light-outline';
      }

      var listEl = document.getElementById('hadith-list');
      var countEl = document.getElementById('hadith-match-count');
      var syncEl = document.getElementById('sync-status');
      var queryInput = document.getElementById('hadith-query');
      var detailCard = document.getElementById('hadith-detail-card');
      var matchMode = 'partial';
      var activeVerdict = '';
      var activeAttributed = '';
      var activeDetail = null;

      document.getElementById('detail-close-btn').addEventListener('click', function () {
        detailCard.classList.add('hidden');
      });

      function buildShareText(h) {
        if (!h) return '';
        var parts = [h.question];
        if (h.attributed) parts.push('المنسوب إلى: ' + h.attributed);
        parts.push('الحكم: ' + h.verdict);
        parts.push(h.full);
        return parts.join('\n\n');
      }

      function copyText(text, labelEl, doneLabel) {
        var resetLabel = labelEl ? labelEl.textContent : '';
        var finish = function () {
          if (!labelEl) return;
          labelEl.textContent = doneLabel;
          setTimeout(function () { labelEl.textContent = resetLabel; }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(finish).catch(finish);
        } else {
          finish();
        }
      }

      document.getElementById('detail-copy-btn').addEventListener('click', function () {
        if (!activeDetail) return;
        copyText(buildShareText(activeDetail), document.getElementById('detail-copy-label'), 'تم النسخ ✓');
      });

      document.getElementById('detail-share-btn').addEventListener('click', function () {
        if (!activeDetail) return;
        var text = buildShareText(activeDetail);
        if (navigator.share) {
          navigator.share({ title: 'تحقيق حديثي — روافد', text: text }).catch(function () {});
        } else {
          copyText(text, document.getElementById('detail-copy-label'), 'تم النسخ للمشاركة ✓');
        }
      });

      function openDetail(h) {
        activeDetail = h; if (window.__rwHCadmin) window.__rwHCadmin(h);
        var badge = document.getElementById('detail-badge');
        badge.textContent = h.verdict;
        badge.className = 'px-gutter-sm py-0.5 rounded-full font-label text-label-sm ' + getBadgeClass(h.level);
        var attrEl = document.getElementById('detail-attributed');
        if (h.attributed) {
          attrEl.textContent = 'المنسوب إلى: ' + h.attributed;
          attrEl.classList.remove('hidden');
        } else {
          attrEl.classList.add('hidden');
        }
        document.getElementById('detail-title').textContent = h.question;
        document.getElementById('detail-body').textContent = h.full;
        document.getElementById('detail-date').textContent = h.date;
        detailCard.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      var loadMoreBtn = document.getElementById('load-more-btn');
      var visibleLimit = 20;

      loadMoreBtn.addEventListener('click', function () {
        visibleLimit += 20;
        render(true);
      });

      function render(keepLimit) {
        if (!keepLimit) visibleLimit = 20;
        var q = (queryInput.value || '').trim();
        var filtered = HADITHS.filter(function (h) {
          if (activeVerdict && h.verdict.indexOf(activeVerdict) === -1) return false;
          if (activeAttributed && h.attributed !== activeAttributed) return false;
          if (!q) return true;
          var haystack = h.question + ' ' + h.full + ' ' + h.verdict + ' ' + (h.attributed || '');
          if (matchMode === 'exact') {
            return haystack.split(/\s+/).indexOf(q) !== -1;
          }
          return haystack.indexOf(q) !== -1;
        });

        countEl.textContent = (q || activeVerdict || activeAttributed)
          ? toArabicNum(filtered.length) + ' تحقيقاً مطابقاً'
          : toArabicNum(HADITHS.length) + ' تحقيقاً';

        listEl.innerHTML = '';
        if (!filtered.length) {
          loadMoreBtn.classList.add('hidden');
          listEl.innerHTML = '<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">لا توجد تحقيقات مطابقة لهذا التحديد.</div>';
          return;
        }
        var slice = filtered.slice(0, visibleLimit);
        if (filtered.length > visibleLimit) {
          loadMoreBtn.textContent = 'عرض المزيد (' + toArabicNum(filtered.length - visibleLimit) + ' متبقٍ)';
          loadMoreBtn.classList.remove('hidden');
        } else {
          loadMoreBtn.classList.add('hidden');
        }
        slice.forEach(function (h) {
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'w-full text-right bg-light-surface-container-lowest border border-light-outline-variant ' +
            getBorderClass(h.level) + ' rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-low';
          card.innerHTML =
            '<div class="flex items-center justify-between gap-2 w-full">' +
              '<div class="flex items-center gap-2 min-w-0">' +
                '<span class="px-gutter-sm py-0.5 rounded-full font-label text-label-sm shrink-0 ' + getBadgeClass(h.level) + '">' + h.verdict + '</span>' +
                (h.attributed ? '<span class="font-label text-label-sm text-light-secondary truncate">' + h.attributed + '</span>' : '') +
              '</div>' +
              '<span class="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">' + h.date + '</span>' +
            '</div>' +
            '<p class="font-body text-body-md text-light-on-surface text-pretty">' + h.question + '</p>';
          card.addEventListener('click', function () { openDetail(h); });
          listEl.appendChild(card);
        });
      }

      function fetchLiveHadiths(q) {
        fetch(API_ENDPOINT, {
          method: 'POST',
          headers: {
            'apikey': API_KEY,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            q: q || null,
            p_verdict: activeVerdict || null,
            p_attributed: activeAttributed || null,
            p_kind: 'تحقيق',
            p_limit: q ? 20 : 100,
            p_offset: 0
          })
        })
          .then(function (res) {
            if (!res.ok) throw new Error('network');
            return res.json();
          })
          .then(function (rows) {
            if (!Array.isArray(rows) || !rows.length) return;
            var existing = {};
            HADITHS.forEach(function (item) { existing[item.question] = true; });
            var added = 0;
            rows
              .filter(function (r) { return r.hadith_text || r.answer; })
              .reverse()
              .forEach(function (r) {
                var question = r.hadith_text ? '«' + r.hadith_text + '»' : 'تحقيق حديثي';
                if (existing[question]) return;
                existing[question] = true; window.__rwHCnew.push({ v: (r.verdict || 'غير محدد').trim(), a: r.attributed_to || '', d: String(r.posted_at || '').slice(0, 10), q: question, f: sanitizeText(r.answer) || 'لم يُضف نص التحقيق بعد.' });
                var rawVerdict = (r.verdict || '').trim();
                var displayVerdict = (!rawVerdict || rawVerdict === 'غير محدد') ? 'اقرأ التحقيق' : rawVerdict;
                HADITHS.unshift({
                  verdict: displayVerdict,
                  level: classifyLevel(rawVerdict),
                  attributed: r.attributed_to || '',
                  date: formatArabicDate(r.posted_at),
                  question: question,
                  full: sanitizeText(r.answer) || 'لم يُضف نص التحقيق بعد.'
                });
                added++;
              });
            try { var dl = JSON.parse(localStorage.getItem('rw_hc_delta') || '[]'), sq = {}; dl.forEach(function (x) { sq[x.q] = 1; }); window.__rwHCnew.forEach(function (x) { if (!sq[x.q]) dl.push(x); }); localStorage.setItem('rw_hc_delta', JSON.stringify(dl)); } catch (e) {}
            syncEl.textContent = 'يعمل بدون إنترنت • محدّث تلقائياً';
            if (added > 0) render(true);
          })
          .catch(function () {
            syncEl.textContent = 'يعمل بدون إنترنت • ' + toArabicNum(HADITHS.length) + ' تحقيقاً محفوظاً';
          });
      }

      document.querySelectorAll('.match-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          matchMode = btn.getAttribute('data-match');
          document.querySelectorAll('.match-btn').forEach(function (b) {
            var active = b.getAttribute('data-match') === matchMode;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('text-light-on-surface-variant', !active);
          });
          render();
        });
      });

      document.querySelectorAll('.verdict-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeVerdict = chip.getAttribute('data-verdict') || '';
          document.querySelectorAll('.verdict-chip').forEach(function (c) {
            var active = (c.getAttribute('data-verdict') || '') === activeVerdict;
            c.classList.toggle('bg-light-primary', active);
            c.classList.toggle('text-light-on-primary', active);
            c.classList.toggle('bg-light-surface-container-low', !active);
            c.classList.toggle('border', !active);
            c.classList.toggle('border-light-outline-variant', !active);
            c.classList.toggle('text-light-on-surface-variant', !active);
          });
          render();
          fetchLiveHadiths((queryInput.value || '').trim());
        });
      });

      document.querySelectorAll('.attr-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          activeAttributed = chip.getAttribute('data-attributed') || '';
          document.querySelectorAll('.attr-chip').forEach(function (c) {
            var active = (c.getAttribute('data-attributed') || '') === activeAttributed;
            c.classList.toggle('bg-light-secondary-container', active);
            c.classList.toggle('text-light-on-secondary-container', active);
            c.classList.toggle('bg-light-surface-container-low', !active);
            c.classList.toggle('border', !active);
            c.classList.toggle('border-light-outline-variant', !active);
            c.classList.toggle('text-light-on-surface-variant', !active);
          });
          render();
          fetchLiveHadiths((queryInput.value || '').trim());
        });
      });

      var searchTimer = null;
      function handleSearch() {
        render();
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          fetchLiveHadiths((queryInput.value || '').trim());
        }, 350);
      }

      document.getElementById('check-hadith-btn').addEventListener('click', function () {
        fetchLiveHadiths((queryInput.value || '').trim());
      });
      queryInput.addEventListener('input', handleSearch);

      render();
      fetchLiveHadiths('');
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function HadithChecker() {
  useEffect(() => { let off, alive = true; loadHC().then(() => { if (alive) off = runStitch(); }); return () => { alive = false; if (off) off(); }; }, []);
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
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              كاشف الحديث
            </h1>
            <span className="font-label text-label-sm text-light-secondary">
              تحقّق من حال الحديث ومصدره – بنصّ التحقيق كاملاً
            </span>
          </div>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {/* Search & Match Mode Card */}
          <section aria-label={'البحث في التحقيقات'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <input id={'hadith-query'} type={'search'} placeholder={'ابحث في نص الحديث أو التحقيق...'} className="min-w-0 flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" />
              <button id={'check-hadith-btn'} type={'button'} aria-label={'بحث'} className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  search
                </span>
              </button>
            </div>
            {/* جزء من كلمة | كلمة كاملة */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
              <button type={'button'} data-match={'partial'} className="match-btn py-1.5 px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg">
                جزء من كلمة
              </button>
              <button type={'button'} data-match={'exact'} className="match-btn py-1.5 px-gutter-sm rounded-full text-light-on-surface-variant font-label text-label-lg">
                كلمة كاملة
              </button>
            </div>
            <div className="flex items-center justify-between px-1">
              <span id={'sync-status'} className="font-label text-label-sm text-light-on-surface-variant">
                تحديث تلقائي للتحقيقات المعتمدة
              </span>
              <span id={'hadith-match-count'} className="font-mono text-label-sm text-light-primary tabular-nums">
                ٥ تحقيقات
              </span>
            </div>
          </section>
          {/* Quick Filter Chips: Verdict & Attributed Personality */}
          <section aria-label={'تصفية التحقيقات'} className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-1">
              <button type={'button'} data-verdict={''} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shrink-0">
                الكل
              </button>
              <button type={'button'} data-verdict={'مكذوب'} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-lg shrink-0">
                مكذوب
              </button>
              <button type={'button'} data-verdict={'لا أصل له'} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-lg shrink-0">
                لا أصل له
              </button>
              <button type={'button'} data-verdict={'معتبر'} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-lg shrink-0">
                معتبر
              </button>
              <button type={'button'} data-verdict={'صحيح'} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-lg shrink-0">
                صحيح
              </button>
              <button type={'button'} data-verdict={'ضعيف'} className="verdict-chip px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-lg shrink-0">
                ضعيف
              </button>
            </div>
            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-1">
              <button type={'button'} data-attributed={''} className="attr-chip px-gutter-sm py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                جميع المنسوب إليهم
              </button>
              <button type={'button'} data-attributed={'النبي محمد (ص)'} className="attr-chip px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-sm shrink-0">
                النبي محمد (ص)
              </button>
              <button type={'button'} data-attributed={'الإمام علي (ع)'} className="attr-chip px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-sm shrink-0">
                الإمام علي (ع)
              </button>
              <button type={'button'} data-attributed={'الإمام الصادق (ع)'} className="attr-chip px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface-variant font-label text-label-sm shrink-0">
                الإمام الصادق (ع)
              </button>
            </div>
          </section>
          {/* Full Investigation Reader (shown when clicking a card) */}
          <section id={'hadith-detail-card'} aria-label={'نص التحقيق كاملاً'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span id={'detail-badge'} className="px-gutter-sm py-0.5 rounded-full font-label text-label-sm">
              </span>
              <button id={'detail-close-btn'} type={'button'} aria-label={'إغلاق التحقيق'} className="w-8 h-8 rounded bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  close
                </span>
              </button>
            </div>
            <span id={'detail-attributed'} className="hidden font-label text-label-sm text-light-secondary">
            </span>
            <h2 id={'detail-title'} className="font-title text-title-md text-light-on-surface text-pretty">
            </h2>
            <p id={'detail-body'} className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty whitespace-pre-line">
            </p>
            <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
              <span id={'detail-date'} className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              </span>
              <div className="flex items-center gap-gutter-xs">
                <button id={'detail-copy-btn'} type={'button'} className="inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    content_copy
                  </span>
                  <span id={'detail-copy-label'}>
                    نسخ التحقيق
                  </span>
                </button>
                <button id={'detail-share-btn'} type={'button'} className="inline-flex items-center gap-1 px-gutter-sm py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    share
                  </span>
                  <span>
                    مشاركة
                  </span>
                </button>
              </div>
            </div>
          </section>
          {/* Color-coded Results List */}
          <div id={'hadith-list'} className="flex flex-col gap-gutter-sm">
          </div>
          <button id={'load-more-btn'} type={'button'} className="hidden w-full py-2.5 px-gutter-md rounded-lg bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-lg hover:bg-light-surface-container">
            عرض المزيد من التحقيقات
          </button>
        </main>
      </div>
    </div>
    </>
  );
}
