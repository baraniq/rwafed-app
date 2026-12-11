// @ts-nocheck
// منقول حرفيًا من الستيتش: _11\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body m-0 p-0
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ayahs = document.querySelectorAll('.demo-ayah');
      var statusBadge = document.getElementById('demo-status-badge');
      var ayahLabel = document.getElementById('demo-ayah-label');
      var playBtn = document.getElementById('demo-play-btn');
      var playIcon = document.getElementById('demo-play-icon');
      var prevBtn = document.getElementById('demo-prev-btn');
      var nextBtn = document.getElementById('demo-next-btn');
      var speedBtn = document.getElementById('demo-speed-btn');
      var reciterToggle = document.getElementById('demo-reciter-toggle');
      var reciterDrawer = document.getElementById('demo-reciter-drawer');
      var tabTartil = document.getElementById('demo-tab-tartil');
      var tabMurattal = document.getElementById('demo-tab-murattal');
      var listTartil = document.getElementById('demo-list-tartil');
      var listMurattal = document.getElementById('demo-list-murattal');
      var reciterLabel = document.getElementById('demo-reciter-label');

      var currentIdx = 0;
      var playing = true;
      var speeds = ['١×', '١.٢٥×', '١.٥×', '٠.٧٥×'];
      var speedIdx = 0;

      function setActiveAyah(idx) {
        currentIdx = (idx + ayahs.length) % ayahs.length;
        ayahs.forEach(function (el, i) {
          if (i === currentIdx) {
            el.classList.add('bg-light-surface-variant', 'ring-1', 'ring-accent');
          } else {
            el.classList.remove('bg-light-surface-variant', 'ring-1', 'ring-accent');
          }
        });
        var lbl = ayahs[currentIdx].getAttribute('data-label') || '';
        if (ayahLabel) ayahLabel.textContent = lbl;
        if (statusBadge) statusBadge.textContent = (playing ? 'يُتلى الآن: ' : 'متوقف عند: ') + lbl;
      }

      ayahs.forEach(function (el, i) {
        el.addEventListener('click', function () {
          setActiveAyah(i);
        });
      });

      if (prevBtn) prevBtn.addEventListener('click', function () { setActiveAyah(currentIdx - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { setActiveAyah(currentIdx + 1); });

      if (playBtn && playIcon) {
        playBtn.addEventListener('click', function () {
          playing = !playing;
          playIcon.textContent = playing ? 'pause' : 'play_arrow';
          setActiveAyah(currentIdx);
        });
      }

      setInterval(function () {
        if (playing) {
          setActiveAyah(currentIdx + 1);
        }
      }, 2400);

      if (speedBtn) {
        speedBtn.addEventListener('click', function () {
          speedIdx = (speedIdx + 1) % speeds.length;
          speedBtn.textContent = speeds[speedIdx];
        });
      }

      if (reciterToggle && reciterDrawer) {
        reciterToggle.addEventListener('click', function () {
          var isHidden = reciterDrawer.classList.toggle('hidden');
          reciterToggle.setAttribute('aria-expanded', String(!isHidden));
        });
      }

      function setTab(isTartil) {
        if (!tabTartil || !tabMurattal || !listTartil || !listMurattal) return;
        tabTartil.setAttribute('aria-selected', String(isTartil));
        tabMurattal.setAttribute('aria-selected', String(!isTartil));
        tabTartil.className = 'px-2 py-0.5 rounded-full font-label text-label-sm ' + (isTartil ? 'bg-light-surface-variant border border-accent text-light-primary' : 'border border-transparent text-light-on-surface-variant');
        tabMurattal.className = 'px-2 py-0.5 rounded-full font-label text-label-sm ' + (!isTartil ? 'bg-light-surface-variant border border-accent text-light-primary' : 'border border-transparent text-light-on-surface-variant');
        listTartil.classList.toggle('hidden', !isTartil);
        listMurattal.classList.toggle('hidden', isTartil);
      }

      if (tabTartil) tabTartil.addEventListener('click', function () { setTab(true); });
      if (tabMurattal) tabMurattal.addEventListener('click', function () { setTab(false); });

      document.querySelectorAll('.demo-reciter-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          document.querySelectorAll('.demo-reciter-chip').forEach(function (c) {
            c.className = 'demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface';
          });
          chip.className = 'demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary';
          if (reciterLabel) reciterLabel.textContent = chip.getAttribute('data-reciter');
        });
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function MiniPlayer() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="w-full flex flex-col gap-gutter-sm">
      {/* Mushaf Page Excerpt with Active Ayah Highlight */}
      <section aria-label={'معاينة تظليل الآيات أثناء التلاوة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            سُورَةُ الْفَجْرِ
          </span>
          <span id={'demo-status-badge'} className="font-label text-label-sm text-light-on-surface-variant">
            يُتلى الآن: آية ١
          </span>
        </div>
        <div id={'demo-ayahs'} className="font-quran font-normal text-headline-md text-light-on-background leading-loose text-justify text-pretty">
          <span data-idx={'0'} data-label={'آية ١'} className="demo-ayah cursor-pointer rounded-sm px-1 bg-light-surface-variant ring-1 ring-accent transition-colors duration-state-change">
            وَالْفَجْرِ ﴿١﴾
          </span>
          <span data-idx={'1'} data-label={'آية ٢'} className="demo-ayah cursor-pointer rounded-sm px-1 transition-colors duration-state-change">
            وَلَيَالٍ عَشْرٍ ﴿٢﴾
          </span>
          <span data-idx={'2'} data-label={'آية ٣'} className="demo-ayah cursor-pointer rounded-sm px-1 transition-colors duration-state-change">
            وَالشَّفْعِ وَالْوَتْرِ ﴿٣﴾
          </span>
          <span data-idx={'3'} data-label={'آية ٤'} className="demo-ayah cursor-pointer rounded-sm px-1 transition-colors duration-state-change">
            وَاللَّيْلِ إِذَا يَسْرِ ﴿٤﴾
          </span>
          <span data-idx={'4'} data-label={'آية ٥'} className="demo-ayah cursor-pointer rounded-sm px-1 transition-colors duration-state-change">
            هَلْ فِي ذَٰلِكَ قَسَمٌ لِّذِي حِجْرٍ ﴿٥﴾
          </span>
        </div>
      </section>
      {/* Ultra-Compact Mini-Player Bar (floating above bottom bar without blocking reading) */}
      <section aria-label={'المشغل المصغر'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-accent rounded-full px-gutter-sm py-1 shadow-sm flex flex-col gap-1">
        <div className="flex items-center justify-between gap-gutter-xs min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <button id={'demo-prev-btn'} type={'button'} aria-label={'الآية السابقة'} className="w-6 h-6 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                skip_next
              </span>
            </button>
            <button id={'demo-play-btn'} type={'button'} aria-label={'تشغيل أو إيقاف'} className="w-7 h-7 rounded-full bg-light-surface-variant border border-accent text-light-primary flex items-center justify-center shrink-0">
              <span id={'demo-play-icon'} className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                pause
              </span>
            </button>
            <button id={'demo-next-btn'} type={'button'} aria-label={'الآية التالية'} className="w-6 h-6 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                skip_previous
              </span>
            </button>
            <span id={'demo-ayah-label'} className="font-label text-label-sm text-light-on-surface truncate">
              آية ١
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
              •
            </span>
            <span id={'demo-reciter-label'} className="font-label text-label-sm text-light-primary truncate">
              كريم منصوري
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button id={'demo-speed-btn'} type={'button'} className="px-1.5 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface">
              ١×
            </button>
            <button id={'demo-reciter-toggle'} type={'button'} aria-expanded={'false'} className="inline-flex items-center px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary">
              القارئ
            </button>
          </div>
        </div>
        <div id={'demo-reciter-drawer'} className="hidden border-t border-light-outline-variant pt-1.5 px-1 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-gutter-xs">
            <div role={'tablist'} aria-label={'فئات القراء'} className="inline-flex items-center p-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60">
              <button id={'demo-tab-tartil'} type={'button'} role={'tab'} aria-selected={'true'} className="px-2 py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
                روافد
              </button>
              <button id={'demo-tab-murattal'} type={'button'} role={'tab'} aria-selected={'false'} className="px-2 py-0.5 rounded-full border border-transparent font-label text-label-sm text-light-on-surface-variant">
                المرتل والمجود
              </button>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              ٠٠:٠٢ / ٠٠:٠٦
            </span>
          </div>
          <div id={'demo-list-tartil'} className="flex items-center gap-1 flex-wrap">
            <button type={'button'} data-reciter={'كريم منصوري'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
              كريم منصوري
            </button>
            <button type={'button'} data-reciter={'شهريار پرهيزگار'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              شهريار پرهيزگار
            </button>
            <button type={'button'} data-reciter={'عبد الباسط (مرتّل)'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              عبد الباسط (مرتّل)
            </button>
            <button type={'button'} data-reciter={'عبد الباسط (مجوّد)'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              عبد الباسط (مجوّد)
            </button>
          </div>
          <div id={'demo-list-murattal'} className="hidden flex items-center gap-1 flex-wrap">
            <button type={'button'} data-reciter={'كريم منصوري'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              كريم منصوري
            </button>
            <button type={'button'} data-reciter={'عبد الباسط'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              عبد الباسط
            </button>
            <button type={'button'} data-reciter={'شهريار پرهيزگار'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              شهريار پرهيزگار
            </button>
            <button type={'button'} data-reciter={'عبد الباسط'} className="demo-reciter-chip px-2 py-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
              عبد الباسط
            </button>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
