import { useSyncExternalStore } from 'react';

/** تخزين محلي بسيط مع إشعار المشتركين */
function persisted<T>(key: string, initial: T) {
  let value: T = initial;
  try {
    const raw = localStorage.getItem(key);
    if (raw) value = { ...initial, ...JSON.parse(raw) };
  } catch { /* بيانات تالفة: نبدأ من الافتراضي */ }
  const subs = new Set<() => void>();
  return {
    get: () => value,
    set(patch: Partial<T> | ((v: T) => T)) {
      value = typeof patch === 'function' ? patch(value) : { ...value, ...patch };
      localStorage.setItem(key, JSON.stringify(value));
      subs.forEach((f) => f());
    },
    reset() { value = initial; localStorage.removeItem(key); subs.forEach((f) => f()); },
    subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
  };
}

export type Mode = 'paper' | 'black'; // الدافئ والأسود فقط

export const settings = persisted('rawafed.settings', {
  mode: 'black' as Mode, // الوضع الافتراضي في سكربت الستيتش
  readerSize: 22,
  hijriOffset: 0,
  keepAwake: true,
  perf: false,        // وضع الأداء السريع: إيقاف تأثيرات التمويه
  haptics: true,      // الاهتزاز عند اللمس
  mushafHaptics: true,// الاهتزاز عند اختيار آية في المصحف
  themed: false,      // هل غيّر المستخدم لون المظهر أو الزجاج
  accent: '#574330',  // لون المظهر
  glassOn: true,      // التأثير الزجاجي
  glassRgb: '28, 28, 25',
  glassAlpha: 0.78,
});

// الوضع الأبيض محذوف: من اختاره سابقاً ينتقل إلى الدافئ
if ((settings.get().mode as string) === 'white') settings.set({ mode: 'paper' });
if (String(settings.get().accent || '').toLowerCase() === '#004337') settings.set({ accent: '#574330' });

/** إعدادات المواقيت: الموقع الافتراضي النجف الأشرف (مدينة الستيتش)، والطريقة الافتراضية معهد اللواء — قم */
export const prayerPrefs = persisted('rawafed.prayer', {
  lat: 32.028, lng: 44.33, city: 'النجف الأشرف',
  method: 'qom' as 'qom' | 'tehran' | 'karachi' | 'ummalqura',
  system: 3 as 3 | 5,
  ihtiyat: 2,
  adjust: {} as Partial<Record<'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha', number>>,
});

export interface Bookmark { id: string; section: string; title: string; para: number; at: number }
export interface MyDua { id: string; title: string; text: string; at: number }

export const library = persisted('rawafed.library', {
  /** موضع القراءة لكل دعاء */
  marks: {} as Record<string, Bookmark>,
  /** آخر ما قُرئ (للمتابعة والأرشيف) */
  recent: [] as Bookmark[],
  /** عدد مرات فتح كل دعاء */
  opens: {} as Record<string, number>,
  favorites: [] as string[],
  /** أدعية أضافها المستخدم بنفسه */
  mine: [] as MyDua[],
});

export function useStore<T>(s: { get: () => T; subscribe: (f: () => void) => () => void }): T {
  return useSyncExternalStore(s.subscribe, s.get, s.get);
}

/** نظام الأوضاع الثلاثة في الستيتش: data-tarateel-mode على <html> وصنف dark للأسود */
export function applyTheme(s = settings.get()) {
  const r = document.documentElement;
  r.classList.toggle('rw-perf', !!s.perf);
  r.classList.toggle('rw-themed', !!s.themed);
  const mode: Mode = (s.mode as string) === 'black' ? 'black' : 'paper'; // أي وضع قديم (أبيض) يصير دافئاً
  r.classList.add('rw-glass-off'); // بلا زجاج
  r.style.setProperty('--rw-accent', s.accent);
  r.style.setProperty('--rw-glass', mode === 'black' ? 'rgb(28, 28, 25)' : 'rgb(252, 249, 244)');
  try { const bg = localStorage.getItem('rw_pc_bg'); r.style.setProperty('--rw-pc-bg', bg ? 'url(' + bg + ')' : 'none'); } catch { /* ignore */ }
  syncWake(!!s.keepAwake);
  r.setAttribute("data-tarateel-mode", mode);
  r.classList.toggle("dark", mode === "black");
  document.querySelector("meta[name=theme-color]")?.setAttribute("content", mode === "black" ? "#0F0E0D" : "#F6F0E4");
}

/* ===== تفضيلات الواجهة: الاهتزاز، إبقاء الشاشة مضاءة ===== */
let wakeLock: any = null;
let wantWake = false;
async function syncWake(on: boolean) {
  wantWake = on;
  const nav: any = navigator;
  if (!nav.wakeLock) return;
  try {
    if (on && !wakeLock && document.visibilityState === 'visible') {
      wakeLock = await nav.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { /* الجهاز لا يدعم القفل أو رفض الطلب */ }
}
let uiInit = false;
export function initUiPrefs() {
  if (uiInit) return; uiInit = true;
  document.addEventListener('click', (e) => {
    if (!settings.get().haptics || !navigator.vibrate) return;
    const t = e.target as Element | null;
    if (t && t.closest && t.closest('button, a, [role="switch"]')) navigator.vibrate(8);
  }, true);
  const fit = () => { const small = Math.min(window.innerWidth, window.innerHeight); document.documentElement.classList.toggle('rw-tablet', small >= 600); };
  fit(); window.addEventListener('resize', fit);
  document.addEventListener('visibilitychange', () => { if (wantWake) syncWake(true); });
}
/** يحفظ صورة خلفية بطاقة الصلاة (dataURL) أو يحذفها */
export function setPrayerBg(dataUrl: string | null) {
  try { if (dataUrl) localStorage.setItem('rw_pc_bg', dataUrl); else localStorage.removeItem('rw_pc_bg'); } catch { /* حجم ممتلئ */ }
  applyTheme();
}
