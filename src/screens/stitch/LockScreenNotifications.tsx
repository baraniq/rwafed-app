// @ts-nocheck
// منقول حرفيًا من الستيتش: _78\code.html
// صنف <body> الأصلي: bg-dark-background text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var adhanModes = {
        fajr: {
          badge: 'صوت السيد صادق',
          title: 'حان الآن موعد أذان الفجر',
          sub: 'النجف الأشرف · الصلاة خير من النوم',
          time: '05:26'
        },
        dhuhr: {
          badge: 'أذان النجف الأشرف',
          title: 'حان الآن موعد أذان الظهرين',
          sub: 'حيّ على خير العمل · وقت الفضيلة',
          time: '11:55'
        },
        quiet: {
          badge: 'تنبيه صامت + اهتزاز',
          title: 'دخل وقت صلاة العشاءين',
          sub: 'إشعار هادئ بدون صوت أذان',
          time: '17:12'
        }
      };

      document.querySelectorAll('.adhan-mode-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-adhan-mode');
          var d = adhanModes[key];
          if (!d) return;
          document.querySelectorAll('.adhan-mode-btn').forEach(function (b) {
            var active = b === btn;
            b.className = active
              ? 'adhan-mode-btn rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change'
              : 'adhan-mode-btn rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change';
          });
          document.getElementById('notif-adhan-badge').textContent = d.badge;
          document.getElementById('notif-adhan-title').textContent = d.title;
          document.getElementById('notif-adhan-sub').textContent = d.sub;
          document.getElementById('notif-adhan-time').textContent = d.time;
        });
      });

      var muteBtn = document.getElementById('notif-adhan-mute');
      var muteLbl = document.getElementById('notif-adhan-mute-lbl');
      if (muteBtn && muteLbl) {
        muteBtn.addEventListener('click', function () {
          muteLbl.textContent = muteLbl.textContent === 'إيقاف الصوت' ? 'تم كتم الأذان' : 'إيقاف الصوت';
        });
      }

      var dhikrIndex = 0;
      var dhikrItems = [
        {
          type: 'حديث شريف · الإمام الصادق (ع)',
          text: '«مَن سَرَّهُ أَن يُستَجابَ لَهُ فَلْيُطِبْ مَكسِبَهُ، وَلْيَصِلْ رَحِمَهُ»',
          btn: 'عرض دعاء'
        },
        {
          type: 'دعاء الفرج · مفاتيح الجنان',
          text: '«اللَّهُمَّ كُنْ لِوَلِيِّكَ الحُجَّةِ بنِ الحَسَنِ، صَلَواتُكَ عَلَيهِ وَعَلى آبائِهِ، في هذِهِ السّاعَةِ وَفي كُلِّ ساعَةٍ...»',
          btn: 'عرض حديث'
        }
      ];
      var switchBtn = document.getElementById('switch-dhikr-btn');
      if (switchBtn) {
        switchBtn.addEventListener('click', function () {
          dhikrIndex = (dhikrIndex + 1) % dhikrItems.length;
          var item = dhikrItems[dhikrIndex];
          document.getElementById('notif-dhikr-type').textContent = item.type;
          document.getElementById('notif-dhikr-text').textContent = item.text;
          switchBtn.querySelector('span:last-child').textContent = item.btn;
        });
      }

      var yesBtn = document.getElementById('prayer-yes-btn');
      var noBtn = document.getElementById('prayer-no-btn');
      var statusEl = document.getElementById('prayer-check-status');
      if (yesBtn && statusEl) {
        yesBtn.addEventListener('click', function () {
          statusEl.textContent = 'تقبّل الله طاعتكم — تم تسجيل صلاة الظهرين بنجاح ✓';
          statusEl.classList.remove('text-dark-on-surface-variant', 'text-dark-secondary');
          statusEl.classList.add('text-dark-primary');
        });
      }
      if (noBtn && statusEl) {
        noBtn.addEventListener('click', function () {
          statusEl.textContent = 'سنذكّرك مجدداً بعد ١٥ دقيقة لإدراك وقت الفضيلة ⏰';
          statusEl.classList.remove('text-dark-on-surface-variant', 'text-dark-primary');
          statusEl.classList.add('text-dark-secondary');
        });
      }

      var autoBtn = document.getElementById('lock-theme-auto-btn');
      var autoLbl = document.getElementById('lock-theme-auto-lbl');
      var isNight = true;
      if (autoBtn && autoLbl) {
        autoBtn.addEventListener('click', function () {
          isNight = !isNight;
          autoLbl.textContent = isNight ? 'تلقائي · ليلي' : 'تلقائي · نهاري';
          document.querySelectorAll('main article').forEach(function (card) {
            card.classList.toggle('bg-dark-surface-container-low/80', isNight);
            card.classList.toggle('bg-dark-surface-container-low/85', isNight);
            card.classList.toggle('bg-light-surface-container-lowest/85', !isNight);
            card.classList.toggle('border-dark-outline-variant/70', isNight);
            card.classList.toggle('border-light-outline-variant/70', !isNight);
            card.querySelectorAll('h2, p, span').forEach(function (el) {
              if (el.classList.contains('text-dark-on-surface')) {
                el.classList.remove('text-dark-on-surface');
                el.classList.add('text-light-on-surface');
              } else if (el.classList.contains('text-light-on-surface')) {
                el.classList.remove('text-light-on-surface');
                el.classList.add('text-dark-on-surface');
              }
              if (el.classList.contains('text-dark-on-surface-variant')) {
                el.classList.remove('text-dark-on-surface-variant');
                el.classList.add('text-light-on-surface-variant');
              } else if (el.classList.contains('text-light-on-surface-variant')) {
                el.classList.remove('text-light-on-surface-variant');
                el.classList.add('text-dark-on-surface-variant');
              }
            });
          });
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function LockScreenNotifications() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="relative min-h-screen w-full max-w-md mx-auto flex flex-col justify-between pb-gutter-xl overflow-hidden bg-dark-surface-container-lowest">
      {/* Atmospheric Lock Screen Wallpaper */}
      <img src={'https://lh3.googleusercontent.com/aida/ALJJyrA4IjqcXm_9lzisga7s6478lj56xcDso3C6voym1ta7ItxhxenNzF7Db9_GECNa98KgUsPtTAlf2NtZeMSw0NQRqN0SZcZJ2yJUwjAvj3ca_FzB9AZRU8fJo6EaLRFIIZrmnsJT6RmEJH_r4mUl5Avak9O6cD8ffpCNn3ClkuimsVp-ur31T1GjKmw1E7ly8HsQ0YzWeBUP3LjfOsIwENoSc2cQLp0nMBinGpkbESHMQbxeWtQOyB1jxHYu'} alt={''} aria-hidden={'true'} className="absolute inset-0 w-full h-full object-cover opacity-55" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(14,14,12,0.72) 0%, rgba(54,39,27,0.45) 45%, rgba(14,14,12,0.88) 100%)' }}>
      </div>
      {/* Top Lock Screen Bar + Back */}
      <header className="relative z-10 px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-sm">
        <a href={'#/s/Notifications'} aria-label={'العودة إلى الإشعارات'} className="lock-glass-pill inline-flex items-center gap-1 rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
          <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
            arrow_forward
          </span>
          <span>
            الإشعارات
          </span>
        </a>
        <button type={'button'} id={'lock-theme-auto-btn'} className="lock-glass-pill inline-flex items-center gap-1 rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md text-dark-primary border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
          <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
            brightness_auto
          </span>
          <span id={'lock-theme-auto-lbl'}>
            تلقائي · ليلي
          </span>
        </button>
      </header>
      {/* Lock Screen Clock & Date */}
      <section aria-label={'ساعة شاشة القفل'} className="relative z-10 px-page-margin py-gutter-md flex flex-col items-center text-center gap-gutter-xs">
        <span id={'lock-clock-time'} className="font-display text-display-lg text-dark-on-surface tabular-nums tracking-tight" dir={'ltr'}>
          05:26
        </span>
        <span id={'lock-clock-date'} className="font-label text-label-lg text-dark-on-surface-variant" data-design-text-token={'label-lg'}>
          الثلاثاء، ٢٩ جمادى الآخرة ١٤٤٨ هـ
        </span>
        <span id={'lock-sync-note'} className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
          متزامن تلقائياً مع مظهر وإعدادات روافد
        </span>
        {/* Adhan Type Preview Switcher */}
        <div className="mt-gutter-sm flex flex-wrap items-center justify-center gap-gutter-xs" role={'group'} aria-label={'معاينة نوع الأذان'}>
          <button type={'button'} data-adhan-mode={'fajr'} className="adhan-mode-btn rounded-full px-gutter-md py-gutter-xs bg-dark-primary text-dark-on-primary font-label text-label-sm transition-colors duration-state-change">
            أذان الفجر
          </button>
          <button type={'button'} data-adhan-mode={'dhuhr'} className="adhan-mode-btn rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
            أذان الظهرين
          </button>
          <button type={'button'} data-adhan-mode={'quiet'} className="adhan-mode-btn rounded-full px-gutter-md py-gutter-xs bg-dark-surface-container-low/80 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container transition-colors duration-state-change">
            تنبيه صامت
          </button>
        </div>
      </section>
      {/* Glass Lock-Screen Notification Stack */}
      <main className="relative z-10 px-page-margin flex-1 flex flex-col gap-gutter-md">
        {/* 1. Adhan Notification Card (According to Adhan Type) */}
        <article aria-label={'إشعار الأذان'} className="rounded-xl bg-dark-surface-container-low/80 backdrop-blur-md border border-dark-outline-variant/70 p-gutter-md flex flex-col gap-gutter-sm shadow-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="w-6 h-6 rounded-md bg-dark-primary text-dark-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                  mosque
                </span>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                روافد · الأذان
              </span>
            </div>
            <span id={'notif-adhan-badge'} className="rounded-full px-gutter-sm py-0.5 bg-dark-surface-variant text-dark-primary font-label text-label-sm" data-design-text-token={'label-sm'}>
              صوت السيد صادق
            </span>
          </div>
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 id={'notif-adhan-title'} className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                حان الآن موعد أذان الفجر
              </h2>
              <p id={'notif-adhan-sub'} className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                النجف الأشرف · الصلاة خير من النوم
              </p>
            </div>
            <span id={'notif-adhan-time'} className="font-mono text-mono-sm text-dark-secondary tabular-nums shrink-0" dir={'ltr'} data-design-text-token={'mono-sm'}>
              05:26
            </span>
          </div>
          <div className="flex items-center gap-gutter-xs pt-gutter-xs border-t border-dark-outline-variant/50">
            <button type={'button'} id={'notif-adhan-mute'} className="flex-1 inline-flex items-center justify-center gap-1 rounded-md py-gutter-xs px-gutter-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                volume_off
              </span>
              <span id={'notif-adhan-mute-lbl'}>
                إيقاف الصوت
              </span>
            </button>
            <a href={'#/s/page_33'} className="flex-1 inline-flex items-center justify-center gap-1 rounded-md py-gutter-xs px-gutter-sm bg-dark-primary text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change">
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                auto_stories
              </span>
              <span>
                التعقيبات
              </span>
            </a>
          </div>
        </article>
        {/* 2. Dua / Hadith Reminder Card */}
        <article aria-label={'تذكير بالدعاء والحديث'} className="rounded-xl bg-dark-surface-container-low/80 backdrop-blur-md border border-dark-outline-variant/70 p-gutter-md flex flex-col gap-gutter-sm shadow-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="w-6 h-6 rounded-md bg-dark-secondary text-dark-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                  menu_book
                </span>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                روافد · ذكّرني
              </span>
            </div>
            <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
              قبل ١٢ د
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span id={'notif-dhikr-type'} className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              حديث شريف · الإمام الصادق (ع)
            </span>
            <p id={'notif-dhikr-text'} className="font-body text-body-md text-dark-on-surface leading-relaxed" data-design-text-token={'body-md'}>
              «مَن سَرَّهُ أَن يُستَجابَ لَهُ فَلْيُطِبْ مَكسِبَهُ، وَلْيَصِلْ رَحِمَهُ»
            </p>
          </div>
          <div className="flex items-center justify-between gap-gutter-xs pt-gutter-xs border-t border-dark-outline-variant/50">
            <button type={'button'} id={'switch-dhikr-btn'} className="inline-flex items-center gap-1 rounded-md py-gutter-xs px-gutter-md bg-dark-surface-container text-dark-primary border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                refresh
              </span>
              <span>
                عرض دعاء
              </span>
            </button>
            <a href={'#/s/RemindMe'} className="inline-flex items-center gap-1 font-label text-label-sm text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change">
              <span>
                فتح التذكير
              </span>
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </article>
        {/* 3. Interactive Prayer Check Card ("هل صليت صلاة الكذا؟") */}
        <article aria-label={'متابعة أداء الصلاة'} className="rounded-xl bg-dark-surface-container-low/85 backdrop-blur-md border border-dark-primary/50 p-gutter-md flex flex-col gap-gutter-sm shadow-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs">
              <span className="w-6 h-6 rounded-md bg-dark-primary-container text-dark-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                  task_alt
                </span>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                روافد · محاسبة الصلاة
              </span>
            </div>
            <span className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
              قبل ٤٥ د
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 id={'prayer-check-question'} className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
              هل صلّيت صلاة الظهرين؟
            </h2>
            <p id={'prayer-check-status'} className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
              سجّل أداءك مباشرة من شاشة القفل دون فتح التطبيق
            </p>
          </div>
          <div id={'prayer-check-actions'} className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
            <button type={'button'} id={'prayer-yes-btn'} className="inline-flex items-center justify-center gap-1 rounded-md py-gutter-sm px-gutter-sm bg-dark-primary text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change">
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                check_circle
              </span>
              <span>
                نعم، صلّيت
              </span>
            </button>
            <button type={'button'} id={'prayer-no-btn'} className="inline-flex items-center justify-center gap-1 rounded-md py-gutter-sm px-gutter-sm bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant/70 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                schedule
              </span>
              <span>
                لا، لم أصلِّ
              </span>
            </button>
          </div>
        </article>
      </main>
      {/* Lock Screen Bottom Hint */}
      <footer className="relative z-10 px-page-margin pt-gutter-md flex flex-col items-center gap-gutter-xs">
        <div className="w-28 h-1 rounded-full bg-dark-on-surface/40">
        </div>
      </footer>
    </div>
    </>
  );
}
