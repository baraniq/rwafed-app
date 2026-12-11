// سكربت شاشة المصحف منقول حرفيًا من الستيتش (_69/code.html) مع: تتبّع المؤقتات للتنظيف، وروابط المسارات، ومعلومات الصفحة الحقيقية
// @ts-nocheck
import { act as ayahAct, searchAll, applyColors, applyBookmarks } from './ayahOptions';
import { go as rwGo } from '../lib/router';
import * as player from '../lib/player';
import { settings as rwSettings } from '../lib/store';
export function runMushaf69(opts) {
  var timers = [], intervals = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); timers.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); intervals.push(id); return id; };

      var dots = document.querySelectorAll('.tajweed-dot');
      var spans = document.querySelectorAll('.tj');
      var ruleLabel = document.getElementById('tajweed-rule-label');
      var mushafPageText = document.getElementById('mushaf-page-text');
      var activeRule = null;
      var tajweedTimer = null;
      var tajweedCountdown = null;
      var arDigits = ['٠', '١', '٢', '٣', '٤', '٥'];

      function clearTajweedFocus() {
        if (tajweedTimer) { clearTimeout(tajweedTimer); tajweedTimer = null; }
        if (tajweedCountdown) { clearInterval(tajweedCountdown); tajweedCountdown = null; }
        activeRule = null;
        if (ruleLabel) ruleLabel.textContent = 'المس أي لون لعرض حكمه';
        if (mushafPageText) mushafPageText.classList.remove('tajweed-focus-mode');
        dots.forEach(function (d) {
          d.setAttribute('aria-pressed', 'false');
          d.style.transform = 'scale(1)';
        });
        spans.forEach(function (s) {
          s.classList.remove('tajweed-active', 'tajweed-dim');
          s.style.backgroundColor = '';
        });
      }

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          var rule = dot.getAttribute('data-rule');
          var name = dot.getAttribute('data-rule-name');

          if (activeRule === rule) {
            clearTajweedFocus();
            return;
          }

          if (tajweedTimer) clearTimeout(tajweedTimer);
          if (tajweedCountdown) clearInterval(tajweedCountdown);

          activeRule = rule;
          var secsLeft = 5;
          if (ruleLabel) ruleLabel.textContent = arDigits[secsLeft] + ' ث • ' + name;
          if (mushafPageText) mushafPageText.classList.add('tajweed-focus-mode');

          dots.forEach(function (d) {
            var isMatch = d.getAttribute('data-rule') === rule;
            d.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
            d.style.transform = isMatch ? 'scale(1.25)' : 'scale(0.9)';
          });

          spans.forEach(function (s) {
            if (s.getAttribute('data-tajweed') === rule) {
              s.classList.add('tajweed-active');
              s.classList.remove('tajweed-dim');
              s.style.backgroundColor = 'rgba(184, 134, 11, 0.16)';
            } else {
              s.classList.remove('tajweed-active');
              s.classList.add('tajweed-dim');
              s.style.backgroundColor = '';
            }
          });

          tajweedCountdown = setInterval(function () {
            secsLeft -= 1;
            if (secsLeft > 0 && ruleLabel) {
              ruleLabel.textContent = (arDigits[secsLeft] || secsLeft) + ' ث • ' + name;
            }
          }, 1000);

          tajweedTimer = setTimeout(clearTajweedFocus, 5000);
        });
      });

      var legendToggle = document.getElementById('toggle-tajweed-legend');
      if (legendToggle) {
        legendToggle.addEventListener('click', function () {
          window.dispatchEvent(new CustomEvent('rw:tajweed-wheel')); // عجلة الأحكام الدائرية (ستيتش)
        });
      }

      var hideBtn = document.getElementById('toggle-hide-verses');
      var pageText = document.getElementById('mushaf-page-text');
      var hidden = false;
      if (hideBtn && pageText) {
        hideBtn.addEventListener('click', function () {
          hidden = !hidden;
          hideBtn.setAttribute('aria-pressed', hidden ? 'true' : 'false');
          pageText.style.opacity = hidden ? '0.12' : '1';
        });
      }

      var ayahItems = document.querySelectorAll('.ayah-item');
      var ayahSheet = document.getElementById('ayah-action-sheet');
      var selectedAyahLabel = document.getElementById('selected-ayah-label');
      var closeAyahSheet = document.getElementById('close-ayah-sheet');
      var ayahStatus = document.getElementById('ayah-action-status');
      var currentAyah = null;

      function clearAyahSelection() {
        ayahItems.forEach(function (el) {
          el.classList.remove('rw-hl');
        });
        currentAyah = null;
        window.dispatchEvent(new CustomEvent('rw:ayah-menu-close'));
        if (ayahSheet) ayahSheet.classList.add('hidden');
        if (ayahStatus) ayahStatus.classList.add('hidden');
      }

      // كما في ستيتش: الضغط المطول (ثانيتان) على الآية يفتح قائمتها؛ اللمسة العابرة لا تفتح شيئًا
      var pressTimer = 0, pressX = 0, pressY = 0, justPressed = false;
      function selectAyah(item) {
          if (currentAyah && item.classList.contains('rw-hl') && currentAyah.getAttribute('data-ayah-id') === item.getAttribute('data-ayah-id')) {
            clearAyahSelection();
            return;
          }
          ayahItems.forEach(function (el) {
            el.classList.remove('rw-hl');
          });
          currentAyah = item;
          if (!player.state().playing) { lastPid = item.getAttribute('data-ayah-id') || lastPid; player.select(lastPid); }
          document.querySelectorAll('.ayah-item.rw-said, .ayah-item.rw-cur').forEach(function (el) { el.classList.remove('rw-said', 'rw-cur'); });
          if (rwSettings.get().mushafHaptics && navigator.vibrate) navigator.vibrate(8);
          // كلمات الآية الواحدة عناصر متعددة في سطور المصحف: تُظلَّل كلها
          document.querySelectorAll('.ayah-item[data-ayah-id="' + item.getAttribute('data-ayah-id') + '"]').forEach(function (el) { el.classList.add('rw-hl'); });
          if (selectedAyahLabel) {
            selectedAyahLabel.textContent = item.getAttribute('data-ayah-label') || 'الآية المحددة';
          }
          var ayahTafsirLink = document.getElementById('ayah-tafsir-link');
          var ayahId = item.getAttribute('data-ayah-id') || '';
          if (ayahTafsirLink && !ayahTafsirLink.dataset.rwb) { ayahTafsirLink.dataset.rwb = '1'; ayahTafsirLink.addEventListener('click', function (e) { e.preventDefault(); if (!ayahId) return; ayahAct('تفسير الآية', { ayahId: ayahId, ayahName: selectedAyahLabel ? selectedAyahLabel.textContent : '', btn: ayahTafsirLink, textOf: opts.textOf, tjOf: opts.tjOf, startAudio: function () {}, setRepeat: function () {}, getRepeat: function () { return 0; }, setRange: function () {}, nav: function (pg) { rwGo('mushaf?page=' + pg); } }); }); }
          if (ayahTafsirLink) {
            ayahTafsirLink.href = ayahId ? ('#/s/Tafsir?ayah=' + encodeURIComponent(ayahId)) : '#/s/Tafsir';
          }
          var ayahDetailsLink = document.getElementById('ayah-details-link');
          if (ayahDetailsLink) ayahDetailsLink.href = ayahId ? ('#/ayah?ayah=' + encodeURIComponent(ayahId)) : '#/ayah';
          if (ayahStatus) ayahStatus.classList.add('hidden');
          if (ayahSheet) { ayahSheet.classList.add('rw-pop'); ayahSheet.classList.remove('hidden'); }
          var rr = item.getBoundingClientRect();
          window.dispatchEvent(new CustomEvent('rw:ayah-menu', { detail: { top: rr.bottom, bottom: rr.top, x: pressX, y: pressY } }));
      }
      ayahItems.forEach(function (item) {
        item.addEventListener('pointerdown', function (e) {
          clearTimeout(pressTimer); pressX = e.clientX; pressY = e.clientY; justPressed = false;
          pressTimer = window.setTimeout(function () { justPressed = true; selectAyah(item); }, 2000);
        });
        item.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - pressX) > 10 || Math.abs(e.clientY - pressY) > 10) clearTimeout(pressTimer); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { item.addEventListener(n, function () { clearTimeout(pressTimer); }); });
        item.addEventListener('contextmenu', function (e) { e.preventDefault(); clearTimeout(pressTimer); justPressed = true; selectAyah(item); });
        item.addEventListener('click', function () {
          if (justPressed) { justPressed = false; return; }
          if (item.classList.contains('rw-hl')) clearAyahSelection();
        });
      });

      if (closeAyahSheet) {
        closeAyahSheet.addEventListener('click', clearAyahSelection);
      }

      var detailDrawer = document.getElementById('ayah-detail-drawer');
      var detailTitle = document.getElementById('detail-drawer-title');
      var closeDetailDrawer = document.getElementById('close-detail-drawer');
      var wordSearchBox = document.getElementById('word-search-box');
      var wordSearchInput = document.getElementById('word-search-input');
      var detailList = document.getElementById('detail-drawer-list');
      // كل خيار نافذة منفصلة: تُنقل اللوحة الفرعية إلى طبقة فوق الصفحة بخلفية معتمة
      var rwOv = null;
      if (detailDrawer) {
        rwOv = document.createElement('div');
        rwOv.id = 'ayah-modal-overlay';
        rwOv.style.cssText = 'position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.62);display:none;align-items:center;justify-content:center;padding:16px';
        var box = document.createElement('div');
        box.style.cssText = 'width:100%;max-width:420px;max-height:80vh;overflow-y:auto;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.5)';
        rwOv.appendChild(box); box.appendChild(detailDrawer); document.body.appendChild(rwOv);
        detailDrawer.style.maxHeight = 'none';
        var sync = function () { var open = !detailDrawer.classList.contains('hidden'); rwOv.style.display = open ? 'flex' : 'none'; if (open && ayahSheet) { /* تبقى بطاقة الخيارات خلف النافذة */ } };
        new MutationObserver(sync).observe(detailDrawer, { attributes: true, attributeFilter: ['class'] });
        rwOv.addEventListener('click', function (e) { if (e.target === rwOv) detailDrawer.classList.add('hidden'); });
        sync();
      }

      var similarAyahsMap = {
        'ghashiyah-23': [
          { ref: 'الليل • آية ١٦', text: 'الَّذِي كَذَّبَ وَتَوَلَّىٰ', match: 'وَتَوَلَّىٰ' },
          { ref: 'القيامة • آية ٣٢', text: 'وَلَٰكِن كَذَّبَ وَتَوَلَّىٰ', match: 'وَتَوَلَّىٰ' }
        ],
        'ghashiyah-25': [
          { ref: 'البقرة • آية ٤٦', text: 'الَّذِينَ يَظُنُّونَ أَنَّهُم مُّلَاقُو رَبِّهِمْ وَأَنَّهُمْ إِلَيْهِ رَاجِعُونَ', match: 'إِلَيْهِ' },
          { ref: 'المؤمنون • آية ١١٥', text: 'وَأَنَّكُمْ إِلَيْنَا لَا تُرْجَعُونَ', match: 'إِلَيْنَا' }
        ],
        'fajr-1': [
          { ref: 'التكوير • آية ١٨', text: 'وَالصُّبْحِ إِذَا تَنَفَّسَ', match: 'وَالصُّبْحِ' },
          { ref: 'المدثر • آية ٣٤', text: 'وَالصُّبْحِ إِذَا أَسْفَرَ', match: 'وَالصُّبْحِ' }
        ],
        'fajr-21': [
          { ref: 'الحاقة • آية ١٤', text: 'وَحُمِلَتِ الْأَرْضُ وَالْجِبَالُ فَدُكَّتَا دَكَّةً وَاحِدَةً', match: 'الْأَرْضُ' },
          { ref: 'الزلزلة • آية ١', text: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا', match: 'الْأَرْضُ' }
        ]
      };

      var defaultSimilar = [
        { ref: 'الشمس • آية ١', text: 'وَالشَّمْسِ وَضُحَاهَا', match: 'وَالشَّمْسِ' },
        { ref: 'الضحى • آية ١', text: 'وَالضُّحَىٰ ﴿١﴾ وَاللَّيْلِ إِذَا سَجَىٰ', match: 'وَالضُّحَىٰ' }
      ];

      function highlightTargetWord(text, term) {
        if (!term) return text;
        var idx = text.indexOf(term);
        if (idx === -1) return text;
        return text.slice(0, idx) + '<mark class="bg-dark-surface-variant text-dark-primary rounded px-1 ring-1 ring-accent">' + text.slice(idx, idx + term.length) + '</mark>' + text.slice(idx + term.length);
      }

      function renderWordSearchResults(query) {
        if (!detailList) return;
        detailList.innerHTML = '';
        searchAll(query, detailList, function (pg) { rwGo('mushaf?page=' + pg); });
        return;
        var matches = [];
        // خط المصحف رموز لا نص: يُبحث في نص آيات الصفحة (opts.ayat) بدل نص العناصر
        opts.ayat.forEach(function (a) {
          var raw = a.text;
          var label = a.label;
          if (!query || raw.indexOf(query) !== -1) {
            matches.push({ ref: label, text: raw });
          }
        });
        if (matches.length === 0) {
          detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد نتائج مطابقة</span>';
          return;
        }
        matches.slice(0, 4).forEach(function (m) {
          var row = document.createElement('div');
          row.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5';
          row.innerHTML = '<span class="font-label text-label-sm text-dark-primary">' + m.ref + '</span><span class="font-quran text-body-md text-dark-on-surface truncate">' + highlightTargetWord(m.text, query) + '</span>';
          detailList.appendChild(row);
        });
      }

      function renderSimilarResults(ayahId) {
        if (!detailList) return;
        detailList.innerHTML = '';
        var items = similarAyahsMap[ayahId] || [];
        if (!items.length) { detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد بيانات للآيات المتشابهة بعد</span>'; return; }
        items.forEach(function (m) {
          var row = document.createElement('div');
          row.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5';
          row.innerHTML = '<span class="font-label text-label-sm text-dark-primary">' + m.ref + '</span><span class="font-quran text-body-md text-dark-on-surface">' + highlightTargetWord(m.text, m.match) + '</span>';
          detailList.appendChild(row);
        });
      }

      var irabMap = {
        'ghashiyah-23': [
          { word: 'إِلَّا', parse: 'أداة استثناء' },
          { word: 'مَن تَوَلَّىٰ', parse: 'اسم موصول في محل نصب مستثنى، وجملة «تولى» صلة الموصول' },
          { word: 'وَكَفَرَ', parse: 'الواو عاطفة، «كفر» فعل ماضٍ مبني على الفتح' }
        ],
        'fajr-1': [
          { word: 'وَالْفَجْرِ', parse: 'الواو حرف جر وقسم، «الفجرِ» اسم مجرور وعلامة جره الكسرة الظاهرة' }
        ],
        'fajr-2': [
          { word: 'وَلَيَالٍ عَشْرٍ', parse: 'معطوف على «الفجر» مجرور وعلامة جره الكسرة المقدرة على الياء المحذوفة، و«عشرٍ» نعت مجرور' }
        ],
        'fajr-5': [
          { word: 'هَلْ', parse: 'حرف استفهام تقريري لا محل له من الإعراب' },
          { word: 'قَسَمٌ', parse: 'مبتدأ مؤخر مرفوع وعلامة رفعه الضمة، و«في ذلك» خبر مقدم' },
          { word: 'لِّذِي حِجْرٍ', parse: 'اللام حرف جر، «ذي» اسم مجرور بالياء لأنه من الأسماء الخمسة، و«حجر» مضاف إليه' }
        ]
      };

      var tajweedRuleTitles = {
        lazim: { title: 'مد لازم (٦ حركات)', color: '#F87171', desc: 'يمد ست حركات لزوماً لاجتماع السكون الأصلي بعد حرف المد.' },
        wajib: { title: 'مد واجب متصل (٤–٥ حركات)', color: '#F87171', desc: 'يمد أربع أو خمس حركات لوقوع الهمزة بعد حرف المد في كلمة واحدة.' },
        jaiz: { title: 'مد جائز / عارض للسكون (٢–٤–٦)', color: '#FB923C', desc: 'يجوز مده حركتين أو أربعاً أو ستاً عند الوقف أو الانفصال.' },
        tabii: { title: 'مد طبيعي (حركتان)', color: '#FBBF24', desc: 'يمد بمقدار حركتين فقط دون همز أو سكون بعده.' },
        ghunna: { title: 'إخفاء وغنة (حركتان)', color: '#C2A68E', desc: 'نطق النون الساكنة أو التنوين أو الميم المشددة بغنة بمقدار حركتين.' },
        idgham: { title: 'إدغام وما لا يُلفظ', color: '#94A3B8', desc: 'إدخال النون الساكنة أو التنوين في اللام أو الراء إدغاماً كاملاً، أو ما لا يُنطق به في الدرج.' },
        silent: { title: 'حرف لا يُلفظ', color: '#94A3B8', desc: 'همزة الوصل أو الألف الفارقة وما لا يُنطق به في الدرج.' },
        tafkhim: { title: 'تفخيم', color: '#60A5FA', desc: 'تغليظ صوت الحرف عند النطق به كحروف الاستعلاء والراء المفخمة.' },
        qalqala: { title: 'قلقلة', color: '#38BDF8', desc: 'اضطراب المخرج عند النطق بأحد حروف (قطب جد) الساكنة.' }
      };

      function renderIrabResults(ayahId) {
        if (!detailList) return;
        detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">جارٍ تحميل الإعراب…</span>';
        var pr = String(ayahId).split('-');
        fetch('/data/irab/detailed/' + pr[0] + '.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (j) {
        var items = ((j && j[pr[1]]) || []).map(function (x) { return { word: x[0], parse: x[1] }; });
        detailList.innerHTML = '';
        if (!items.length) { detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد بيانات إعراب لهذه الآية بعد</span>'; return; }
        detailList.insertAdjacentHTML('beforeend', '<span class="font-label text-label-sm text-dark-primary text-center">من إعراب القرآن الكريم للكرباسي</span>');
        items.forEach(function (m) {
          var row = document.createElement('div');
          row.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5';
          row.innerHTML = '<span class="font-quran text-body-md text-dark-primary">' + m.word + '</span><span class="font-body text-body-md text-dark-on-surface">' + m.parse + '</span>';
          detailList.appendChild(row);
        });
        });
      }

      function renderTajweedLessons(ayahEl) {
        if (!detailList) return;
        detailList.innerHTML = '';
        var seen = {};
        if (ayahEl) {
          (function () { var box = document.createElement('div'); box.innerHTML = opts.tjOf(ayahEl.getAttribute('data-ayah-id')); return box; })().querySelectorAll('.tj').forEach(function (sp) {
            var rule = sp.getAttribute('data-tajweed');
            if (rule && !seen[rule]) {
              seen[rule] = sp.textContent.trim();
            }
          });
        }
        var keys = Object.keys(seen);
        if (keys.length === 0) {
          detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد أحكام مسجلة لهذه الآية</span>';
          return;
        }
        keys.forEach(function (k) {
          var info = tajweedRuleTitles[k] || { title: k, color: '#4E3B2B', desc: '' };
          var row = document.createElement('div');
          row.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5';
          row.innerHTML = '<div class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ' + info.color + ';"></span><span class="font-label text-label-sm font-semibold" style="color: ' + info.color + ';">' + info.title + ' — مثال: «' + seen[k] + '»</span></div><span class="font-label text-label-sm text-dark-on-surface-variant">' + info.desc + '</span>';
          detailList.appendChild(row);
        });
      }

      if (closeDetailDrawer && detailDrawer) {
        closeDetailDrawer.addEventListener('click', function () {
          detailDrawer.classList.add('hidden');
        });
      }

      if (wordSearchInput) {
        wordSearchInput.addEventListener('input', function () {
          renderWordSearchResults(wordSearchInput.value.trim());
        });
      }

      (function () { var proto = document.querySelector('.ayah-opt[data-action="بحث"]'); if (proto && !document.querySelector('.ayah-opt[data-action="موقع الآية"]')) { var nb = proto.cloneNode(true); nb.setAttribute('data-action', 'موقع الآية'); var ic = nb.querySelector('.material-symbols-outlined'); if (ic) ic.textContent = 'pin_drop'; var tx = nb.querySelectorAll('span'); if (tx.length) tx[tx.length - 1].textContent = 'الموقع'; proto.parentElement.appendChild(nb); } })();
      document.querySelectorAll('.ayah-opt[data-action]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var actionName = btn.getAttribute('data-action');
          var ayahName = selectedAyahLabel ? selectedAyahLabel.textContent : '';
          var ayahId = currentAyah ? currentAyah.getAttribute('data-ayah-id') : '';

          var ayahNoteBox = document.getElementById('ayah-note-box');
          if (ayahNoteBox) ayahNoteBox.classList.add('hidden');
          if (ayahAct(actionName, { ayahId: ayahId, ayahName: ayahName, detailDrawer: detailDrawer, detailTitle: detailTitle, detailList: detailList, wordSearchBox: wordSearchBox, ayahNoteBox: ayahNoteBox, ayahStatus: ayahStatus, currentAyah: currentAyah, btn: btn, textOf: opts.textOf, startAudio: function () { if (ayahSheet) ayahSheet.classList.add('hidden'); var mp = document.getElementById('mushaf-mini-player'); if (mp) mp.classList.remove('hidden'); var ma = document.getElementById('mini-player-ayah'); if (ma) ma.textContent = ayahName; startAudio(); }, tjOf: opts.tjOf, setRepeat: function (n, g) { player.setRepeat(n); }, getRepeat: function () { return player.state().rpt; }, setRange: function (id) { /* النطاق صار يُضبط من زر «حتى نهاية…» في المشغّل */ }, nav: function (pg) { rwGo('mushaf?page=' + pg); } })) return;

          if ((actionName === 'البحث عن كلمة' || actionName === 'بحث') && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'البحث عن كلمة';
            wordSearchBox.classList.remove('hidden');
            detailDrawer.classList.remove('hidden');
            if (wordSearchInput) {
              wordSearchInput.value = '';
              wordSearchInput.focus();
            }
            renderWordSearchResults('');
            return;
          }

          if (actionName === 'الآيات المتشابهة' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'الآيات المتشابهة (شبيهه)';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            renderSimilarResults(ayahId);
            return;
          }

          if (actionName === 'إعراب الآية' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'إعراب الآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            renderIrabResults(ayahId);
            return;
          }

          if (actionName === 'دروس التجويد' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'دروس التجويد في الآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            renderTajweedLessons(currentAyah);
            return;
          }

          if (actionName === 'إضافة ملاحظة' && detailDrawer && detailTitle && wordSearchBox && ayahNoteBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'ملاحظات على ' + ayahName;
            wordSearchBox.classList.add('hidden');
            ayahNoteBox.classList.remove('hidden');
            detailDrawer.classList.remove('hidden');
            window.__ayahNotes = window.__ayahNotes || {};
            var noteInput = document.getElementById('ayah-note-input');
            var saveNoteBtn = document.getElementById('save-ayah-note');
            function drawNotes() {
              if (!detailList) return;
              detailList.innerHTML = '';
              var list = window.__ayahNotes[ayahId] || [];
              if (list.length === 0) {
                detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد ملاحظات محفوظة لهذه الآية بعد</span>';
                return;
              }
              list.forEach(function (txt) {
                var row = document.createElement('div');
                row.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 font-label text-label-sm text-dark-on-surface';
                row.textContent = txt;
                detailList.appendChild(row);
              });
            }
            drawNotes();
            if (saveNoteBtn && noteInput) {
              saveNoteBtn.onclick = function () {
                var val = noteInput.value.trim();
                if (!val) return;
                window.__ayahNotes[ayahId] = window.__ayahNotes[ayahId] || [];
                window.__ayahNotes[ayahId].unshift(val);
                noteInput.value = '';
                drawNotes();
              };
            }
            return;
          }

          if (actionName === 'إضافة إلى مجموعات' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'إضافة إلى المجموعات';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            window.__ayahCollections = window.__ayahCollections || {};
            var collections = ['آيات التدبر', 'مختارات سورة الفجر', 'آيات الحفظ اليومي', 'أدعية ومواعظ'];
            window.__ayahCollections[ayahId] = window.__ayahCollections[ayahId] || {};
            function drawCollections() {
              if (!detailList) return;
              detailList.innerHTML = '';
              collections.forEach(function (colName) {
                var checked = !!window.__ayahCollections[ayahId][colName];
                var btnCol = document.createElement('button');
                btnCol.type = 'button';
                btnCol.className = 'w-full flex items-center justify-between gap-gutter-xs px-gutter-sm py-1 rounded border ' + (checked ? 'bg-dark-surface-variant border-accent text-dark-primary' : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface');
                btnCol.innerHTML = '<span class="font-label text-label-sm">' + colName + '</span><span class="material-symbols-outlined text-body-md" aria-hidden="true">' + (checked ? 'check_circle' : 'add_circle_outline') + '</span>';
                btnCol.addEventListener('click', function () {
                  window.__ayahCollections[ayahId][colName] = !window.__ayahCollections[ayahId][colName];
                  drawCollections();
                });
                detailList.appendChild(btnCol);
              });
            }
            drawCollections();
            return;
          }

          if (actionName === 'تلوين الآية' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'تلوين الآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            if (detailList) {
              detailList.innerHTML = '';
              var row = document.createElement('div');
              row.className = 'flex items-center justify-between gap-gutter-xs flex-wrap py-1';
              var swatches = [
                { label: 'ذهبي', bg: 'rgba(184, 134, 11, 0.18)', dot: '#B8860B' },
                { label: 'أخضر', bg: 'rgba(112, 90, 70, 0.16)', dot: '#C2A68E' },
                { label: 'أزرق', bg: 'rgba(3, 105, 161, 0.16)', dot: '#38BDF8' },
                { label: 'بنفسجي', bg: 'rgba(126, 34, 206, 0.14)', dot: '#7E22CE' },
                { label: 'إزالة', bg: '', dot: '' }
              ];
              swatches.forEach(function (sw) {
                var swBtn = document.createElement('button');
                swBtn.type = 'button';
                swBtn.className = 'inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant';
                swBtn.innerHTML = (sw.dot ? '<span class="w-3 h-3 rounded-full shrink-0" style="background-color: ' + sw.dot + ';"></span>' : '<span class="material-symbols-outlined text-body-md" aria-hidden="true">format_color_reset</span>') + '<span>' + sw.label + '</span>';
                swBtn.addEventListener('click', function () {
                  if (currentAyah) {
                    currentAyah.style.backgroundColor = sw.bg;
                  }
                  if (ayahStatus) {
                    ayahStatus.textContent = sw.bg ? ('تم تلوين الآية باللون ' + sw.label) : 'تمت إزالة تلوين الآية';
                    ayahStatus.classList.remove('hidden');
                  }
                });
                row.appendChild(swBtn);
              });
              detailList.appendChild(row);
            }
            return;
          }

          if (actionName === 'تكرار الآية' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'عدد مرات تكرار الآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            if (detailList) {
              detailList.innerHTML = '';
              var row = document.createElement('div');
              row.className = 'flex items-center justify-between gap-gutter-xs flex-wrap py-1';
              var counts = ['٣ مرات', '٥ مرات', '٧ مرات', '١٠ مرات', 'بلا توقف'];
              counts.forEach(function (cnt) {
                var cBtn = document.createElement('button');
                cBtn.type = 'button';
                cBtn.className = 'repeat-opt px-gutter-sm py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant';
                cBtn.textContent = cnt;
                cBtn.addEventListener('click', function () {
                  row.querySelectorAll('.repeat-opt').forEach(function (b) {
                    b.classList.remove('bg-dark-primary', 'text-dark-on-primary');
                    b.classList.add('bg-dark-surface-container', 'text-dark-on-surface');
                  });
                  cBtn.classList.remove('bg-dark-surface-container', 'text-dark-on-surface');
                  cBtn.classList.add('bg-dark-primary', 'text-dark-on-primary');
                  if (ayahStatus) {
                    ayahStatus.textContent = 'تم ضبط التكرار: ' + cnt + ' (' + ayahName + ')';
                    ayahStatus.classList.remove('hidden');
                  }
                });
                row.appendChild(cBtn);
              });
              detailList.appendChild(row);
            }
            return;
          }

          if (actionName === 'ضبط تذكير' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'ضبط تذكير بالآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            if (detailList) {
              detailList.innerHTML = '';
              var row = document.createElement('div');
              row.className = 'flex items-center gap-gutter-xs flex-wrap py-1';
              var times = ['بعد الفجر', 'بعد العصر', 'قبل النوم', 'يومياً ٨:٠٠ ص'];
              times.forEach(function (tm) {
                var tBtn = document.createElement('button');
                tBtn.type = 'button';
                tBtn.className = 'rem-opt px-gutter-sm py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant';
                tBtn.textContent = tm;
                tBtn.addEventListener('click', function () {
                  row.querySelectorAll('.rem-opt').forEach(function (b) {
                    b.classList.remove('bg-dark-primary', 'text-dark-on-primary');
                    b.classList.add('bg-dark-surface-container', 'text-dark-on-surface');
                  });
                  tBtn.classList.remove('bg-dark-surface-container', 'text-dark-on-surface');
                  tBtn.classList.add('bg-dark-primary', 'text-dark-on-primary');
                  if (ayahStatus) {
                    ayahStatus.textContent = 'تم ضبط التذكير (' + tm + ') لـ ' + ayahName;
                    ayahStatus.classList.remove('hidden');
                  }
                });
                row.appendChild(tBtn);
              });
              detailList.appendChild(row);
            }
            return;
          }

          if (actionName === 'حفظ مقطع' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'تحديد مقطع التلاوة أو الحفظ';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            if (detailList) {
              detailList.innerHTML = '';
              var box = document.createElement('div');
              box.className = 'flex items-center justify-between gap-gutter-xs flex-wrap py-1';
              var endOptions = ['آية ٥', 'آية ٩', 'آية ٢٢', 'نهاية الصفحة'];
              box.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface">من: ' + ayahName + '</span>';
              var chips = document.createElement('div');
              chips.className = 'flex items-center gap-1.5 flex-wrap';
              endOptions.forEach(function (endLbl) {
                var eBtn = document.createElement('button');
                eBtn.type = 'button';
                eBtn.className = 'clip-opt px-gutter-sm py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant';
                eBtn.textContent = 'إلى ' + endLbl;
                eBtn.addEventListener('click', function () {
                  chips.querySelectorAll('.clip-opt').forEach(function (b) {
                    b.classList.remove('bg-dark-primary', 'text-dark-on-primary');
                    b.classList.add('bg-dark-surface-container', 'text-dark-on-surface');
                  });
                  eBtn.classList.remove('bg-dark-surface-container', 'text-dark-on-surface');
                  eBtn.classList.add('bg-dark-primary', 'text-dark-on-primary');
                  if (ayahStatus) {
                    ayahStatus.textContent = 'تم حفظ المقطع: من ' + ayahName + ' إلى ' + endLbl;
                    ayahStatus.classList.remove('hidden');
                  }
                });
                chips.appendChild(eBtn);
              });
              box.appendChild(chips);
              detailList.appendChild(box);
            }
            return;
          }

          if (actionName === 'نسخ الآية') {
            if (detailDrawer) detailDrawer.classList.add('hidden');
            var cleanText = currentAyah ? opts.textOf(currentAyah.getAttribute('data-ayah-id')) : '';
            if (navigator.clipboard && navigator.clipboard.writeText && cleanText) {
              navigator.clipboard.writeText(cleanText + ' (' + ayahName + ')').catch(function () {});
            }
            if (ayahStatus) {
              ayahStatus.textContent = 'تم نسخ: ' + ayahName;
              ayahStatus.classList.remove('hidden');
            }
            return;
          }

          if (actionName === 'إضافة علامة مرجعية') {
            if (detailDrawer) detailDrawer.classList.add('hidden');
            window.__ayahBookmarks = window.__ayahBookmarks || {};
            var isMarked = !window.__ayahBookmarks[ayahId];
            window.__ayahBookmarks[ayahId] = isMarked;
            var bmIcon = btn.querySelector('.material-symbols-outlined');
            if (bmIcon) bmIcon.textContent = isMarked ? 'bookmark_added' : 'bookmark_add';
            if (ayahStatus) {
              ayahStatus.textContent = isMarked ? ('تمت إضافة علامة مرجعية لـ ' + ayahName) : ('تمت إزالة العلامة المرجعية من ' + ayahName);
              ayahStatus.classList.remove('hidden');
            }
            return;
          }

          if (actionName === 'استماع للآية') {
            if (detailDrawer) detailDrawer.classList.add('hidden');
            if (ayahSheet) ayahSheet.classList.add('hidden');
            var miniPlayer = document.getElementById('mushaf-mini-player');
            var miniAyah = document.getElementById('mini-player-ayah');
            var miniPlayIcon = document.getElementById('mini-play-icon');
            if (miniAyah) miniAyah.textContent = ayahName || 'سورة الفجر • آية ١';
            if (miniPlayer) miniPlayer.classList.remove('hidden');
            startAudio();
            return;
          }

          if (actionName === 'مشاركة الآية' && detailDrawer && detailTitle && wordSearchBox) {
            if (ayahStatus) ayahStatus.classList.add('hidden');
            detailTitle.textContent = 'مشاركة الآية';
            wordSearchBox.classList.add('hidden');
            detailDrawer.classList.remove('hidden');
            if (detailList) {
              detailList.innerHTML = '';
              var sRow = document.createElement('div');
              sRow.className = 'flex items-center gap-gutter-xs py-1';
              ['مشاركة كنص', 'مشاركة كبطاقة قرآنية'].forEach(function (modeLbl) {
                var sBtn = document.createElement('button');
                sBtn.type = 'button';
                sBtn.className = 'flex-1 px-gutter-sm py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant';
                sBtn.textContent = modeLbl;
                sBtn.addEventListener('click', function () {
                  if (ayahStatus) {
                    ayahStatus.textContent = 'تم تجهيز ' + modeLbl + ' (' + ayahName + ')';
                    ayahStatus.classList.remove('hidden');
                  }
                });
                sRow.appendChild(sBtn);
              });
              detailList.appendChild(sRow);
            }
            return;
          }

          if (detailDrawer) detailDrawer.classList.add('hidden');
          if (ayahStatus) {
            ayahStatus.textContent = 'تم اختيار: ' + actionName + ' (' + ayahName + ')';
            ayahStatus.classList.remove('hidden');
          }
        });
      });
      var miniPlayerEl = document.getElementById('mushaf-mini-player');
      var miniPlayBtn = document.getElementById('mini-play-btn');
      var miniPlayIcon = document.getElementById('mini-play-icon');
      var miniPrevAyah = document.getElementById('mini-prev-ayah');
      var miniNextAyah = document.getElementById('mini-next-ayah');
      var miniAyahLabel = document.getElementById('mini-player-ayah');
      var miniSpeedBtn = document.getElementById('mini-speed-btn');
      var miniReciterToggle = document.getElementById('mini-reciter-toggle');
      var miniReciterDrawer = document.getElementById('mini-reciter-drawer');
      var miniCloseBtn = document.getElementById('close-mini-player');
      var miniTabTartil = document.getElementById('mini-tab-tartil');
      var miniTabMurattal = document.getElementById('mini-tab-murattal');
      var miniListTartil = document.getElementById('mini-list-tartil');
      var miniListMurattal = document.getElementById('mini-list-murattal');
      var miniReciterLabel = document.getElementById('mini-player-reciter');
      var modeToggleBtn = document.getElementById('mushaf-mode-toggle');
      var modeLabelEl = document.getElementById('mushaf-mode-label');
      var pageInfoEl = document.getElementById('mushaf-page-info');
      var mushafPageCard = document.querySelector('section[aria-label="صفحة المصحف"]');

      var speedsList = ['١×', '١.٢٥×', '١.٥×', '٠.٧٥×'];
      var speedIdx = 0;
      var mushafMode = 'mushaf';
      var miniPlaying = false;

      var selectedSurahParam = '';
      var selectedPageParam = '';
      var urlMode = '';
      try {
        var qs = new URLSearchParams(window.location.search);
        selectedSurahParam = qs.get('surah') || '';
        selectedPageParam = qs.get('page') || '';
        urlMode = qs.get('mode') || localStorage.getItem('tarteel_mushaf_mode') || 'mushaf';
      } catch (e) {}

      var fontControlsEl = document.getElementById('mushaf-font-controls');
      var fontDecBtn = document.getElementById('font-dec-btn');
      var fontIncBtn = document.getElementById('font-inc-btn');
      var fontSizeBadge = document.getElementById('font-size-badge');
      var quranTextBlocks = document.querySelectorAll('#mushaf-page-text .font-quran');
      var quranFontSize = 22;
      try {
        var savedFont = parseInt(localStorage.getItem('tarteel_quran_font_size') || '22', 10);
        if (savedFont >= 18 && savedFont <= 34) quranFontSize = savedFont;
      } catch (e) {}

      function toArabicDigits(num) {
        return String(num).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function applyQuranFontSize(size) {
        quranFontSize = Math.max(18, Math.min(34, size));
        try { localStorage.setItem('tarteel_quran_font_size', String(quranFontSize)); } catch (e) {}
        if (fontSizeBadge) fontSizeBadge.textContent = toArabicDigits(quranFontSize);
        quranTextBlocks.forEach(function (blk) {
          blk.style.fontSize = mushafMode === 'text' ? (quranFontSize + 'px') : '';
        });
      }

      function applyMushafMode(mode) {
        mushafMode = mode === 'text' ? 'text' : 'mushaf';
        try { localStorage.setItem('tarteel_mushaf_mode', mushafMode); } catch (e) {}
        if (modeLabelEl) modeLabelEl.textContent = mushafMode === 'text' ? 'منسدل' : 'المدني';
        if (fontControlsEl) fontControlsEl.classList.toggle('hidden', mushafMode !== 'text');
        applyQuranFontSize(quranFontSize);
        if (pageInfoEl) {
          if (selectedSurahParam) {
            pageInfoEl.textContent = mushafMode === 'text'
              ? ('سورة ' + selectedSurahParam + ' • نص قرآني منسدل')
              : ('سورة ' + selectedSurahParam + (selectedPageParam ? (' • صفحة ' + selectedPageParam) : ''));
          } else {
            pageInfoEl.textContent = mushafMode === 'text' ? opts.textInfo : opts.pageInfo;
          }
        }
      }

      if (fontDecBtn) fontDecBtn.addEventListener('click', function () { applyQuranFontSize(quranFontSize - 2); });
      if (fontIncBtn) fontIncBtn.addEventListener('click', function () { applyQuranFontSize(quranFontSize + 2); });

      applyMushafMode(urlMode);

      if (selectedSurahParam) {
        if (mushafMode === 'mushaf' && mushafPageCard) {
          mushafPageCard.classList.remove('page-flip-enter');
          void mushafPageCard.offsetWidth;
          mushafPageCard.classList.add('page-flip-enter');
        } else if (mushafMode === 'text' && mushafPageCard) {
          mushafPageCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      if (modeToggleBtn) {
        modeToggleBtn.addEventListener('click', function () {
          applyMushafMode(mushafMode === 'mushaf' ? 'text' : 'mushaf'); opts.onMode(mushafMode);
        });
      }

      function stepMiniAyah(delta) {
        var list = uniqAyat();
        if (!list.length) return;
        var idx = currentAyah ? list.findIndex(function (e) { return e.getAttribute('data-ayah-id') === currentAyah.getAttribute('data-ayah-id'); }) : 0;
        if (idx === -1) idx = 0;
        var prevId = list[idx].getAttribute('data-ayah-id') || '';
        var nextIdx = Math.max(0, Math.min(list.length - 1, idx + delta));
        var target = list[nextIdx];
        var nextId = target.getAttribute('data-ayah-id') || '';

        clearSpeak();
        currentAyah = target;
        document.querySelectorAll('.ayah-item[data-ayah-id="' + nextId + '"]').forEach(function (el) { el.classList.add('rw-hl'); });
        if (miniAyahLabel) miniAyahLabel.textContent = target.getAttribute('data-ayah-label') || '';

        if (mushafMode === 'mushaf') {
          var crossedSurah = (prevId.indexOf('ghashiyah') === 0 && nextId.indexOf('fajr') === 0) ||
                             (prevId.indexOf('fajr') === 0 && nextId.indexOf('ghashiyah') === 0);
          if (crossedSurah && mushafPageCard) {
            mushafPageCard.classList.remove('page-flip-enter');
            void mushafPageCard.offsetWidth;
            mushafPageCard.classList.add('page-flip-enter');
          }
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }

      if (miniPrevAyah) miniPrevAyah.addEventListener('click', function () { player.select(currentAyah ? currentAyah.getAttribute('data-ayah-id') : player.state().id).then(function () { return player.step(-1); }); });
      if (miniNextAyah) miniNextAyah.addEventListener('click', function () { player.select(currentAyah ? currentAyah.getAttribute('data-ayah-id') : player.state().id).then(function () { return player.step(1); }); });

      if (miniPlayBtn && miniPlayIcon) {
        miniPlayBtn.addEventListener('click', function () {
          if (miniPlaying) pauseAudio(); else startAudio();
        });
      }

      // ===== التلاوة الفعلية: ملفات آية بآية من everyayah.com كما في روافد ك =====
      var RPT = { n: 0, left: 0, end: null, gap: 0 };
      var AUD = player.audio;
      var REC = { dir: player.state().reciter };
      function uniqAyat() {
        var seen = {}, out = [];
        Array.prototype.forEach.call(ayahItems, function (e) { var id = e.getAttribute('data-ayah-id'); if (id && !seen[id]) { seen[id] = 1; out.push(e); } });
        return out;
      }
      function pad3(n) { return ('000' + n).slice(-3); }
      function urlOf(id) { var p = id.split('-'); return 'https://everyayah.com/data/' + REC.dir + '/' + pad3(p[0]) + pad3(p[1]) + '.mp3'; }
      function setIcon() { if (miniPlayIcon) miniPlayIcon.textContent = miniPlaying ? 'pause' : 'play_arrow'; }
      function clearSpeak() {
        document.querySelectorAll('.ayah-item.rw-hl, .ayah-item.rw-said, .ayah-item.rw-cur').forEach(function (el) { el.classList.remove('rw-hl', 'rw-said', 'rw-cur'); });
      }
      function paintSpeak() {
        if (!currentAyah || AUD.paused || !AUD.duration || !isFinite(AUD.duration)) return;
        var id = currentAyah.getAttribute('data-ayah-id');
        var els = document.querySelectorAll('.ayah-item[data-ayah-id="' + id + '"]');
        var n = els.length; if (!n) return;
        var k = Math.min(n - 1, Math.floor((AUD.currentTime / AUD.duration) * n));
        for (var i = 0; i < n; i++) {
          els[i].classList.toggle('rw-said', i < k);
          els[i].classList.toggle('rw-cur', i === k);
        }
      }
      AUD.addEventListener('timeupdate', paintSpeak);
      var lastPid = '';
      function playCur() {
        if (!currentAyah) { var l = uniqAyat(); if (!l.length) return; stepMiniAyah(0); if (!currentAyah) currentAyah = l[0]; }
        var id = currentAyah.getAttribute('data-ayah-id'); if (!id) return;
        clearSpeak();
        player.playAt(id);
      }
      function startAudio() { playCur(); }
      function pauseAudio() { player.pause(); }
      // مزامنة الواجهة مع المشغّل العام (الذي يعيش خارج الشاشة): الأيقونة، الآية الحالية، قلب الصفحة، المؤقّتات
      var scopeLbl = document.getElementById('mini-scope-label'), rptLbl = document.getElementById('mini-rpt-label'), sleepLbl = document.getElementById('mini-sleep-label'), errEl = document.getElementById('mini-player-err');
      var SCOPE_AR = { ayah: 'آية واحدة', page: 'حتى نهاية الصفحة', surah: 'حتى نهاية السورة', juz: 'حتى نهاية الجزء', all: 'المصحف كله' };
      function paintPlayer(s) {
        miniPlaying = s.playing; setIcon();
        if (scopeLbl) scopeLbl.textContent = SCOPE_AR[s.scope] || '';
        if (rptLbl) rptLbl.textContent = s.rpt === 0 ? 'بلا تكرار' : s.rpt < 0 ? 'تكرار دائم' : 'تكرار ×' + toArabicDigits(s.rpt);
        if (sleepLbl) sleepLbl.textContent = s.sleep ? 'نوم بعد ' + toArabicDigits(s.sleep) + ' د' : 'مؤقّت النوم';
        if (errEl) { errEl.textContent = s.err || ''; errEl.classList.toggle('hidden', !s.err); }
        if (miniReciterLabel) miniReciterLabel.textContent = player.recName(s.reciter, s.cat);
        if (miniSpeedBtn) miniSpeedBtn.textContent = ['١×', '١.٢٥×', '١.٥×', '٠.٧٥×'][[1, 1.25, 1.5, 0.75].indexOf(s.speed)] || '١×';
        if (s.playing && miniPlayerEl) miniPlayerEl.classList.remove('hidden');
        if (s.id === lastPid) return; lastPid = s.id;
        var els = document.querySelectorAll('.ayah-item[data-ayah-id="' + s.id + '"]');
        if (els.length) {
          clearSpeak(); ayahItems.forEach(function (el) { el.classList.remove('rw-hl'); });
          currentAyah = els[0];
          if (s.playing) els.forEach(function (el) { el.classList.add('rw-cur'); });
          if (miniAyahLabel) miniAyahLabel.textContent = els[0].getAttribute('data-ayah-label') || '';
          if (mushafMode !== 'mushaf') els[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (s.playing || selectedPageParam === '') {
          var pg = player.pageOf(s.id);
          if (pg && s.playing) rwGo('/mushaf?page=' + pg);
        }
      }
      function onPlayer(e) { paintPlayer(e.detail); }
      window.addEventListener('rw:player', onPlayer);
      player.init().then(function () {
        var ps = player.state();
        if (ps.playing) { lastPid = ''; var els0 = document.querySelectorAll('.ayah-item[data-ayah-id="' + ps.id + '"]'); if (els0.length) currentAyah = els0[0]; paintPlayer(ps); }
        else { if (miniSpeedBtn) paintPlayer(Object.assign({}, ps, { id: lastPid || ps.id })); }
      });
      var scBtn = document.getElementById('mini-scope-btn'), rpBtn = document.getElementById('mini-rpt-btn'), slBtn = document.getElementById('mini-sleep-btn');
      if (scBtn) scBtn.addEventListener('click', function () { player.cycleScope(); });
      if (rpBtn) rpBtn.addEventListener('click', function () { var n = player.state().rpt; player.setRepeat(n === 0 ? 2 : n === 2 ? 3 : n === 3 ? 5 : n === 5 ? -1 : 0); });
      if (slBtn) slBtn.addEventListener('click', function () { player.cycleSleep(); });
      intervals.push(0);
      applyColors(); applyBookmarks();

      if (miniSpeedBtn) {
        miniSpeedBtn.addEventListener('click', function () {
          player.cycleSpeed();
        });
      }
      if (miniReciterToggle && miniReciterDrawer) {
        miniReciterToggle.addEventListener('click', function () {
          var isHidden = miniReciterDrawer.classList.toggle('hidden');
          miniReciterToggle.setAttribute('aria-expanded', String(!isHidden));
        });
      }
      if (miniCloseBtn && miniPlayerEl) {
        miniCloseBtn.addEventListener('click', function () {
          player.pause();
          miniPlayerEl.classList.add('hidden');
          if (miniReciterDrawer) miniReciterDrawer.classList.add('hidden');
        });
      }
      function setMiniTab(isTartil) {
        if (!miniTabTartil || !miniTabMurattal || !miniListTartil || !miniListMurattal) return;
        miniTabTartil.setAttribute('aria-selected', String(isTartil));
        miniTabMurattal.setAttribute('aria-selected', String(!isTartil));
        miniTabTartil.className = 'px-2 py-0.5 rounded-full font-label text-label-sm ' + (isTartil ? 'bg-dark-surface-variant border border-accent text-dark-primary' : 'border border-transparent text-dark-on-surface-variant');
        miniTabMurattal.className = 'px-2 py-0.5 rounded-full font-label text-label-sm ' + (!isTartil ? 'bg-dark-surface-variant border border-accent text-dark-primary' : 'border border-transparent text-dark-on-surface-variant');
        miniListTartil.classList.toggle('hidden', !isTartil);
        miniListMurattal.classList.toggle('hidden', isTartil);
      }
      if (miniTabTartil) miniTabTartil.addEventListener('click', function () { setMiniTab(true); });
      if (miniTabMurattal) miniTabMurattal.addEventListener('click', function () { setMiniTab(false); });
      document.querySelectorAll('.mini-reciter-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          document.querySelectorAll('.mini-reciter-chip').forEach(function (c) {
            c.className = 'mini-reciter-chip px-2 py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface';
          });
          chip.className = 'mini-reciter-chip px-2 py-0.5 rounded-full bg-dark-surface-variant border border-accent font-label text-label-sm text-dark-primary';
          if (miniReciterLabel) {
            miniReciterLabel.textContent = chip.getAttribute('data-reciter') + ' • ' + chip.getAttribute('data-cat');
          }
          REC.dir = chip.getAttribute('data-dir') || REC.dir;
          player.setReciter(REC.dir);
        });
      });
    
  return function () { try { var ov = document.getElementById('ayah-modal-overlay'); if (ov) ov.remove(); } catch (e) {} try { AUD.removeEventListener('timeupdate', paintSpeak); window.removeEventListener('rw:player', onPlayer); } catch (e) {} timers.forEach(clearTimeout); intervals.forEach(clearInterval); };
}
