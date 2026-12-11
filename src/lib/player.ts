// مشغّل التلاوة العام (يعيش خارج الشاشات فلا يتوقف بالتنقل): آية بآية من everyayah.com
// ذكي: يكمل عبر الصفحات والسور بنطاق يختاره المستخدم، بسملة بين السور، تكرار، مؤقّت نوم، يحفظ موضعه،
// ويربط شاشة القفل/الإشعار عبر Media Session، وعلى أندرويد يطلب خدمة المقدّمة ليبقى شغالاً وشاشة الهاتف مغلقة.
import { getAyat, getSurahs, arDigits } from './quran';
import { reciterName } from './reciters';

export type Scope = 'ayah' | 'page' | 'surah' | 'juz' | 'all';
export type PState = { cat: string; id: string; playing: boolean; reciter: string; speed: number; rpt: number; scope: Scope; sleep: number; sleepEnd: number; err: string; bsm: boolean };

const K = 'rw_player';
export const SCOPES: [Scope, string][] = [['ayah', 'آية واحدة'], ['page', 'حتى نهاية الصفحة'], ['surah', 'حتى نهاية السورة'], ['juz', 'حتى نهاية الجزء'], ['all', 'المصحف كله']];
export const SLEEPS = [0, 15, 30, 60];
const SPEEDS = [1, 1.25, 1.5, 0.75];

const defaults: PState = { cat: 'tarteel', id: '1-1', playing: false, reciter: 'Karim_Mansoori_40kbps', speed: 1, rpt: 0, scope: 'surah', sleep: 0, sleepEnd: 0, err: '', bsm: true };
const st: PState = (() => {
  let s: Partial<PState> = {};
  try { s = JSON.parse(localStorage.getItem(K) || '{}'); } catch { /* ignore */ }
  const r = localStorage.getItem('rw_reciter'); // توافق مع الإصدار السابق
  return { ...defaults, ...s, ...(r && !s.reciter ? { reciter: r } : {}), playing: false, sleep: 0, sleepEnd: 0, err: '' };
})();

export const audio = new Audio();
audio.preload = 'auto';
(audio as any).playsInline = true;

let A: any[] = [], S: any[] = [];
const idx = new Map<string, number>();
let ready: Promise<void> | null = null;
let basmalaFor = ''; // نحن الآن نشغّل بسملة تمهيدية قبل هذه الآية
let loadedId = '', switching = false;
let left = 0, sleepT: any = 0, pre: HTMLAudioElement | null = null;

export const init = () => (ready ||= Promise.all([getAyat(), getSurahs()]).then(([a, s]) => { A = a; S = s; a.forEach((x: any, i: number) => idx.set(x[0] + '-' + x[1], i)); left = st.rpt; setupSession(); }));
const p3 = (n: number) => ('00' + n).slice(-3);
const url = (s: number, a: number) => 'https://everyayah.com/data/' + st.reciter + '/' + p3(s) + p3(a) + '.mp3';
const snap = (): PState => ({ ...st });
const persist = () => { try { localStorage.setItem(K, JSON.stringify({ cat: st.cat, id: st.id, reciter: st.reciter, speed: st.speed, rpt: st.rpt, scope: st.scope, bsm: st.bsm })); localStorage.setItem('rw_reciter', st.reciter); } catch { /* ignore */ } };
const emit = () => { window.dispatchEvent(new CustomEvent('rw:player', { detail: snap() })); native(); };

function meta() {
  if (!('mediaSession' in navigator) || !S.length) return;
  const [s, a] = st.id.split('-').map(Number);
  try {
    (navigator as any).mediaSession.metadata = new MediaMetadata({ title: 'سورة ' + S[s - 1][1] + ' • آية ' + arDigits(a), artist: reciterName(st.reciter, st.cat).split(' • ')[0], album: 'روافد', artwork: [{ src: 'frames/frame-light.png', sizes: '512x512', type: 'image/png' }] });
    (navigator as any).mediaSession.playbackState = st.playing ? 'playing' : 'paused';
  } catch { /* ignore */ }
}
function setupSession() {
  if (!('mediaSession' in navigator)) return;
  const ms = (navigator as any).mediaSession, set = (n: string, f: () => void) => { try { ms.setActionHandler(n, f); } catch { /* ignore */ } };
  set('play', () => { void toggle(true); }); set('pause', () => pause());
  set('previoustrack', () => { void step(-1); }); set('nexttrack', () => { void step(1); });
  set('seekbackward', () => { audio.currentTime = Math.max(0, audio.currentTime - 10); }); set('seekforward', () => { audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 10); });
  set('stop', () => pause());
}
// خدمة المقدّمة على أندرويد (إضافة أصلية داخل المشروع إن وُجدت): تُبقي الصوت شغّالاً والشاشة مغلقة
function native() {
  try {
    const P = (window as any).Capacitor?.Plugins?.RawafedMedia; if (!P) return;
    const [s, a] = st.id.split('-').map(Number);
    if (st.playing) P.start({ title: 'سورة ' + (S[s - 1]?.[1] || '') + ' • آية ' + arDigits(a), text: reciterName(st.reciter, st.cat).split(' • ')[0] }); else P.stop();
  } catch { /* ignore */ }
}

function preload() {
  const i = idx.get(st.id); if (i == null || !A[i + 1]) return;
  const n = A[i + 1]; pre = new Audio(); pre.preload = 'auto'; pre.src = url(n[0], n[1]);
}

// حفظ الصوت للاستماع دون إنترنت (إعداد «حفظ الصوت بشكل دائم» في إعدادات المصحف)
let blobUrl = '';
async function srcFor(u: string): Promise<string> {
  try {
    if (localStorage.getItem('mushaf_persist_audio') === 'false' || !('caches' in window)) return u;
    const c = await caches.open('rw-audio'); const m = await c.match(u);
    if (m) { if (blobUrl) URL.revokeObjectURL(blobUrl); blobUrl = URL.createObjectURL(await m.blob()); return blobUrl; }
    void c.add(u).catch(() => { /* ignore */ });
  } catch { /* ignore */ }
  return u;
}
export async function playAt(id: string, bsm = false): Promise<void> {
  await init(); if (!idx.has(id)) return;
  st.id = id; basmalaFor = bsm ? id : '';
  const [s, a] = id.split('-').map(Number);
  switching = true;
  audio.src = await srcFor(bsm ? url(1, 1) : url(s, a)); loadedId = bsm ? '' : id; audio.playbackRate = st.speed;
  try { await audio.play(); st.playing = true; st.err = ''; } catch { st.playing = false; st.err = 'تعذّر التشغيل — تحقق من الاتصال'; }
  switching = false;
  meta(); persist(); emit(); preload();
}
export function pause() { audio.pause(); st.playing = false; meta(); emit(); }
export async function toggle(force?: boolean) {
  const on = force ?? !st.playing; if (!on) return pause(); await init();
  if (loadedId === st.id && audio.src && !audio.ended) { try { await audio.play(); st.playing = true; st.err = ''; } catch { st.playing = false; } meta(); emit(); } else await playAt(st.id);
}
export async function step(d: number, play?: boolean) {
  await init(); const i = idx.get(st.id) ?? 0, j = Math.max(0, Math.min(A.length - 1, i + d)), n = A[j];
  left = st.rpt; const id = n[0] + '-' + n[1];
  if (play ?? st.playing) await playAt(id); else { st.id = id; persist(); meta(); emit(); }
}
export async function select(id: string) { await init(); if (!idx.has(id)) return; left = st.rpt; if (st.playing) await playAt(id); else { st.id = id; persist(); meta(); emit(); } }

function stopAfter(c: any, n: any) {
  switch (st.scope) { case 'ayah': return true; case 'page': return c[2] !== n[2]; case 'surah': return c[0] !== n[0]; case 'juz': return c[3] !== n[3]; default: return false; }
}
audio.addEventListener('ended', async () => {
  if (basmalaFor) { await playAt(basmalaFor); return; }
  if (st.rpt !== 0 && (st.rpt < 0 || left > 1)) { if (st.rpt > 0) left--; await playAt(st.id); return; }
  left = st.rpt;
  const i = idx.get(st.id); if (i == null) return pause();
  const c = A[i], n = A[i + 1];
  if (!n || stopAfter(c, n)) return pause();
  await playAt(n[0] + '-' + n[1], st.bsm && n[0] !== c[0] && n[1] === 1 && n[0] !== 9 && n[0] !== 1);
});
audio.addEventListener('error', () => { if (!st.playing && !audio.src) return; st.playing = false; st.err = 'تعذّر تحميل التلاوة — تحقق من الاتصال'; meta(); emit(); });

export function setReciter(dir: string, cat = st.cat) { st.reciter = dir; st.cat = cat; persist(); if (st.playing) void playAt(st.id); else emit(); }
export function cycleSpeed() { st.speed = SPEEDS[(SPEEDS.indexOf(st.speed) + 1) % SPEEDS.length]; audio.playbackRate = st.speed; persist(); emit(); return st.speed; }
export function setRepeat(n: number) { st.rpt = n; left = n; persist(); emit(); }
export function cycleScope() { const k = SCOPES.findIndex((x) => x[0] === st.scope); st.scope = SCOPES[(k + 1) % SCOPES.length][0]; persist(); emit(); return st.scope; }
export function setScope(s: Scope) { st.scope = s; persist(); emit(); }
export function cycleSleep() {
  const k = (SLEEPS.indexOf(st.sleep) + 1) % SLEEPS.length; st.sleep = SLEEPS[k]; clearTimeout(sleepT); st.sleepEnd = 0;
  if (st.sleep) { st.sleepEnd = Date.now() + st.sleep * 60000; sleepT = setTimeout(() => { st.sleep = 0; st.sleepEnd = 0; pause(); }, st.sleep * 60000); }
  emit(); return st.sleep;
}
export const state = snap;
export const pageOf = (id: string) => { const i = idx.get(id); return i == null ? 0 : A[i][2]; };
export const recName = (dir: string, cat?: string) => reciterName(dir, cat || st.cat);

// توقّف/استئناف من خارج التطبيق (سماعة، مكالمة، أزرار الإشعار): نُبقي الحالة صادقة
audio.addEventListener('pause', () => { if (switching || audio.ended || !st.playing) return; st.playing = false; meta(); emit(); });
audio.addEventListener('play', () => { if (switching || st.playing) return; st.playing = true; st.err = ''; meta(); emit(); });
