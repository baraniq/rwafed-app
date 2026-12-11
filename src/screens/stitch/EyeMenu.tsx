// @ts-nocheck
// منقول حرفيًا من الستيتش: _48\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var eyeBtn = document.getElementById('eye-mode-btn');
      var eyeMenu = document.getElementById('eye-mode-menu');
      var modeOptions = document.querySelectorAll('.eye-mode-option');
      var nextWordBtn = document.getElementById('reveal-next-word-btn');
      var nextAyahBtn = document.getElementById('reveal-next-ayah-btn');
      var words = Array.prototype.slice.call(document.querySelectorAll('.hidden-word'));

      function applyHideMode(mode) {
        words.forEach(function (w, idx) {
          var shouldHide = mode === 'all-ayahs' ? true : (idx % 2 === 1);
          w.setAttribute('data-revealed', shouldHide ? 'false' : 'true');
          if (shouldHide) {
            w.classList.remove('opacity-100');
            w.classList.add('opacity-0');
          } else {
            w.classList.remove('opacity-0');
            w.classList.add('opacity-100');
          }
        });
      }

      if (eyeBtn && eyeMenu) {
        eyeBtn.addEventListener('click', function () {
          var isHidden = eyeMenu.classList.toggle('hidden');
          eyeBtn.setAttribute('aria-expanded', String(!isHidden));
        });
      }

      modeOptions.forEach(function (opt) {
        opt.addEventListener('click', function () {
          var mode = opt.getAttribute('data-hide-mode');
          modeOptions.forEach(function (o) {
            var active = o === opt;
            o.setAttribute('aria-checked', String(active));
            var icon = o.querySelector('.material-symbols-outlined');
            if (active) {
              o.classList.add('bg-light-surface-variant', 'text-light-primary');
              o.classList.remove('text-light-on-surface');
              if (icon) icon.classList.remove('opacity-0');
            } else {
              o.classList.remove('bg-light-surface-variant', 'text-light-primary');
              o.classList.add('text-light-on-surface');
              if (icon) icon.classList.add('opacity-0');
            }
          });
          applyHideMode(mode);
          if (eyeMenu && eyeBtn) {
            eyeMenu.classList.add('hidden');
            eyeBtn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      if (nextWordBtn) {
        nextWordBtn.addEventListener('click', function () {
          for (var i = 0; i < words.length; i++) {
            if (words[i].getAttribute('data-revealed') === 'false') {
              words[i].setAttribute('data-revealed', 'true');
              words[i].classList.remove('opacity-0');
              words[i].classList.add('opacity-100');
              break;
            }
          }
        });
      }

      if (nextAyahBtn) {
        nextAyahBtn.addEventListener('click', function () {
          var targetAyah = null;
          for (var i = 0; i < words.length; i++) {
            if (words[i].getAttribute('data-revealed') === 'false') {
              targetAyah = words[i].getAttribute('data-ayah');
              break;
            }
          }
          if (!targetAyah) return;
          words.forEach(function (w) {
            if (w.getAttribute('data-ayah') === targetAyah) {
              w.setAttribute('data-revealed', 'true');
              w.classList.remove('opacity-0');
              w.classList.add('opacity-100');
            }
          });
          updateRecitationUI();
        });
      }

      // --- Gemini Strict Tasmee (Zero-Hallucination Word-by-Word Verification) ---
      var micBtn = document.getElementById('mic-recite-btn');
      var liveBar = document.getElementById('recitation-live-bar');
      var progressText = document.getElementById('recitation-progress-text');
      var simCorrectBtn = document.getElementById('sim-correct-btn');
      var simWrongBtn = document.getElementById('sim-wrong-btn');
      var openKeyBtn = document.getElementById('open-gemini-key-btn');
      var mistakesBtn = document.getElementById('mistakes-summary-btn');
      var mistakesBtnLabel = document.getElementById('mistakes-btn-label');

      var resultsPanel = document.getElementById('tasmee-results-panel');
      var closeResultsBtn = document.getElementById('close-results-btn');
      var restartBtn = document.getElementById('restart-tasmee-btn');
      var errorRateValue = document.getElementById('error-rate-value');
      var accuracyRateValue = document.getElementById('accuracy-rate-value');
      var resultsSubtitle = document.getElementById('results-subtitle');
      var mistakesListEl = document.getElementById('mistakes-list');

      var keyModal = document.getElementById('gemini-key-modal');
      var keyInput = document.getElementById('tasmee-gemini-key-input');
      var saveKeyBtn = document.getElementById('save-tasmee-key-btn');
      var closeKeyModalBtn = document.getElementById('close-gemini-key-modal');

      var isListening = false;
      var mistakes = [];
      var recognition = null;
      var STORAGE_KEY = 'tarateel_gemini_api_key';

      function toArabicDigits(num) {
        return String(num).replace(/\d/g, function (d) {
          return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
        });
      }

      function normalizeArabic(str) {
        return (str || '')
          .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
          .replace(/[أإآٱ]/g, 'ا')
          .replace(/ى/g, 'ي')
          .replace(/ة/g, 'ه')
          .replace(/\s+/g, ' ')
          .trim();
      }

      function playWarningBeep() {
        try {
          var AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          var ctx = new AudioCtx();
          var osc = ctx.createOscillator();
          var gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(340, ctx.currentTime);
          osc.frequency.setValueAtTime(260, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.22, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.29);
        } catch (e) {}
      }

      function getNextHiddenWord() {
        for (var i = 0; i < words.length; i++) {
          if (words[i].getAttribute('data-revealed') === 'false') {
            return words[i];
          }
        }
        return null;
      }

      function updateRecitationUI() {
        var revealedCount = words.filter(function (w) {
          return w.getAttribute('data-revealed') === 'true';
        }).length;
        if (progressText) {
          progressText.textContent = toArabicDigits(revealedCount) + ' / ' + toArabicDigits(words.length) + ' كلمة • الأخطاء: ' + toArabicDigits(mistakes.length);
        }
        if (mistakesBtnLabel) {
          mistakesBtnLabel.textContent = mistakes.length > 0 ? 'أخطاء (' + toArabicDigits(mistakes.length) + ')' : 'أخطاء';
        }
      }

      function showResultsPanel() {
        if (!resultsPanel) return;
        var total = words.length || 1;
        var errCount = mistakes.length;
        var errPct = ((errCount / total) * 100).toFixed(1).replace(/\.0$/, '');
        var accPct = Math.max(0, 100 - (errCount / total) * 100).toFixed(1).replace(/\.0$/, '');

        if (errorRateValue) errorRateValue.textContent = toArabicDigits(errPct) + '٪';
        if (accuracyRateValue) accuracyRateValue.textContent = toArabicDigits(accPct) + '٪';
        if (resultsSubtitle) {
          resultsSubtitle.textContent = toArabicDigits(errCount) + ' أخطاء من أصل ' + toArabicDigits(total) + ' كلمة في الصفحة';
        }
        if (mistakesListEl) {
          if (mistakes.length === 0) {
            mistakesListEl.innerHTML = '<div class="p-gutter-md font-body text-body-md text-light-primary text-center">ما شاء الله! لا توجد أخطاء مسجّلة</div>';
          } else {
            mistakesListEl.innerHTML = mistakes.map(function (m) {
              return '<div class="p-gutter-sm flex items-center justify-between gap-gutter-sm">' +
                '<div class="flex flex-col min-w-0">' +
                  '<span class="font-quran text-title-md text-light-error">' + m.expected + '</span>' +
                  '<span class="font-body text-body-md text-light-on-surface-variant">نُطقت: «' + m.spoken + '»</span>' +
                '</div>' +
                '<span class="font-label text-label-sm text-light-secondary shrink-0 tabular-nums">الآية ' + toArabicDigits(m.ayah) + '</span>' +
              '</div>';
            }).join('');
          }
        }
        resultsPanel.classList.remove('hidden');
        resultsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      function revealWordCorrectly(wordEl) {
        if (!wordEl) return;
        wordEl.setAttribute('data-revealed', 'true');
        wordEl.classList.remove('opacity-0', 'text-light-error', 'bg-light-error-container');
        wordEl.classList.add('opacity-100');
        updateRecitationUI();
        if (!getNextHiddenWord()) {
          stopListening();
          showResultsPanel();
        }
      }

      function recordMistake(wordEl, spokenText) {
        if (!wordEl) return;
        playWarningBeep();
        var expected = wordEl.textContent.trim();
        var ayah = wordEl.getAttribute('data-ayah') || '';
        mistakes.push({ expected: expected, spoken: spokenText || 'تجاوز / خطأ', ayah: ayah });
        wordEl.classList.remove('opacity-0');
        wordEl.classList.add('opacity-100', 'text-light-error', 'bg-light-error-container', 'rounded', 'px-1');
        wordEl.setAttribute('data-revealed', 'true');
        updateRecitationUI();
        if (!getNextHiddenWord()) {
          stopListening();
          showResultsPanel();
        }
      }

      async function verifyWithGeminiStrict(spokenWord, expectedWord) {
        var apiKey = localStorage.getItem(STORAGE_KEY) || '';
        if (!apiKey) {
          return normalizeArabic(spokenWord) === normalizeArabic(expectedWord);
        }
        try {
          var endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey);
          var prompt = 'أنت مدقق تلاوة قرآنية صارم جداً بدون أي هلوسة. قارن الكلمة المنطوقة بالكلمة القرآنية المتوقعة فقط وأجب بـ JSON: {"match": true أو false}.\nالكلمة المتوقعة: "' + expectedWord + '"\nالكلمة المنطوقة: "' + spokenWord + '"';
          var res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0, maxOutputTokens: 48, responseMimeType: 'application/json' }
            })
          });
          if (!res.ok) return normalizeArabic(spokenWord) === normalizeArabic(expectedWord);
          var data = await res.json();
          var text = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] ? data.candidates[0].content.parts[0].text : '';
          var parsed = JSON.parse(text);
          return Boolean(parsed && parsed.match === true);
        } catch (err) {
          return normalizeArabic(spokenWord) === normalizeArabic(expectedWord);
        }
      }

      function startListening() {
        var key = localStorage.getItem(STORAGE_KEY) || '';
        if (!key && keyModal) {
          keyModal.classList.remove('hidden');
        }
        isListening = true;
        if (micBtn) {
          micBtn.setAttribute('aria-pressed', 'true');
          micBtn.classList.remove('bg-light-primary');
          micBtn.classList.add('bg-light-error');
        }
        if (liveBar) liveBar.classList.remove('hidden');
        updateRecitationUI();

        var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRec) {
          try {
            recognition = new SpeechRec();
            recognition.lang = 'ar-SA';
            recognition.continuous = true;
            recognition.interimResults = false;
            recognition.onresult = async function (event) {
              var last = event.results[event.results.length - 1];
              if (!last || !last[0]) return;
              var spokenWords = last[0].transcript.trim().split(/\s+/);
              for (var s = 0; s < spokenWords.length; s++) {
                var target = getNextHiddenWord();
                if (!target) break;
                var ok = await verifyWithGeminiStrict(spokenWords[s], target.textContent.trim());
                if (ok) {
                  revealWordCorrectly(target);
                } else {
                  recordMistake(target, spokenWords[s]);
                }
              }
            };
            recognition.start();
          } catch (e) {}
        }
      }

      function stopListening() {
        isListening = false;
        if (micBtn) {
          micBtn.setAttribute('aria-pressed', 'false');
          micBtn.classList.remove('bg-light-error');
          micBtn.classList.add('bg-light-primary');
        }
        if (liveBar) liveBar.classList.add('hidden');
        if (recognition) {
          try { recognition.stop(); } catch (e) {}
          recognition = null;
        }
      }

      if (micBtn) {
        micBtn.addEventListener('click', function () {
          if (isListening) stopListening();
          else startListening();
        });
      }

      if (simCorrectBtn) {
        simCorrectBtn.addEventListener('click', function () {
          revealWordCorrectly(getNextHiddenWord());
        });
      }

      if (simWrongBtn) {
        simWrongBtn.addEventListener('click', function () {
          var target = getNextHiddenWord();
          if (target) recordMistake(target, 'كلمة غير مطابقة');
        });
      }

      if (mistakesBtn) {
        mistakesBtn.addEventListener('click', showResultsPanel);
      }

      if (closeResultsBtn && resultsPanel) {
        closeResultsBtn.addEventListener('click', function () {
          resultsPanel.classList.add('hidden');
        });
      }

      if (restartBtn) {
        restartBtn.addEventListener('click', function () {
          mistakes = [];
          words.forEach(function (w) {
            w.setAttribute('data-revealed', 'false');
            w.classList.remove('opacity-100', 'text-light-error', 'bg-light-error-container', 'rounded', 'px-1');
            w.classList.add('opacity-0');
          });
          if (resultsPanel) resultsPanel.classList.add('hidden');
          updateRecitationUI();
        });
      }

      if (openKeyBtn && keyModal) {
        openKeyBtn.addEventListener('click', function () {
          if (keyInput) keyInput.value = localStorage.getItem(STORAGE_KEY) || '';
          keyModal.classList.remove('hidden');
        });
      }
      if (closeKeyModalBtn && keyModal) {
        closeKeyModalBtn.addEventListener('click', function () {
          keyModal.classList.add('hidden');
        });
      }
      if (saveKeyBtn && keyInput && keyModal) {
        saveKeyBtn.addEventListener('click', function () {
          localStorage.setItem(STORAGE_KEY, keyInput.value.trim());
          keyModal.classList.add('hidden');
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function EyeMenu() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-36">
      {/* Mushaf Top Header */}
      <header className="px-page-margin py-gutter-xs bg-light-surface/75 backdrop-blur-md sticky top-0 z-10 border-b border-light-outline-variant flex items-center justify-between gap-gutter-xs">
        <a href={'#/mushaf/index'} aria-label={'فهرس السور'} className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:text-light-primary-container">
          <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
            menu_book
          </span>
          <span>
            فهرس السور
          </span>
        </a>
        <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
          صفحة ١٣ • الجزء ١ • الحزب ٢
        </span>
      </header>
      {/* Hidden Mushaf Page with Ruled Lines & Verse Number Medallions */}
      <main className="px-page-margin py-gutter-md flex-1 flex flex-col">
        <section id={'eye-mushaf-page'} aria-label={'صفحة المصحف المخفية'} className="bg-light-surface px-gutter-sm py-gutter-sm flex-1 flex flex-col divide-y divide-light-surface-container">
          {/* Line 1 (Ayah 84 part 1) */}
          <div className="h-10 flex items-center justify-start gap-1.5 flex-wrap font-quran text-title-md text-light-on-surface" data-ayah={'84'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              وَإِذْ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              أَخَذْنَا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              مِيثَاقَكُمْ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              لَا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              تَسْفِكُونَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
              دِمَاءَكُمْ
            </span>
          </div>
          {/* Line 2 (Ayah 84 part 2 + Medallion 84) */}
          <div className="h-10 flex items-center justify-between gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'84'}>
            <div className="flex items-center gap-1.5">
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
                وَلَا
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
                تُخْرِجُونَ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
                أَنفُسَكُم
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
                مِّن
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'84'} data-revealed={'false'}>
                دِيَارِكُمْ
              </span>
            </div>
            <span className="relative inline-flex items-center justify-center w-8 h-8 text-light-on-surface shrink-0" aria-label={'الآية ٨٤'}>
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
          </div>
          {/* Lines 3-6 (Ayah 85) */}
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'85'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              ثُمَّ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              أَنتُمْ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              هَٰؤُلَاءِ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              تَقْتُلُونَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              أَنفُسَكُمْ
            </span>
          </div>
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'85'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              وَتُخْرِجُونَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              فَرِيقًا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              مِّنكُم
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              مِّن
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              دِيَارِهِمْ
            </span>
          </div>
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'85'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              تَظَاهَرُونَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              عَلَيْهِم
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              بِالْإِثْمِ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              وَالْعُدْوَانِ
            </span>
          </div>
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'85'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              وَإِن
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              يَأْتُوكُمْ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              أُسَارَىٰ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
              تُفَادُوهُمْ
            </span>
          </div>
          {/* Line 7 with Ayah 85 Medallion */}
          <div className="h-10 flex items-center justify-between gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'85'}>
            <div className="flex items-center gap-1.5">
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
                أَفَتُؤْمِنُونَ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
                بِبَعْضِ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'85'} data-revealed={'false'}>
                الْكِتَابِ
              </span>
            </div>
            <span className="relative inline-flex items-center justify-center w-8 h-8 text-light-on-surface shrink-0" aria-label={'الآية ٨٥'}>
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
          </div>
          {/* Line 8 (Ayah 86 part 1) */}
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'86'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
              أُولَٰئِكَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
              الَّذِينَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
              اشْتَرَوُا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
              الْحَيَاةَ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
              الدُّنْيَا
            </span>
          </div>
          {/* Line 9 with Ayah 86 Medallion */}
          <div className="h-10 flex items-center justify-between gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'86'}>
            <div className="flex items-center gap-1.5">
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
                فَلَا
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
                يُخَفَّفُ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
                عَنْهُمُ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'86'} data-revealed={'false'}>
                الْعَذَابُ
              </span>
            </div>
            <span className="relative inline-flex items-center justify-center w-8 h-8 text-light-on-surface shrink-0" aria-label={'الآية ٨٦'}>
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
          </div>
          {/* Lines 10-11 (Ayah 87) */}
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'87'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              وَلَقَدْ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              آتَيْنَا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              مُوسَى
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              الْكِتَابَ
            </span>
          </div>
          <div className="h-10 flex items-center justify-start gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'87'}>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              وَقَفَّيْنَا
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              مِن
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              بَعْدِهِ
            </span>
            <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
              بِالرُّسُلِ
            </span>
          </div>
          {/* Line 12 with Ayah 87 Medallion */}
          <div className="h-10 flex items-center justify-between gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'87'}>
            <div className="flex items-center gap-1.5">
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
                وَآتَيْنَا
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
                عِيسَى
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
                ابْنَ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
                مَرْيَمَ
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'87'} data-revealed={'false'}>
                الْبَيِّنَاتِ
              </span>
            </div>
            <span className="relative inline-flex items-center justify-center w-8 h-8 text-light-on-surface shrink-0" aria-label={'الآية ٨٧'}>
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
                ٨٧
              </span>
            </span>
          </div>
          {/* Line 13 with Ayah 88 Medallion */}
          <div className="h-10 flex items-center justify-between gap-1.5 font-quran text-title-md text-light-on-surface" data-ayah={'88'}>
            <div className="flex items-center gap-1.5">
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'88'} data-revealed={'false'}>
                وَقَالُوا
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'88'} data-revealed={'false'}>
                قُلُوبُنَا
              </span>
              <span className="hidden-word opacity-0 transition-opacity duration-state-change" data-ayah={'88'} data-revealed={'false'}>
                غُلْفٌ
              </span>
            </div>
            <span className="relative inline-flex items-center justify-center w-8 h-8 text-light-on-surface shrink-0" aria-label={'الآية ٨٨'}>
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
                ٨٨
              </span>
            </span>
          </div>
        </section>
        {/* In-Page Recitation Results Card (shown on completion or via أخطاء button) */}
        <section id={'tasmee-results-panel'} aria-label={'نتيجة التسميع والأخطاء'} className="hidden mt-gutter-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                نتيجة التسميع
              </h2>
              <span id={'results-subtitle'} className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                تم فحص الكلمات بدقة صارمة عبر جمناي
              </span>
            </div>
            <button type={'button'} id={'close-results-btn'} aria-label={'إغلاق النتيجة'} className="w-8 h-8 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                close
              </span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="rounded-md bg-light-error-container/50 border border-light-outline-variant p-gutter-md flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                نسبة الأخطاء
              </span>
              <span id={'error-rate-value'} className="font-headline text-headline-lg text-light-error tabular-nums" data-design-text-token={'headline-lg'}>
                ٠٪
              </span>
            </div>
            <div className="rounded-md bg-light-surface-variant/60 border border-light-outline-variant p-gutter-md flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                نسبة الدقة
              </span>
              <span id={'accuracy-rate-value'} className="font-headline text-headline-lg text-light-primary tabular-nums" data-design-text-token={'headline-lg'}>
                ١٠٠٪
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
              الكلمات التي أخطأت بها
            </span>
            <div id={'mistakes-list'} className="flex flex-col divide-y divide-light-outline-variant border border-light-outline-variant/60 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm">
              <div className="p-gutter-md font-body text-body-md text-light-on-surface-variant text-center">
                لا توجد أخطاء مسجّلة حتى الآن
              </div>
            </div>
          </div>
          <button type={'button'} id={'restart-tasmee-btn'} className="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
            إعادة التسميع من البداية
          </button>
        </section>
      </main>
      {/* Fixed Bottom Dock: Floating Mushaf Controls with Expanded Eye Pill + 4-Tab Nav */}
      <div className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md mx-auto">
        {/* Live Gemini Recitation Status Strip (visible when mic is active) */}
        <div id={'recitation-live-bar'} className="hidden mx-page-margin mb-gutter-xs px-gutter-md py-gutter-sm rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-primary flex items-center justify-between gap-gutter-sm shadow-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary animate-pulse shrink-0" aria-hidden={'true'}>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-sm text-light-primary truncate" data-design-text-token={'label-sm'}>
                تسميع جمناي الدقيق (بدون هلوسة)
              </span>
              <span id={'recitation-progress-text'} className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                ٠ / ٥٢ كلمة • الأخطاء: ٠
              </span>
            </div>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button type={'button'} id={'sim-correct-btn'} title={'محاكاة كلمة صحيحة'} className="px-gutter-sm py-gutter-xs rounded bg-light-surface-variant text-light-primary font-label text-label-sm hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change">
              صحيحة
            </button>
            <button type={'button'} id={'sim-wrong-btn'} title={'محاكاة خطأ'} className="px-gutter-sm py-gutter-xs rounded bg-light-error-container text-light-on-error-container font-label text-label-sm hover:bg-light-error hover:text-light-on-error transition-colors duration-state-change">
              خطأ
            </button>
            <button type={'button'} id={'open-gemini-key-btn'} aria-label={'مفتاح جمناي'} title={'مفتاح جمناي'} className="w-7 h-7 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                key
              </span>
            </button>
          </div>
        </div>
        {/* Floating Action Row matching screenshot */}
        <div className="px-page-margin pb-gutter-md flex items-center justify-between gap-gutter-xs">
          {/* Smaller Mic Button */}
          <button id={'mic-recite-btn'} type={'button'} aria-pressed={'false'} aria-label={'بدء التسميع الصوتي عبر جمناي'} className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary border-2 border-accent flex items-center justify-center shrink-0 transition-colors duration-state-change">
            <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
              mic
            </span>
          </button>
          <div className="flex items-center gap-gutter-xs relative">
            {/* Eye Mode Popover Menu */}
            <div id={'eye-mode-menu'} role={'menu'} aria-label={'خيارات إخفاء الآيات'} className="absolute bottom-14 right-0 w-52 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-xs flex flex-col gap-gutter-xs shadow-sm z-30">
              <button type={'button'} role={'menuitemradio'} aria-checked={'true'} data-hide-mode={'all-ayahs'} className="eye-mode-option w-full flex items-center justify-between gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-surface-variant text-light-primary font-label text-label-sm text-right">
                <span>
                  إخفاء آيات الصفحة كاملة
                </span>
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  check
                </span>
              </button>
              <button type={'button'} role={'menuitemradio'} aria-checked={'false'} data-hide-mode={'words'} className="eye-mode-option w-full flex items-center justify-between gap-gutter-xs px-gutter-sm py-gutter-xs rounded text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm font-label text-label-sm text-right">
                <span>
                  إخفاء كلمات
                </span>
                <span className="material-symbols-outlined text-body-md opacity-0" aria-hidden={'true'}>
                  check
                </span>
              </button>
            </div>
            {/* Expanded Eye Pill: [eye-off] [<] [<<] */}
            <div role={'group'} aria-label={'أدوات إخفاء وإظهار الآيات'} className="inline-flex items-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-full p-gutter-xs">
              <button id={'eye-mode-btn'} type={'button'} aria-pressed={'true'} aria-expanded={'true'} aria-haspopup={'menu'} aria-label={'خيارات الإخفاء'} className="w-8 h-8 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  visibility_off
                </span>
              </button>
              <button id={'reveal-next-word-btn'} type={'button'} aria-label={'إظهار الكلمة التالية'} title={'إظهار الكلمة التالية'} className="w-8 h-8 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center hover:bg-light-surface-container">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </button>
              <button id={'reveal-next-ayah-btn'} type={'button'} aria-label={'إظهار الآية التالية'} title={'إظهار الآية التالية'} className="w-8 h-8 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center hover:bg-light-surface-container">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  keyboard_double_arrow_left
                </span>
              </button>
            </div>
            {/* Mushaf Format / Switcher Button */}
            <a href={'#/mushaf/format'} aria-label={'التبديل بين المصاحف وتنسيق المصحف'} title={'التبديل بين المصاحف'} className="w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center shrink-0 hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                menu_book
              </span>
            </a>
            {/* Mistakes Pill */}
            <button id={'mistakes-summary-btn'} type={'button'} className="inline-flex items-center gap-1 bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 px-gutter-md py-gutter-sm rounded-full shrink-0 hover:bg-light-surface-container-low transition-colors duration-state-change">
              <span id={'mistakes-btn-label'} className="font-label text-label-sm tabular-nums" data-design-text-token={'label-sm'}>
                أخطاء
              </span>
            </button>
          </div>
        </div>
        {/* 4-Tab Bottom Navigation */}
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
    {/* Gemini API Key Modal for Accurate Recitation */}
    <div id={'gemini-key-modal'} className="hidden fixed inset-0 z-50 bg-light-on-surface/40 flex items-end justify-center p-page-margin" role={'dialog'} aria-modal={'true'} aria-labelledby={'gemini-key-modal-title'}>
      <div className="w-full max-w-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
          <div className="flex flex-col">
            <h2 id={'gemini-key-modal-title'} className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              مفتاح جمناي للتسميع الدقيق
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              تدقيق حرفي صارم بدون هلوسة مقابل كلمات الصفحة
            </p>
          </div>
          <button type={'button'} id={'close-gemini-key-modal'} aria-label={'إغلاق'} className="w-9 h-9 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              close
            </span>
          </button>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <label htmlFor={'tasmee-gemini-key-input'} className="font-label text-label-sm text-light-on-surface">
            مفتاح جمناي
          </label>
          <input id={'tasmee-gemini-key-input'} type={'password'} dir={'ltr'} placeholder={'AIza...'} className="w-full rounded-md border border-light-outline-variant/60 bg-light-surface-container-low/75 backdrop-blur-sm px-gutter-md py-gutter-sm font-mono text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary" />
          <a href={'https://aistudio.google.com/app/apikey'} target={'_blank'} rel={'noopener noreferrer'} className="font-label text-label-sm text-light-primary underline self-start">
            انقر للحصول على المفتاح
          </a>
        </div>
        <button type={'button'} id={'save-tasmee-key-btn'} className="w-full py-gutter-sm px-gutter-md rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
          حفظ المفتاح وبدء التسميع
        </button>
      </div>
    </div>
    </>
  );
}
