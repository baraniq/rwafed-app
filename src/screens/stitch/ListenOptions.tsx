// @ts-nocheck
// منقول حرفيًا من الستيتش: _10\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body m-0 p-0
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var tTab = document.getElementById('listen-tab-tartil');
      var mTab = document.getElementById('listen-tab-murattal');
      var tList = document.getElementById('listen-list-tartil');
      var mList = document.getElementById('listen-list-murattal');
      var playLabel = document.getElementById('listen-play-label');
      var playIcon = document.getElementById('listen-play-icon');
      var statusMeta = document.getElementById('listen-status-meta');
      var modeBtns = document.querySelectorAll('.listen-mode-btn');

      function setTab(isTartil) {
        if (!tTab || !mTab || !tList || !mList) return;
        tTab.setAttribute('aria-selected', String(isTartil));
        mTab.setAttribute('aria-selected', String(!isTartil));
        tTab.className = 'px-gutter-sm py-0.5 rounded-full font-label text-label-sm ' + (isTartil ? 'bg-light-surface-variant border border-accent text-light-primary' : 'border border-transparent text-light-on-surface-variant');
        mTab.className = 'px-gutter-sm py-0.5 rounded-full font-label text-label-sm ' + (!isTartil ? 'bg-light-surface-variant border border-accent text-light-primary' : 'border border-transparent text-light-on-surface-variant');
        tList.classList.toggle('hidden', !isTartil);
        mList.classList.toggle('hidden', isTartil);
      }
      if (tTab) tTab.addEventListener('click', function () { setTab(true); });
      if (mTab) mTab.addEventListener('click', function () { setTab(false); });
      document.querySelectorAll('.listen-reciter').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.listen-reciter').forEach(function (b) {
            b.className = 'listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface';
          });
          btn.className = 'listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary';
        });
      });

      modeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var isDownload = btn.getAttribute('data-listen-mode') === 'download';
          modeBtns.forEach(function (b) {
            var active = b === btn;
            b.setAttribute('aria-pressed', String(active));
            b.className = 'listen-mode-btn flex items-center justify-center gap-1.5 px-gutter-sm py-1.5 rounded-md font-label text-label-sm ' +
              (active ? 'bg-light-surface-variant border border-accent text-light-primary' : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface');
          });
          if (playLabel) playLabel.textContent = isDownload ? 'تشغيل وتنزيل التلاوة' : 'تشغيل التلاوة';
          if (playIcon) playIcon.textContent = isDownload ? 'download' : 'play_arrow';
          if (statusMeta) statusMeta.textContent = isDownload ? 'جاهز للحفظ • ١٤٠ ك.ب' : '٠٠:٠٠ / ٠٠:٠٦';
        });
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function ListenOptions() {
  useEffect(runStitch, []);
  return (
    <>
    <section aria-label={'قائمة خيارات الاستماع'} className="w-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-xs border-b border-light-outline-variant pb-gutter-xs">
        <div className="flex items-center gap-gutter-xs min-w-0">
          <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
            volume_up
          </span>
          <span className="font-label text-label-sm text-light-on-surface truncate">
            استماع للآية • سورة الفجر • آية ١
          </span>
        </div>
        <button type={'button'} aria-label={'إغلاق'} className="w-7 h-7 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm shrink-0">
          <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
            close
          </span>
        </button>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            اختيار القارئ
          </span>
          <div role={'tablist'} aria-label={'فئات القراء'} className="inline-flex items-center p-0.5 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60">
            <button id={'listen-tab-tartil'} type={'button'} role={'tab'} aria-selected={'true'} className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
              روافد
            </button>
            <button id={'listen-tab-murattal'} type={'button'} role={'tab'} aria-selected={'false'} className="px-gutter-sm py-0.5 rounded-full border border-transparent font-label text-label-sm text-light-on-surface-variant">
              المرتل والمجود
            </button>
          </div>
        </div>
        <div id={'listen-list-tartil'} className="flex items-center gap-gutter-xs flex-wrap">
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
            كريم منصوري
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            شهريار پرهيزگار
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            عبد الباسط (مرتّل)
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            عبد الباسط (مجوّد)
          </button>
        </div>
        <div id={'listen-list-murattal'} className="hidden flex items-center gap-gutter-xs flex-wrap">
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            كريم منصوري
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            عبد الباسط
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            شهريار پرهيزگار
          </button>
          <button type={'button'} className="listen-reciter px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            عبد الباسط
          </button>
        </div>
      </div>
      <div className="border-t border-light-outline-variant pt-gutter-xs flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-light-primary">
          سرعة التلاوة
        </span>
        <div className="flex items-center gap-gutter-xs flex-wrap">
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface">
            ٠.٧٥×
          </button>
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-variant border border-accent font-mono text-mono-sm text-light-primary">
            ١×
          </button>
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface">
            ١.٢٥×
          </button>
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface">
            ١.٥×
          </button>
        </div>
      </div>
      <div className="border-t border-light-outline-variant pt-gutter-xs flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-light-primary">
          نطاق التشغيل
        </span>
        <div className="flex items-center gap-gutter-xs flex-wrap">
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
            الآية المحددة فقط
          </button>
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            متابعة التلاوة
          </button>
          <button type={'button'} className="px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            إلى نهاية الصفحة
          </button>
        </div>
      </div>
      <div className="border-t border-light-outline-variant pt-gutter-xs flex flex-col gap-1.5">
        <span className="font-label text-label-sm text-light-primary">
          طريقة الاستماع
        </span>
        <div className="grid grid-cols-2 gap-gutter-xs">
          <button id={'mode-stream-only'} type={'button'} data-listen-mode={'stream'} aria-pressed={'true'} className="listen-mode-btn flex items-center justify-center gap-1.5 px-gutter-sm py-1.5 rounded-md bg-light-surface-variant border border-accent font-label text-label-sm text-light-primary">
            <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
              headphones
            </span>
            <span>
              استماع فقط
            </span>
          </button>
          <button id={'mode-listen-download'} type={'button'} data-listen-mode={'download'} aria-pressed={'false'} className="listen-mode-btn flex items-center justify-center gap-1.5 px-gutter-sm py-1.5 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface">
            <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
              download_for_offline
            </span>
            <span>
              استماع مع تنزيل
            </span>
          </button>
        </div>
      </div>
      <div className="border-t border-light-outline-variant pt-gutter-xs flex items-center justify-between gap-gutter-sm">
        <button id={'listen-play-btn'} type={'button'} className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-variant border border-accent text-light-primary font-label text-label-sm">
          <span id={'listen-play-icon'} className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
            play_arrow
          </span>
          <span id={'listen-play-label'}>
            تشغيل التلاوة
          </span>
        </button>
        <span id={'listen-status-meta'} className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          ٠٠:٠٠ / ٠٠:٠٦
        </span>
      </div>
    </section>
    </>
  );
}
