// منقول حرفيًا من الستيتش: _69/code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import * as player from '../lib/player';
import { RECITER_TABS, reciterName } from '../lib/reciters';
import { createTasmee, setKey } from '../lib/tasmee';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useAsync } from '../lib/hooks';
import { getAyat, getSurahs, pageHtml, arDigits, qpcPage, qpcFace, qpcReady, qpcPageHtml, pp, LGI, ruleColor, tj } from '../lib/quran';
import { query, go } from '../lib/router';
import { settings, useStore, applyTheme } from '../lib/store';
import { runMushaf69 } from '../stitch/mushaf69';

const LAST = 'rawafed_mushaf_page';
// أسماء الأحكام في دليل روافد ك
const ruleName = (r: string) => (LGI.find((x) => x[0] === r) || [, , ''])[2];


/** قائمة لمس الآية بتصميم ستيتش: ٩ خيارات في شبكة ٣×٣ تحت الآية المحددة */
const AYAH_MENU: [string, string, string][] = [
  ['استماع الآية', 'play_circle', 'استماع للآية'],
  ['استماع إلى...', 'headphones', '#/s/ListenOptions'],
  ['تسميع', 'mic', '@tasmee'],
  ['تفضيل', 'star', 'إضافة علامة مرجعية'],
  ['ملاحظة', 'edit_note', 'إضافة ملاحظة'],
  ['تفسير (نص)', 'menu_book', '#ayah-tafsir-link'],
  ['نسخ', 'content_copy', 'نسخ الآية'],
  ['مشاركة النص والصوت والصورة', 'share', 'مشاركة الآية'],
  ['تفاصيل الآية', 'info', '#ayah-details-link'],
];
function AyahMenu() {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  useEffect(() => {
    const open = (e: Event) => {
      const d = (e as CustomEvent).detail as { top: number; bottom: number; x?: number; y?: number };
      const W = 186, H = 124, vw = innerWidth, vh = innerHeight;
      const x = d.x ?? vw / 2, y = d.y ?? d.top;
      // مغناطيسي: تتمركز القائمة تحت الإصبع، وتنقلب فوقه إن لم تتسع، وتبقى داخل الشاشة
      const left = Math.min(vw - W - 8, Math.max(8, x - W / 2));
      const below = y + 24 + H < vh - 8;
      setPos({ left, top: below ? y + 24 : Math.max(8, y - 24 - H) });
    };
    const close = () => { setPos(null); };
    addEventListener('rw:ayah-menu', open); addEventListener('rw:ayah-menu-close', close);
    return () => { removeEventListener('rw:ayah-menu', open); removeEventListener('rw:ayah-menu-close', close); };
  }, []);
  if (!pos) return null;
  const run = (t: string) => {
    if (t === '@tasmee') {
      const id = document.querySelector('#mushaf-page-text .ayah-item.rw-hl')?.getAttribute('data-ayah-id') || '';
      document.querySelectorAll('.ayah-item.rw-hl').forEach((el) => el.classList.remove('rw-hl'));
      dispatchEvent(new CustomEvent('rw:tasmee-open', { detail: { id } })); dispatchEvent(new CustomEvent('rw:ayah-menu-close')); setPos(null); return;
    }
    if (t.startsWith('#/')) { location.hash = t; return; }
    const el = (t.startsWith('#') ? document.getElementById(t.slice(1)) : document.querySelector('.ayah-opt[data-action="' + t + '"]')) as HTMLElement | null;
    el?.click();
    setPos(null);
  };
  return (
    <div role={'dialog'} aria-label={'خيارات الآية'} id={'rw-ayah-menu'} className="fixed z-40 w-[186px] rounded-lg bg-[#FFFDF7] text-[#1D1C14] shadow-xl border border-[#8B735D]/20 p-1" style={{ top: pos.top, left: pos.left }}>
      <div className="grid grid-cols-3 gap-0.5">
        {AYAH_MENU.map(([label, icon, t]) => (
          <button key={label} type={'button'} data-rw-act={label} onClick={() => run(t)} className="flex flex-col items-center justify-start gap-0 text-center rounded-md px-0.5 py-0.5 hover:bg-[#E8E2D6]/70 active:bg-[#E8E2D6]">
            <span className="material-symbols-outlined text-[16px] leading-none text-[#705A46]" aria-hidden={'true'} style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>{icon}</span>
            <span className="font-label text-[8.5px] leading-[1.1]">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** منتقي القراء بتصميم ستيتش: ٣ تبويبات + بحث */
function ReciterPicker() {
  const [tab, setTab] = useState(() => player.state().cat || 'tarteel');
  const [q, setQ] = useState('');
  const [cur, setCur] = useState(() => player.state());
  useEffect(() => { const f = (e: Event) => setCur((e as CustomEvent).detail); addEventListener('rw:player', f); return () => removeEventListener('rw:player', f); }, []);
  const norm = (x: string) => x.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
  const t = RECITER_TABS.find((x) => x.key === tab) || RECITER_TABS[0];
  const items = t.items.filter((i) => !q.trim() || norm(i.name).includes(norm(q)));
  return (
    <div className="flex flex-col gap-1.5">
      <div role={'tablist'} aria-label={'فئات القراء'} className="inline-flex self-start items-center p-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant/60">
        {RECITER_TABS.map((x) => (
          <button key={x.key} type={'button'} role={'tab'} aria-selected={x.key === tab} onClick={() => setTab(x.key)} className={'px-2 py-0.5 rounded-full font-label text-label-sm border ' + (x.key === tab ? 'bg-dark-surface-variant border-accent text-dark-primary' : 'border-transparent text-dark-on-surface-variant')}>{x.label}</button>
        ))}
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} type={'search'} placeholder={'ابحث عن قارئ…'} aria-label={'بحث عن قارئ'} className="w-full rounded-full bg-dark-surface-container border border-dark-outline-variant px-3 py-1 font-label text-label-sm text-dark-on-surface outline-none" />
      <div className="flex items-center gap-1 flex-wrap max-h-28 overflow-y-auto">
        {items.map((i) => {
          const on = cur.reciter === i.dir && cur.cat === t.key;
          return <button key={t.key + i.dir + i.name} disabled={i.soon} title={i.soon ? 'الصوت غير متوفر بعد' : undefined} type={'button'} data-dir={i.dir} aria-pressed={on} onClick={() => { if (!i.soon) player.setReciter(i.dir, t.key); }} className={'mini-reciter-chip px-2 py-0.5 rounded-full border font-label text-label-sm ' + (i.soon ? 'opacity-50 ' : '') + (on ? 'bg-dark-surface-variant border-accent text-dark-primary' : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface')}>{i.name}{i.soon ? ' (قريبًا)' : ''}</button>;
        })}
        {!items.length && <span className="font-label text-label-sm text-dark-on-surface-variant">لا نتائج</span>}
      </div>
    </div>
  );
}

/** سجل الإنجازات والأخطاء (كما في ستيتش: يُحفظ تلقائيًا على الجهاز) */
const STATS_KEY = 'tasmee_stats_v1';
type Stat = { id: number; mode: string; surah: string; ayah: string; correct: number; errors: number; dateOnly: string; time: string };
const loadStats = (): Stat[] => { try { return JSON.parse(localStorage.getItem(STATS_KEY) || '[]'); } catch { return []; } };
const saveStats = (l: Stat[]) => { try { localStorage.setItem(STATS_KEY, JSON.stringify(l.slice(0, 60))); } catch { /* */ } };
const recordStat = (mode: string, label: string, isErr: boolean) => {
  const [sr, ay] = label.split('•').map((x) => x.trim()); const surah = (sr || '').replace(/^سورة\s*/, ''); const ayah = (ay || '').replace(/^آية\s*/, '');
  const l = loadStats(); const d = new Date();
  const dateOnly = d.toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }), time = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  const ex = l.find((i) => i.mode === mode && i.ayah === ayah && i.surah === surah && i.dateOnly === dateOnly);
  if (ex) { if (isErr) ex.errors++; else ex.correct++; ex.time = time; } else l.unshift({ id: Date.now(), mode, surah, ayah, correct: isErr ? 0 : 1, errors: isErr ? 1 : 0, dateOnly, time });
  saveStats(l);
};
function StatsModal({ onClose }: { onClose: () => void }) {
  const [f, setF] = useState('all');
  const [all, setAll] = useState(loadStats);
  const list = f === 'all' ? all : all.filter((x) => x.mode === f);
  const ok = list.reduce((t, x) => t + (x.correct || 0), 0), bad = list.reduce((t, x) => t + (x.errors || 0), 0), tot = ok + bad;
  const acc = tot ? Math.round((ok / tot) * 100) : 100;
  const tabs: [string, string][] = [['all', 'الكل'], ['ترتيل', 'ترتيل'], ['الاختبار', 'الاختبار']];
  return (
    <div id={'tasmee-stats-modal'} dir={'rtl'} role={'dialog'} aria-modal={'true'} aria-label={'إحصائيات التسميع والأخطاء'} className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm px-3 py-4">
      <div className="w-full max-w-[360px] max-h-[88vh] flex flex-col rounded-3xl overflow-hidden bg-dark-surface border border-dark-outline/40 shadow-2xl text-dark-on-surface">
        <div className="px-4 pt-4 pb-3 border-b border-dark-outline/25 flex items-center justify-between">
          <div><h2 className="font-title text-title-md font-bold">سجل الإنجازات والأخطاء</h2><p id={'tasmee-stats-motto'} className="font-label text-label-sm text-dark-primary mt-0.5">{acc >= 85 ? 'ما شاء الله! إتقان ممتاز، واصل المراجعة' : 'بارك الله في همّتك! كل خطأ تصححه اليوم يثبّت حفظك غداً'}</p></div>
          <button id={'tasmee-stats-close-btn'} type={'button'} onClick={onClose} aria-label={'إغلاق'} className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-dark-surface-container"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>close</span></button>
        </div>
        <div className="grid grid-cols-3 gap-2 px-4 pt-3 text-center">
          {([[ok, 'إنجاز صحيح', 'tasmee-stat-correct', 'text-emerald-500'], [bad, 'أخطاء', 'tasmee-stat-errors', 'text-red-500'], [acc + '%', 'نسبة الإتقان', 'tasmee-stat-accuracy', 'text-dark-primary']] as [number | string, string, string, string][]).map(([v, l, id, c]) => (
            <div key={id} className="rounded-2xl p-2.5 bg-dark-surface-container border border-dark-outline/25"><div id={id} className={'font-title text-lg font-extrabold ' + c}>{typeof v === 'number' ? arDigits(v) : arDigits(v.replace('%', '')) + '%'}</div><div className="font-label text-label-sm opacity-80">{l}</div></div>
          ))}
        </div>
        <div className="px-4 pt-3 flex items-center gap-1.5">
          {tabs.map(([k, l]) => <button key={k} type={'button'} data-stats-filter={k} onClick={() => setF(k)} className={'tasmee-stats-tab flex-1 py-1.5 rounded-full font-label text-label-md ' + (f === k ? 'bg-dark-primary text-dark-on-primary font-bold' : 'bg-dark-surface-container')}>{l}</button>)}
        </div>
        <div id={'tasmee-stats-list'} className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
          {!list.length ? <div className="text-center py-8 font-label text-label-sm opacity-70">لا توجد جلسات مسجلة بعد في هذا الوضع. ابدأ بالتسميع أو الاختبار وستظهر إنجازاتك هنا!</div>
            : list.map((i) => (
              <div key={i.id} className="rounded-2xl p-3 bg-dark-surface-container border border-dark-outline/20 flex items-center justify-between gap-2">
                <div><div className="flex items-center gap-1.5"><span className="font-label text-[10px] font-bold px-2 py-0.5 rounded-full bg-dark-surface-variant text-dark-primary">{i.mode}</span><span className="font-label text-label-md font-bold">{i.surah} • الآية {i.ayah}</span></div><div className="font-label text-label-sm opacity-65 mt-1">{i.dateOnly} • {i.time}</div></div>
                <div className="flex items-center gap-2 font-label text-label-md font-bold shrink-0"><span className="text-emerald-500">+{arDigits(i.correct)}</span><span className="text-red-500">-{arDigits(i.errors)}</span></div>
              </div>
            ))}
        </div>
        <div className="px-4 py-2.5 border-t border-dark-outline/20 flex items-center justify-between">
          <button id={'tasmee-stats-clear-btn'} type={'button'} onClick={() => { saveStats([]); setAll([]); }} className="font-label text-label-sm text-red-500 font-semibold">مسح السجل</button>
          <span className="font-label text-label-sm opacity-65">يتم الحفظ تلقائياً</span>
        </div>
      </div>
    </div>
  );
}

/** مودال مفتاح Gemini المجاني (من ستيتش) — يبقى المفتاح على جهازك فقط */
function KeyPanel({ onSaved, onCancel }: { onSaved: () => void; onCancel?: () => void }) {
  const [v, setV] = useState('');
  const [err, setErr] = useState('');
  const save = () => { if (v.trim().length < 20) { setErr('المفتاح قصير — انسخه كاملًا'); return; } setKey(v); setV(''); onSaved(); };
  return (
    <div id={'tasmee-key'} dir={'rtl'} role={'dialog'} aria-modal={'true'} aria-label={'إضافة مفتاح Gemini المجاني'} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 backdrop-blur-sm px-4">
      <div className="w-full max-w-[360px] rounded-3xl overflow-hidden bg-dark-surface border border-dark-outline/40 shadow-2xl text-dark-on-surface p-5 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div><h2 className="font-title text-title-md font-bold">تفعيل الاستماع الذكي (Gemini)</h2><p className="font-label text-label-sm opacity-75 mt-1 leading-relaxed">للتعرف الدقيق على تلاوتك بالذكاء الاصطناعي، أضف مفتاح Gemini المجاني من Google AI Studio.</p></div>
          <button id={'tasmee-gemini-close-btn'} type={'button'} onClick={onCancel} aria-label={'إغلاق'} className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-dark-surface-container shrink-0"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>close</span></button>
        </div>
        <a id={'tasmee-gemini-studio-link'} href={'https://aistudio.google.com/apikey'} target={'_blank'} rel={'noopener noreferrer'} className="w-full py-2.5 px-4 rounded-2xl bg-dark-primary text-dark-on-primary font-label text-label-md font-bold flex items-center justify-center gap-2 shadow"><span className="material-symbols-outlined text-[16px]" aria-hidden={'true'}>open_in_new</span><span>إضافة المفتاح من Google AI Studio</span></a>
        <div className="space-y-2">
          <label htmlFor={'tasmee-key-input'} className="block font-label text-label-sm font-semibold opacity-85">الصق المفتاح المجاني هنا:</label>
          <input id={'tasmee-key-input'} value={v} onChange={(e) => setV(e.target.value)} type={'password'} dir={'ltr'} placeholder={'AIzaSy...'} autoComplete={'off'} className="w-full rounded-xl border border-dark-outline/45 bg-transparent px-3 py-2.5 text-dark-on-surface" />
          {err && <p role={'alert'} className="font-label text-label-sm text-dark-error">{err}</p>}
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button id={'tasmee-gemini-save-btn'} type={'button'} onClick={save} className="flex-1 py-2.5 rounded-xl bg-dark-primary text-dark-on-primary font-label text-label-md font-bold">حفظ وتفعيل</button>
          <button id={'tasmee-gemini-cancel-btn'} type={'button'} onClick={onCancel} className="px-4 py-2.5 rounded-xl bg-dark-surface-container font-label text-label-md font-semibold">لاحقاً</button>
        </div>
      </div>
    </div>
  );
}

type ExW = { g: string; t: string; fam: string; fp: string };
/** وضع «اختبار» من ستيتش: بطاقة آية تظهر أول كلماتها وتُرتّل الباقي من حفظك */
function ExamOverlay({ onClose }: { onClose: () => void }) {
  const deck = useMemo(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('#mushaf-page-text .ayah-item[data-t]'));
    const by = new Map<string, ExW[]>(); const lab = new Map<string, string>();
    els.forEach((e) => { const id = e.getAttribute('data-ayah-id') || ''; if (!by.has(id)) { by.set(id, []); lab.set(id, e.getAttribute('data-ayah-label') || ''); } by.get(id)!.push({ g: e.textContent || '', t: e.getAttribute('data-t') || '', fam: getComputedStyle(e).fontFamily, fp: getComputedStyle(e.closest('.rw-ln') || e).fontPalette }); });
    const ids = [...by.keys()].filter((id) => by.get(id)!.length >= 3).sort(() => Math.random() - 0.5).slice(0, 5);
    return ids.map((id) => ({ id, label: lab.get(id) || '', words: by.get(id)! }));
  }, []);
  const page = document.querySelector('#rw-footer button span')?.textContent || '';
  const [round, setRound] = useState(0);
  const [st, setSt] = useState<(boolean | undefined)[]>([]);
  const [lst, setLst] = useState(false);
  const [needKey, setNeedKey] = useState(false);
  const [msg, setMsg] = useState('');
  const eng = useRef<ReturnType<typeof createTasmee> | null>(null);
  const card = deck.length ? deck[round % deck.length] : null;
  const n = card?.words.length || 0;
  const shown = Math.min(4, Math.max(2, Math.floor(n / 3)));
  const build = (from: number) => {
    eng.current?.stop();
    if (!card) return;
    const surah = card.label.replace(/^سورة\s*/, '').split('•')[0].trim() || 'القرآن';
    eng.current = createTasmee(card.words.map((w) => w.t), from, surah, {
      onWord: (i, ok) => { setSt((p) => { const q = p.slice(); q[i] = ok; return q; }); recordStat('الاختبار', card.label, !ok); },
      onStatus: (t) => setMsg(t), onDone: () => setMsg('انتهت البطاقة'), onState: setLst, onNeedKey: () => setNeedKey(true),
    });
  };
  useEffect(() => { setSt([]); setMsg(''); build(shown); return () => { eng.current?.stop(); }; }, [round]); // eslint-disable-line
  const cursor = (() => { let c = shown; while (c < n && st[c] !== undefined) c++; return c; })();
  const finished = n > 0 && cursor >= n;
  const mic = () => { if (lst) { eng.current?.stop(); return; } try { player.pause(); } catch { /* */ } eng.current?.start(); };
  const reveal = () => { if (finished) return; const was = lst; eng.current?.stop(); setSt((p) => { const q = p.slice(); q[cursor] = false; return q; }); build(cursor + 1); if (was && cursor + 1 < n) setTimeout(() => eng.current?.start(), 50); };
  const revealAyah = () => { if (finished) return; eng.current?.stop(); setSt((p) => { const q = p.slice(); for (let i = cursor; i < n; i++) q[i] = false; return q; }); build(n); };
  const next = () => setRound((r) => (r + 1) % Math.max(1, deck.length));
  const total = Math.max(1, deck.length);
  return (
    <div id={'tasmee-exam'} dir={'rtl'} role={'dialog'} aria-label={'اختبار الحفظ'} className="fixed inset-0 z-50 flex flex-col justify-between bg-dark-surface text-dark-on-surface px-3 pt-3 pb-4 overflow-y-auto">
      <div className="w-full max-w-[360px] mx-auto flex items-center justify-between shrink-0">
        <span className="font-title text-title-md">اختبار التسميع</span>
        <button id={'tasmee-exam-close-btn'} type={'button'} onClick={() => { eng.current?.stop(); onClose(); }} aria-label={'إغلاق الاختبار'} className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-dark-surface-container"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>close</span></button>
      </div>
      <div className="relative w-full max-w-[360px] mx-auto my-auto py-2 shrink-0">
        {!card ? <p className="text-center font-label text-label-md py-12">لا توجد آيات كافية في هذه الصفحة للاختبار</p> : (
          <>
            <div aria-hidden={'true'} className="mx-6 h-3 rounded-t-2xl bg-dark-surface-variant/70" />
            <div aria-hidden={'true'} className="mx-3 h-2.5 rounded-t-2xl bg-dark-surface-container-high/85" />
            <div className="relative rounded-3xl overflow-hidden bg-dark-surface-container border border-dark-outline/40 shadow-2xl">
              <div id={'tasmee-exam-card-body'} className="px-4 pt-6 pb-8 min-h-[240px] flex flex-wrap items-center justify-center content-start gap-x-2 gap-y-3 text-center text-[26px] leading-[1.95]">
                {card.words.map((w, i) => i < shown
                  ? <span key={i} className="inline-block" style={{ fontFamily: w.fam, fontPalette: w.fp }}>{w.g}</span>
                  : st[i] === undefined
                    ? <span key={i} data-slot={'1'} className="inline-flex items-center justify-center min-w-[60px] h-8 px-2.5 rounded-lg bg-dark-surface-variant text-transparent select-none">••••</span>
                    : <span key={i} data-slot={st[i] ? 'ok' : 'bad'} className={'inline-block rounded-md px-1 ' + (st[i] ? 'bg-emerald-500/25 ring-1 ring-emerald-500/60' : 'bg-red-500/25 ring-1 ring-red-500/60')} style={{ fontFamily: w.fam, fontPalette: w.fp }}>{w.g}</span>)}
              </div>
              <div className="relative z-10 flex justify-center -mb-5">
                <button id={'tasmee-exam-mic-pill'} type={'button'} onClick={mic} aria-pressed={lst} className={'inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface text-dark-on-surface border border-dark-outline/40 shadow-lg active:scale-95 ' + (lst ? 'ring-2 ring-dark-primary' : '')}>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>{lst ? 'graphic_eq' : 'mic'}</span>
                  <span className="font-label text-label-md">{lst ? 'أستمع…' : 'رتّل ما يلي'}</span>
                </button>
              </div>
              <div className="pt-8 pb-4 px-4 bg-dark-primary text-dark-on-primary flex items-center justify-between">
                <div className="text-right"><div id={'tasmee-exam-surah'} className="font-title text-title-md leading-tight">{card.label.split('•')[0].trim()}</div><div id={'tasmee-exam-ayah-num'} className="font-label text-label-sm opacity-85 mt-0.5">{card.label.split('•')[1]?.trim() || ''}</div></div>
                <div className="flex items-center gap-2">
                  <button id={'tasmee-exam-flag-btn'} type={'button'} onClick={next} aria-label={'بطاقة عشوائية أخرى'} className="w-9 h-9 rounded-full border border-current/40 inline-flex items-center justify-center"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>flag</span></button>
                  <button id={'tasmee-exam-reveal-btn'} type={'button'} onClick={reveal} aria-label={'إظهار كلمة'} title={'إظهار كلمة'} className="h-9 px-2.5 rounded-full border border-current/40 inline-flex items-center justify-center gap-1"><span className="material-symbols-outlined text-[16px]" aria-hidden={'true'}>visibility</span><span className="font-label text-[11px] font-semibold">كلمة</span></button>
                  <button id={'tasmee-exam-reveal-ayah-btn'} type={'button'} onClick={revealAyah} aria-label={'إظهار آية'} title={'إظهار آية'} className="h-9 px-2.5 rounded-full border border-current/40 inline-flex items-center justify-center gap-1"><span className="material-symbols-outlined text-[16px]" aria-hidden={'true'}>keyboard_double_arrow_left</span><span className="font-label text-[11px] font-semibold">آية</span></button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="w-full max-w-[360px] mx-auto space-y-2.5 shrink-0">
        {needKey && <KeyPanel onSaved={() => { setNeedKey(false); mic(); }} onCancel={() => setNeedKey(false)} />}
        {msg && <p role={'status'} className="text-center font-label text-label-sm text-dark-on-surface-variant">{msg}</p>}
        <div className="flex items-center justify-between font-label text-label-sm"><span id={'tasmee-exam-round-label'} className="font-semibold">الجولة: {arDigits(Math.min(round + 1, total))} من {arDigits(total)}</span><span>ص {page}</span></div>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(' + total + ', minmax(0,1fr))' }}>
          {Array.from({ length: total }).map((_, i) => <div key={i} className={'h-1.5 rounded-full ' + (i <= round ? 'bg-dark-primary' : 'bg-dark-surface-variant')} />)}
        </div>
        <div className="flex items-center justify-between min-h-[44px]">
          {finished ? <button id={'tasmee-exam-next-btn'} type={'button'} onClick={next} className="font-label text-label-md font-bold px-3.5 py-2 rounded-full bg-dark-primary text-dark-on-primary">الجولة التالية</button> : <span />}
          <button id={'tasmee-exam-stop-btn'} type={'button'} onClick={() => { eng.current?.stop(); onClose(); }} aria-label={'إيقاف الاختبار'} className="w-11 h-11 rounded-full inline-flex items-center justify-center rw-mic"><span className="w-4 h-4 rounded-[3px] bg-white block" /></button>
        </div>
      </div>
    </div>
  );
}

/** شريط التسميع السفلي — اختصار التسميع من ستيتش (ميكروفون، إخفاء الآيات، عرض المصحف، أخطاء) */
function TasmeeBar() {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [stats, setStats] = useState(false);
  const [errs, setErrs] = useState(0);
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);
  const [msg, setMsg] = useState<{ t: string; err?: boolean } | null>(null);
  const [needKey, setNeedKey] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mode, setMode] = useState<'' | 'listen' | 'tilawa'>('');
  const [exam, setExam] = useState(false);
  const [secs, setSecs] = useState(0);
  const ref = useRef<{ words: HTMLElement[]; start: number; eng: ReturnType<typeof createTasmee> | null; lock: any; hold: number; held: boolean; off: (() => void) | null; rev: number }>({ words: [], start: 0, eng: null, lock: null, hold: 0, held: false, off: null, rev: 0 });
  const words = () => Array.from(document.querySelectorAll<HTMLElement>('#mushaf-page-text .ayah-item[data-t]'));
  const clearMarks = () => document.querySelectorAll('#mushaf-page-text .rw-said, #mushaf-page-text .rw-err, #mushaf-page-text .rw-wact').forEach((e) => e.classList.remove('rw-said', 'rw-err', 'rw-wact'));
  const clearRev = () => document.querySelectorAll('#mushaf-page-text .rw-rev').forEach((e) => e.classList.remove('rw-rev'));
  /** كشف الكلمات (أزرار العين): n كلمات من موضع القراءة الحالي */
  const revealNext = (n: number) => { const R = ref.current; if (!R.words.length) R.words = words(); const end = Math.min(R.words.length, R.rev + n); for (let i = R.rev; i < end; i++) R.words[i].classList.add('rw-rev'); R.rev = end; };
  const release = () => { try { ref.current.lock?.release(); } catch { /* */ } ref.current.lock = null; };
  const stopListen = () => { ref.current.off?.(); ref.current.off = null; };
  const stopEng = () => { ref.current.eng?.stop(); stopListen(); release(); };
  const stopAll = () => { stopEng(); try { if (mode === 'listen') player.pause(); } catch { /* */ } setMode(''); };
  const close = () => {
    stopEng(); ref.current.eng = null; clearMarks(); setOpen(false); setHidden(false); setMsg(null); setNeedKey(false); setErrs(0); setDone(0); setMenu(false); setMode(''); setExam(false); setStats(false); clearRev();
    document.getElementById('mushaf-page-text')?.classList.remove('rw-tasmee-hide');
    document.getElementById('rw-tajweed-bar')?.classList.remove('hidden'); document.getElementById('rw-footer')?.classList.remove('hidden');
  };
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent).detail?.id as string;
      stopEng(); clearMarks();
      const w = words(); let i = id ? w.findIndex((x) => x.getAttribute('data-ayah-id') === id) : 0; if (i < 0) i = 0;
      ref.current.words = w; ref.current.start = i; ref.current.eng = null;
      setTotal(w.length - i); setErrs(0); setDone(0); setMsg(null); setNeedKey(false); setMenu(false); setMode(''); setHidden(true); setOpen(true);
      document.getElementById('rw-tajweed-bar')?.classList.add('hidden'); document.getElementById('rw-footer')?.classList.add('hidden');
    };
    addEventListener('rw:tasmee-open', on);
    return () => { removeEventListener('rw:tasmee-open', on); ref.current.eng?.stop(); stopListen(); release(); };
  }, []);
  // كما في ستيتش: يبدأ التسميع والآيات مخفية (خطوط فارغة)، وتُكشف الكلمات بالتلاوة أو بأزرار العين
  useEffect(() => {
    document.getElementById('mushaf-page-text')?.classList.toggle('rw-tasmee-hide', open && hidden);
    if (open && hidden) { clearRev(); const R = ref.current; R.words = words(); R.words.slice(0, R.start).forEach((w) => w.classList.add('rw-rev')); R.rev = R.start; } else clearRev();
  }, [open, hidden]);
  useEffect(() => { if (!listening) { setSecs(0); return; } const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [listening]);

  const makeEngine = () => {
    const R = ref.current, W = R.words, first = W[R.start];
    const surah = (first?.getAttribute('data-ayah-label') || '').replace(/^سورة\s*/, '').split('•')[0].trim() || 'القرآن';
    let okN = 0, badN = 0;
    return createTasmee(W.map((x) => x.getAttribute('data-t') || ''), R.start, surah, {
      onWord: (i, ok) => { const el = W[i]; if (!el) return; if (ok) { el.classList.add('rw-said'); okN++; } else { el.classList.add('rw-err'); badN++; } R.rev = Math.max(R.rev, i + 1); recordStat('ترتيل', el.getAttribute('data-ayah-label') || '', !ok); setDone(okN + badN); setErrs(badN); },
      onStatus: (t, k) => setMsg({ t, err: k === 'error' }),
      onDone: () => { const n = okN + badN; setMsg({ t: 'اكتملت الصفحة — الدقة ' + arDigits(n ? Math.round((okN / n) * 100) : 100) + '٪' }); },
      onState: (l) => { setListening(l); if (!l) { release(); setMode((m) => (m === 'tilawa' ? '' : m)); } },
      onNeedKey: () => setNeedKey(true),
    });
  };
  const toggleMic = () => {
    const R = ref.current;
    if (listening) { R.eng?.stop(); return; }
    stopListen(); setMode('tilawa');
    if (!R.eng) { R.words = words(); R.eng = makeEngine(); }
    try { player.pause(); } catch { /* لا نريد صوت القارئ في الميكروفون */ }
    try { (navigator as any).wakeLock?.request('screen').then((l: any) => { R.lock = l; }).catch(() => {}); } catch { /* */ }
    R.eng.start();
  };
  /** استمع: يتلو القارئ المعيّن آية بآية حتى نهاية الصفحة ويضيء الكلمة الجارية */
  const startListen = async () => {
    const R = ref.current; R.eng?.stop(); stopListen(); clearMarks(); R.words = words(); setMode('listen'); setMsg(null);
    const startId = R.words[R.start]?.getAttribute('data-ayah-id'); if (!startId) return;
    player.setScope('page');
    const a = player.audio;
    const tick = () => {
      const id = player.state().id; const ws = R.words.filter((w) => w.getAttribute('data-ayah-id') === id);
      if (!ws.length || !a.duration) return;
      const k = Math.min(ws.length - 1, Math.floor((a.currentTime / a.duration) * ws.length));
      R.words.forEach((w) => w.classList.remove('rw-wact'));
      ws.forEach((w, j) => w.classList.toggle('rw-said', j <= k)); ws[k].classList.add('rw-wact');
    };
    const ps = (e: Event) => { const s = (e as CustomEvent).detail; if (s && !s.playing) { stopListen(); setMode(''); R.words.forEach((w) => w.classList.remove('rw-wact')); } };
    a.addEventListener('timeupdate', tick); addEventListener('rw:player', ps);
    R.off = () => { a.removeEventListener('timeupdate', tick); removeEventListener('rw:player', ps); };
    await player.playAt(startId);
  };
  const pick = (m: 'listen' | 'tilawa' | 'exam') => {
    setMenu(false);
    if (m === 'listen') void startListen();
    else if (m === 'tilawa') { if (!listening) toggleMic(); }
    else { ref.current.eng?.stop(); stopListen(); setExam(true); }
  };
  const restart = () => { stopEng(); stopListen(); const R = ref.current; R.eng = null; clearMarks(); clearRev(); const w = words(); R.words = w; R.start = 0; R.rev = 0; setTotal(w.length); setErrs(0); setDone(0); setMsg(null); setMode(''); setMenu(false); setHidden(true); };
  const down = () => { ref.current.held = false; clearTimeout(ref.current.hold); ref.current.hold = window.setTimeout(() => { ref.current.held = true; if (listening) ref.current.eng?.stop(); try { navigator.vibrate?.([35, 25, 35]); } catch { /* */ } setMenu(true); }, 1000); };
  const up = () => clearTimeout(ref.current.hold);
  const click = () => { if (ref.current.held) { ref.current.held = false; return; } if (menu) { setMenu(false); return; } if (mode === 'listen') { stopAll(); return; } toggleMic(); };
  if (!open) return null;
  if (exam) return <ExamOverlay onClose={() => setExam(false)} />;
  const round = 'w-8 h-8 rounded-full inline-flex items-center justify-center border border-dark-outline/25 bg-dark-surface text-dark-on-surface';
  const mm = String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
  const MODES: ['listen' | 'tilawa' | 'exam', string, string][] = [['listen', 'استمع', 'play_arrow'], ['tilawa', 'تلاوة', 'mic'], ['exam', 'اختبار', 'psychology']];
  return (
    <>
      {menu && (
        <div id={'tasmee-mic-menu'} dir={'rtl'} role={'menu'} aria-label={'خيارات المايك'} className="fixed bottom-[50px] right-3 z-40 flex items-center gap-2">
          <div className="flex flex-col items-center gap-1.5 p-1 rounded-full bg-dark-surface-container-high border border-dark-outline/40 shadow-2xl">
            {MODES.map(([k, l, ic]) => <button key={k} type={'button'} role={'menuitem'} data-mic-mode={k} aria-label={l} onClick={() => pick(k)} className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-dark-surface-variant text-dark-on-surface active:scale-95"><span className="material-symbols-outlined text-[17px]" aria-hidden={'true'}>{ic}</span></button>)}
          </div>
          <div className="flex flex-col items-end justify-between h-[116px] py-[13px]">
            {MODES.map(([k, l]) => <button key={k} type={'button'} data-mic-mode={k} onClick={() => pick(k)} className="font-title text-[13px] leading-none font-bold text-dark-on-surface">{l}</button>)}
          </div>
        </div>
      )}
      {mode && (
        <div id={'tasmee-mode-pill'} dir={'rtl'} className="fixed bottom-[56px] left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-dark-surface-container-high/95 border border-dark-outline/40 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-dark-primary animate-pulse shrink-0" />
          <span className="font-label text-label-sm font-semibold whitespace-nowrap">{mode === 'listen' ? 'استمع — القارئ المعيّن' : 'تلاوة — اقرأ وسيتتبع المصحف صوتك'}</span>
          <button type={'button'} id={'tasmee-mode-stop-btn'} onClick={stopAll} className="font-label text-label-sm font-bold px-2 py-0.5 rounded-full bg-dark-surface-variant">إيقاف</button>
        </div>
      )}
      <div id={'tasmee-bar'} dir={'rtl'} className="fixed bottom-0 inset-x-0 z-30 w-full max-w-md md:max-w-none mx-auto border-t border-dark-outline/20 bg-dark-surface-container px-page-margin py-1">
        {needKey && <KeyPanel onSaved={() => { setNeedKey(false); setMsg(null); toggleMic(); }} onCancel={() => setNeedKey(false)} />}
        {stats && <StatsModal onClose={() => setStats(false)} />}
        {msg && <p role={'status'} className={'text-center font-label text-label-sm pb-1 ' + (msg.err ? 'text-dark-error' : 'text-dark-on-surface-variant')}>{msg.t}</p>}
        <div className="w-full flex items-center justify-between gap-gutter-md">
          <button id={'tasmee-mic-btn'} type={'button'} onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} onContextMenu={(e) => e.preventDefault()} onClick={click} aria-label={listening ? 'إيقاف التسميع' : 'بدء التسميع'} aria-pressed={listening} className={'rw-mic rounded-full inline-flex items-center justify-center shrink-0 transition-transform active:scale-95 select-none ' + (listening || menu ? 'ring-2 ring-[#C2A68E] scale-105' : '')} style={{ width: 36, height: 36, touchAction: 'none' }}>
            {menu ? <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>close</span>
              : listening ? <span className="inline-flex items-center gap-[3px] px-1.5 h-[21px] rounded bg-white text-[#1B2032]"><span className="w-[5px] h-[5px] rounded-full bg-[#FF2D2D]" /><span id={'tasmee-mic-timer'} className="text-[10px] font-bold tabular-nums">{mm}</span></span>
                : <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>{mode === 'listen' ? 'stop' : 'mic'}</span>}
          </button>
          <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">{arDigits(done)} / {arDigits(total)}</span>
          <div className="flex items-center gap-gutter-sm">
            <div id={'tasmee-eye-pill'} dir={'ltr'} className={'inline-flex h-8 items-center gap-1 rounded-full ' + (hidden ? 'bg-dark-surface border border-dark-outline/25 p-0.5 shadow-sm' : '')}>
              <button id={'tasmee-eye-btn'} type={'button'} onClick={() => setHidden((h) => !h)} aria-label={'إخفاء أو إظهار الآيات'} aria-pressed={hidden} className={'w-7 h-7 rounded-full inline-flex items-center justify-center text-dark-on-surface shrink-0 ' + (hidden ? '' : 'border border-dark-outline/25 bg-dark-surface')}>
                <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>{hidden ? 'visibility_off' : 'visibility'}</span>
              </button>
              {hidden && (
                <div id={'tasmee-eye-controls'} className="inline-flex items-center gap-1.5 pr-1">
                  <button id={'tasmee-step-one-btn'} type={'button'} aria-label={'إظهار كلمة'} onClick={() => revealNext(1)} className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-dark-surface-container border border-dark-outline/40 text-dark-on-surface active:scale-95"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>chevron_left</span></button>
                  <button id={'tasmee-step-all-btn'} type={'button'} aria-label={'إظهار آية'} onClick={() => revealNext(7)} className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-dark-surface-container border border-dark-outline/40 text-dark-on-surface active:scale-95"><span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>keyboard_double_arrow_left</span></button>
                </div>
              )}
            </div>
            <button id={'tasmee-book-btn'} type={'button'} onClick={close} aria-label={'عرض المصحف'} className={round}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>menu_book</span>
            </button>
            <button id={'tasmee-mistakes-btn'} type={'button'} onClick={() => setStats(true)} className="h-8 px-3 rounded-full inline-flex items-center justify-center border border-dark-outline/25 bg-dark-surface text-dark-on-surface font-title text-label-md">
              أخطاء{errs ? ' ' + arDigits(errs) : ''}
            </button>
            <button id={'tasmee-restart-btn'} type={'button'} onClick={restart} aria-label={'إعادة التسميع من البداية'} className={round}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden={'true'}>restart_alt</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/** البحث الذكي في القرآن (من ستيتش): بحرف أو جزء كلمة أو كلمة كاملة، بلا تشكيل */
const qNorm = (ch: string) => (/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/.test(ch) ? '' : 'أإآٱ'.includes(ch) ? 'ا' : ch === 'ة' ? 'ه' : ch === 'ى' ? 'ي' : ch);
const qMap = (s: string) => { let norm = ''; const map: number[] = []; for (let i = 0; i < s.length; i++) { const c = qNorm(s[i]); if (c) { norm += c; map.push(i); } } return { norm, map }; };
function QuranSearch({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [mode, setMode] = useState<'contains' | 'word'>('contains');
  const ay = useAsync(getAyat, []);
  const su = useAsync(getSurahs, []);
  const corpus = useMemo(() => (ay.data || []).map((a) => ({ a, m: qMap(a[5]) })), [ay.data]);
  const nq = qMap(q.trim()).norm;
  const res = useMemo(() => {
    if (!nq) return { items: [] as { a: any; spans: [number, number][] }[], total: 0 };
    const out: { a: any; spans: [number, number][] }[] = []; let total = 0;
    for (const { a, m } of corpus) {
      const spans: [number, number][] = []; let pos = 0;
      while (pos < m.norm.length) {
        const i = m.norm.indexOf(nq, pos); if (i < 0) break; const e = i + nq.length;
        const okB = mode !== 'word' || i === 0 || /\s/.test(m.norm[i - 1]), okA = mode !== 'word' || e === m.norm.length || /\s/.test(m.norm[e]);
        if (okB && okA) { let oe = m.map[e - 1] + 1; while (oe < a[5].length && /[\u064B-\u065F\u0670\u06D6-\u06ED]/.test(a[5][oe])) oe++; spans.push([m.map[i], oe]); }
        pos = e;
      }
      if (spans.length) { total++; if (out.length < 100) out.push({ a, spans }); }
    }
    return { items: out, total };
  }, [corpus, nq, mode]);
  const mark = (t: string, spans: [number, number][]) => { const p: React.ReactNode[] = []; let c = 0; spans.forEach(([s, e], k) => { p.push(t.slice(c, s)); p.push(<mark key={k} className="bg-amber-500/45 text-inherit rounded px-0.5 font-bold">{t.slice(s, e)}</mark>); c = e; }); p.push(t.slice(c)); return p; };
  return (
    <div id={'quran-search'} dir={'rtl'} role={'dialog'} aria-modal={'true'} aria-label={'البحث في القرآن'} className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex flex-col items-center justify-start pt-10 px-3 pb-6">
      <div className="w-full max-w-md max-h-[84vh] flex flex-col rounded-2xl bg-dark-surface border border-dark-outline/40 shadow-2xl overflow-hidden text-dark-on-surface">
        <div className="px-4 py-3 border-b border-dark-outline/25 flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden={'true'}>search</span><h3 className="font-title text-title-md font-bold">البحث الذكي في القرآن</h3></div>
          <button id={'quran-search-close'} type={'button'} onClick={onClose} aria-label={'إغلاق البحث'} className="p-1.5 rounded-lg text-sm">✕</button>
        </div>
        <div className="p-3 border-b border-dark-outline/20 space-y-2">
          <input id={'quran-search-input'} autoFocus type={'search'} autoComplete={'off'} value={q} onChange={(e) => setQ(e.target.value)} placeholder={'ابحث بحرف أو جزء كلمة أو كلمة كاملة...'} className="w-full rounded-xl bg-dark-surface-container border border-dark-outline/35 px-3.5 py-2.5 text-sm font-title outline-none" />
          <div className="flex items-center justify-between font-label text-label-sm text-dark-primary">
            <span id={'quran-search-count'}>{!nq ? 'اكتب حرفًا أو كلمة للبدء (بدون تشكيل تلقائيًا)' : res.total ? arDigits(res.total) + ' آية' + (res.total > 100 ? ' (أول ١٠٠)' : '') : 'لا توجد نتائج'}</span>
            <div className="flex items-center gap-1">
              {([['contains', 'حرف / جزء'], ['word', 'كلمة كاملة']] as const).map(([k, l]) => <button key={k} type={'button'} data-search-mode={k} onClick={() => setMode(k)} className={'px-2 py-0.5 rounded-full font-semibold ' + (mode === k ? 'bg-dark-primary text-dark-on-primary' : 'bg-dark-surface-container')}>{l}</button>)}
            </div>
          </div>
        </div>
        <div id={'quran-search-results'} className="flex-1 min-h-[180px] overflow-y-auto divide-y divide-dark-outline/20 p-1">
          {!nq && <div className="p-6 text-center text-xs opacity-70 font-title">جرّب البحث مثل: «رحم» أو «ق» أو «الحمد»</div>}
          {res.items.map(({ a, spans }) => (
            <a key={a[0] + '-' + a[1]} href={'#/mushaf?page=' + a[2]} onClick={onClose} className="block px-3 py-2.5 hover:bg-dark-surface-container">
              <div className="font-label text-label-sm text-dark-primary mb-1">{su.data?.[a[0] - 1]?.[1] || ''} • آية {arDigits(a[1])} • ص {arDigits(a[2])}</div>
              <div className="font-quran text-[19px] leading-[2]">{mark(a[5], spans)}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/** إعدادات المصحف (من ستيتش): حفظ الصوت دون إنترنت + القرّاء — لا علاقة لها بإعدادات التطبيق */
function MushafSettings({ onClose }: { onClose: () => void }) {
  const [persist, setPersist] = useState(() => localStorage.getItem('mushaf_persist_audio') !== 'false');
  const [msg, setMsg] = useState('');
  const [cur, setCur] = useState(() => player.state());
  useEffect(() => { const f = (e: Event) => setCur((e as CustomEvent).detail); addEventListener('rw:player', f); return () => removeEventListener('rw:player', f); }, []);
  const toggle = () => { const v = !persist; setPersist(v); localStorage.setItem('mushaf_persist_audio', v ? 'true' : 'false'); };
  const clear = async () => { try { await caches.delete('rw-audio'); setMsg('تم مسح الصوت المحفوظ'); } catch { setMsg('لا يوجد شيء لمسحه'); } setTimeout(() => setMsg(''), 1800); };
  return (
    <div id={'hud-settings-modal'} dir={'rtl'} role={'dialog'} aria-modal={'true'} aria-label={'إعدادات المصحف'} className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex flex-col items-center justify-start pt-8 px-3 pb-6">
      <div className="w-full max-w-md max-h-[86vh] flex flex-col rounded-2xl bg-dark-surface border border-dark-outline/40 shadow-2xl overflow-hidden text-dark-on-surface">
        <div className="px-4 py-3 border-b border-dark-outline/25 flex items-center justify-between">
          <div className="flex items-center gap-2"><span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden={'true'}>settings</span><h3 className="font-title text-title-md font-bold">إعدادات المصحف</h3></div>
          <button id={'hud-settings-close'} type={'button'} onClick={onClose} aria-label={'إغلاق الإعدادات'} className="p-1.5 rounded-lg text-sm">✕</button>
        </div>
        <div className="overflow-y-auto p-4 space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div><div className="font-title text-body-md font-semibold">حفظ الصوت بشكل دائم</div><div id={'settings-persist-desc'} className="font-label text-label-sm opacity-70">{persist ? 'تشغيل الصوت وحفظه للاستماع دون إنترنت' : 'بث مباشر فقط دون حفظ الملفات'}</div></div>
              <button id={'settings-persist-toggle'} type={'button'} role={'switch'} aria-checked={persist} onClick={toggle} className={'w-11 h-6 rounded-full relative shrink-0 transition-colors ' + (persist ? 'bg-dark-primary' : 'bg-dark-outline/50')}><span className={'absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ' + (persist ? 'right-0.5' : 'right-[22px]')} /></button>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between"><label className="font-label text-label-md font-semibold">مكان التخزين</label><button id={'settings-clear-cache'} type={'button'} onClick={clear} className="font-label text-label-sm text-red-500 font-semibold">مسح المحفوظ</button></div>
              <select id={'settings-storage-select'} disabled={!persist} className="w-full rounded-xl bg-dark-surface-container border border-dark-outline/35 px-3 py-2 font-label text-label-md"><option>ذاكرة التطبيق الدائمة (Cache)</option></select>
              <div id={'settings-storage-info'} className="font-label text-label-sm opacity-65">{msg || (persist ? 'الحفظ مفعّل • ذاكرة التطبيق الدائمة (Cache)' : 'الحفظ متوقف')}</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between"><h4 className="font-title text-body-md font-bold">القرّاء</h4><span id={'settings-active-reciter-badge'} className="font-label text-label-sm px-2 py-0.5 rounded-full bg-dark-surface-variant text-dark-primary">{reciterName(cur.reciter, cur.cat).split(' • ')[0]}</span></div>
            <ReciterPicker />
          </div>
        </div>
      </div>
    </div>
  );
}

/** شريطا القراءة من ستيتش: نقرة عابرة على الصفحة تُظهر شريطًا علويًا وآخر سفليًا (وتخفيهما) */
function ReaderHud({ page, flash }: { page: number; flash: (t: string) => void }) {
  const [on, setOn] = useState(false);
  const [menu, setMenu] = useState(false);
  const [rot, setRot] = useState(false);
  const [srch, setSrch] = useState(false);
  const [sett, setSett] = useState(false);
  const [ps, setPs] = useState(() => player.state());
  useEffect(() => { const f = (e: Event) => setPs((e as CustomEvent).detail); addEventListener('rw:player', f); return () => removeEventListener('rw:player', f); }, []);
  const dark = useStore(settings).mode === 'black';
  useEffect(() => {
    const main = document.querySelector('main'); if (!main) return;
    let x = 0, y = 0, t = 0;
    const dn = (e: Event) => { const p = e as PointerEvent; x = p.clientX; y = p.clientY; t = Date.now(); };
    const up = (e: Event) => {
      const p = e as PointerEvent;
      if (Math.hypot(p.clientX - x, p.clientY - y) > 10 || Date.now() - t > 380) return;
      if ((p.target as HTMLElement).closest('button, a, input, [role="dialog"], #rw-tajweed-bar, #tasmee-bar, #rw-ayah-menu, #tasmee-exam')) return;
      if (document.getElementById('rw-ayah-menu') || document.getElementById('tasmee-bar')) return;
      setOn((v) => !v); setMenu(false);
    };
    main.addEventListener('pointerdown', dn); main.addEventListener('pointerup', up);
    return () => { main.removeEventListener('pointerdown', dn); main.removeEventListener('pointerup', up); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('rw-hud-on', on); return () => document.documentElement.classList.remove('rw-hud-on'); }, [on]);
  useEffect(() => { setOn(false); }, [page]);
  const close = () => { setOn(false); setMenu(false); };
  const go2 = (h: string) => { close(); location.hash = h; };
  const fav = () => { let f: number[] = []; try { f = JSON.parse(localStorage.getItem('mushaf_fav_pages') || '[]'); } catch { /* */ } const i = f.indexOf(page); if (i < 0) f.push(page); else f.splice(i, 1); localStorage.setItem('mushaf_fav_pages', JSON.stringify(f)); flash(i < 0 ? 'أُضيفت الصفحة ' + arDigits(page) + ' إلى المفضلة' : 'أُزيلت من المفضلة'); };
  const theme = () => { const m = settings.get().mode === 'black' ? 'paper' : 'black'; settings.set({ mode: m }); applyTheme(); flash(m === 'black' ? 'تم التبديل للوضع الليلي' : 'تم التبديل للوضع الورقي الدافئ'); };
  const rotate = () => {
    const main = document.querySelector('main') as HTMLElement | null; if (!main) return;
    const r = !rot; setRot(r); main.style.transition = 'transform .3s ease'; main.style.transformOrigin = 'center center';
    main.style.transform = r ? 'rotate(90deg) scale(' + (Math.min(innerWidth / Math.max(main.offsetHeight, 1), innerHeight / Math.max(main.offsetWidth, 1)) * 0.96).toFixed(3) + ')' : '';
    try { (screen.orientation as any)?.lock?.(r ? 'landscape' : 'portrait').catch(() => {}); } catch { /* */ }
    flash(r ? 'تم تدوير الشاشة (أفقي)' : 'تم تدوير الشاشة (عمودي)');
  };
  const playFrom = async (scope: player.Scope) => {
    player.setScope(scope); setMenu(false);
    const id = document.querySelector('#mushaf-page-text .ayah-item[data-ayah-id]')?.getAttribute('data-ayah-id') || ps.id;
    await player.playAt(id);
  };
  if (!on && !srch && !sett) return null;
  if (!on) return srch ? <QuranSearch onClose={() => setSrch(false)} /> : <MushafSettings onClose={() => setSett(false)} />;
  const bar = 'fixed inset-x-0 z-40 max-w-md md:max-w-none mx-auto bg-dark-surface-container-high text-dark-primary shadow-lg transition-all duration-200';
  const b = 'p-0.5 rounded-md hover:bg-dark-surface-variant active:bg-dark-surface-variant';
  const I = ({ n }: { n: string }) => <span className="material-symbols-outlined text-[17px]" aria-hidden={'true'}>{n}</span>;
  return (
    <>
      <div id={'reader-hud-top'} dir={'ltr'} className={bar + ' top-0 px-3 py-0.5 border-b border-dark-outline/30 flex items-center justify-between'}>
        <button type={'button'} aria-label={'الإعدادات'} onClick={() => { close(); setSett(true); }} className={b}><I n={'settings'} /></button>
        <button type={'button'} aria-label={'البحث'} onClick={() => { close(); setSrch(true); }} className={b}><I n={'search'} /></button>
        <button type={'button'} aria-label={'الرئيسية'} onClick={() => go2('#/')} className={b}><I n={'home'} /></button>
        <button type={'button'} aria-label={'المفضلة'} onClick={fav} className={b}><I n={'star'} /></button>
        <button type={'button'} aria-label={ps.playing ? 'إيقاف' : 'تشغيل'} onClick={() => { if (ps.playing) { player.pause(); setMenu(false); } else setMenu((m) => !m); }} className={b}><I n={ps.playing ? 'stop' : 'play_arrow'} /></button>
      </div>
      {menu && (
        <div id={'hud-play-menu'} dir={'rtl'} className="fixed top-14 right-3 z-50 w-64 rounded-2xl bg-dark-surface-container-high border border-dark-outline/40 shadow-2xl p-2 text-dark-on-surface">
          <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-dark-outline/25">
            <span className="font-title text-sm font-bold text-dark-primary">خيارات التشغيل</span>
            <button type={'button'} aria-label={'إغلاق قائمة التشغيل'} onClick={() => setMenu(false)} className="p-1 rounded-lg text-xs">✕</button>
          </div>
          <div className="flex flex-col gap-1">
            {player.SCOPES.map(([k, l]) => <button key={k} type={'button'} data-play-scope={k} onClick={() => void playFrom(k)} className="w-full text-right px-3 py-2 rounded-xl font-title text-sm font-semibold hover:bg-dark-surface-variant">{l}</button>)}
          </div>
        </div>
      )}
      <div id={'reader-hud-bottom'} dir={'ltr'} className={bar + ' bottom-0 px-3 py-0.5 border-t border-dark-outline/30 flex items-center justify-between'}>
        <button type={'button'} aria-label={dark ? 'التبديل للوضع الورقي الدافئ' : 'التبديل للوضع الليلي'} onClick={theme} className={b}><I n={dark ? 'light_mode' : 'dark_mode'} /></button>
        <button type={'button'} aria-label={'تدوير الشاشة'} onClick={rotate} className={b}><I n={'screen_rotation'} /></button>
        <button type={'button'} aria-label={'دعاء الختم'} onClick={() => go2('#/s/GroupDua')} className={b}><I n={'volunteer_activism'} /></button>
        <button type={'button'} aria-label={'مجيب لطرح الأسئلة'} onClick={() => go2('#/s/Mujeeb')} className={b}><I n={'auto_awesome'} /></button>
        <button type={'button'} aria-label={'الرجوع للوضع العادي'} onClick={close} className={b}><I n={'undo'} /></button>
      </div>
    </>
  );
}

/** عجلة أحكام التجويد: نصف دائرة سفلية تدور بالسحب (من ستيتش) */
function TajweedWheel({ onClose }: { onClose: () => void }) {
  const [rot, setRot] = useState(0);
  const [shown, setShown] = useState(false);
  const rotator = useRef<HTMLDivElement>(null);
  const drag = useRef<{ a: number; r: number } | null>(null);
  useEffect(() => { const t = requestAnimationFrame(() => setShown(true)); return () => cancelAnimationFrame(t); }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  const angle = (e: React.PointerEvent) => {
    const b = rotator.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180 / Math.PI;
  };
  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-40" />
      <div role={'dialog'} aria-label={'عجلة أحكام التجويد'} className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none flex justify-center">
        <div className="pointer-events-auto relative w-[380px] h-[215px] overflow-hidden flex items-start justify-center origin-bottom" style={{ transition: 'all 300ms ease-out', transform: shown ? 'scale(1)' : 'scale(.5)', opacity: shown ? 1 : 0 }}>
          <div ref={rotator} onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); drag.current = { a: angle(e), r: rot }; }}
            onPointerMove={(e) => { if (drag.current) setRot(drag.current.r + angle(e) - drag.current.a); }}
            onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
            className="relative w-[370px] h-[370px] rounded-full overflow-hidden cursor-grab active:cursor-grabbing select-none touch-none mt-2" style={{ transform: 'rotate(' + rot + 'deg)' }}>
            <img src={'tajweed-wheel.png'} alt={'عجلة أحكام التجويد'} draggable={false} className="w-full h-full object-cover pointer-events-none select-none" />
          </div>
          <button type={'button'} onClick={onClose} aria-label={'إغلاق الشرح'} className="absolute top-2.5 left-3 z-10 w-8 h-8 rounded-full bg-[#1C1C1E]/90 border border-white/20 text-white flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <div className="pointer-events-none absolute bottom-2 inset-x-0 flex justify-center">
            <span className="px-2.5 py-0.5 rounded-full bg-black/75 border border-white/15 text-[11px] font-title text-white/85 shadow">اسحب لتدوير العجلة</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Mushaf() {
  const { data: ayat } = useAsync(getAyat, []);
  const { data: surahs } = useAsync(getSurahs, []);
  const dark = useStore(settings).mode === 'black';
  const page = Math.max(1, Math.min(604, parseInt(query('page') || localStorage.getItem(LAST) || '1', 10) || 1));
  // يُعاد تركيب الشاشة عند تغيّر الصفحة أو النمط (المفتاح في App) فيعمل سكربت الستيتش على عناصر جديدة
  const mode = localStorage.getItem('tarteel_mushaf_mode') === 'text' ? 'text' : 'mushaf';
  useEffect(() => { localStorage.setItem(LAST, String(page)); }, [page]);
  const slice = useMemo(() => {
    if (!ayat) return [];
    const onPage = ayat.filter((a) => a[2] === page);
    if (mode !== 'text' || !onPage.length) return onPage;
    const s = onPage[0][0];
    return ayat.filter((a) => a[0] === s);
  }, [ayat, page, mode]);
  // نمط المصحف: سطور الصفحة بخط QPC V4 الملوّن (كما في روافد ك)؛ النمط المنسدل: النص بخط الستيتش ومحرّك التجويد
  const [qhtml, setQhtml] = useState('');
  useEffect(() => {
    if (mode !== 'mushaf' || !surahs) return;
    let live = true;
    qpcFace(page); qpcFace(1);
    Promise.all([qpcPage(page), qpcPage(1), qpcReady(page), qpcReady(1)]).then(([m, p1]) => {
      const bsm = p1.lines[0][1].filter((w) => w[2]).map((w) => w[0]);
      if (live) setQhtml(qpcPageHtml(m, surahs, bsm));
    }).catch(() => {});
    [page + 1, page - 1].forEach((n) => { if (n >= 1 && n <= 604) { qpcFace(n); qpcPage(n); } });
    return () => { live = false; };
  }, [mode, page, surahs]);
  const textHtml = useMemo(() => (mode === 'text' && surahs ? pageHtml(slice, surahs) : ''), [slice, surahs, mode]);
  const html = mode === 'mushaf' ? qhtml : textHtml;
  const textRef = useRef<HTMLDivElement>(null);
  // ملاءمة حجم الخط لعرض الصفحة: أعرض سطر يملأ العرض (طريقة روافد ك)
  useEffect(() => {
    const box = textRef.current;
    if (!box || mode !== 'mushaf' || !qhtml) return;
    const sizeW = () => {
      const lines = [...box.querySelectorAll<HTMLElement>('.rw-ln')];
      lines.forEach((l) => { l.style.fontSize = '40px'; l.style.justifyContent = 'flex-start'; });
      const max = Math.max(...lines.map((l) => [...l.children].reduce((t, c) => t + c.getBoundingClientRect().width, 0))) || 1;
      const fs = 40 * box.clientWidth / max * (page < 3 ? 0.95 : 1);
      lines.forEach((l) => { l.style.fontSize = fs + 'px'; l.style.justifyContent = ''; });
      // ضمان عدم تجاوز العرض
      const over = Math.max(...lines.map((l) => l.scrollWidth)) / box.clientWidth;
      if (over > 1.001) lines.forEach((l) => { l.style.fontSize = fs / over + 'px'; });
      box.querySelectorAll<HTMLElement>('.rw-bs').forEach((b) => { b.style.fontSize = fs + 'px'; });
    };
    const fit = () => {
      if (!box.querySelector('.rw-ln')) return;
      // تكيّف تلقائي: يملأ العرض، وإن كانت الشاشة قصيرة (لوحي/أفقي) يُصغَّر ليتّسع الارتفاع كذلك
      box.style.maxWidth = ''; box.style.marginInline = '';
      sizeW();
      const natural = [...box.children].reduce((t, c) => t + (c as HTMLElement).getBoundingClientRect().height, 0);
      const reserve = (document.getElementById('rw-dock')?.offsetHeight || 0) + 12;
      const avail = innerHeight - box.getBoundingClientRect().top - reserve;
      if (natural > avail) {
        // شاشة قصيرة جدًا (هاتف أفقي): لا نُصغّر الصفحة حتى تُقرأ؛ نملأ عرضًا معقولًا ونمرّر عموديًا
        const ratio = avail / natural;
        const w = ratio >= 0.6 ? box.clientWidth * ratio : Math.min(box.clientWidth, 560);
        box.style.maxWidth = Math.floor(w) + 'px'; box.style.marginInline = 'auto';
        sizeW();
      }
    };
    // يُعاد القياس بعد تحميل خط الصفحة فعلًا (القياس بخط بديل يعطي عرضًا خاطئًا)
    fit();
    let live = true;
    const refit = () => { if (live) fit(); };
    qpcReady(page).then(refit); qpcReady(1).then(refit); document.fonts?.ready.then(refit);
    document.fonts?.addEventListener('loadingdone', refit);
    addEventListener('resize', fit);
    return () => { live = false; removeEventListener('resize', fit); document.fonts?.removeEventListener('loadingdone', refit); };
  }, [qhtml, mode, page]);
  // لوحة الألوان حسب الوضع، وإبراز حكم واحد عند لمس لونه في الدليل (٥ ثوانٍ كما في الستيتش)
  const [ruleK, setRuleK] = useState(-1);
  useEffect(() => {
    const box = textRef.current;
    if (!box || mode !== 'mushaf') return;
    const m = dark ? 'D' : 'L', k = ruleK >= 0 ? ruleK + 'x' : '';
    box.querySelectorAll<HTMLElement>('.rw-ln').forEach((l) => l.style.setProperty('font-palette', '--' + m + k + pp(page), 'important'));
    box.querySelectorAll<HTMLElement>('.rw-bs').forEach((b) => b.style.setProperty('font-palette', '--' + m + k + pp(1), 'important'));
  }, [qhtml, dark, ruleK, mode, page]);
  useEffect(() => {
    if (mode !== 'mushaf' || !qhtml) return;
    let t = 0;
    const dots = [...document.querySelectorAll<HTMLElement>('.tajweed-dot')];
    const on = (e: Event) => {
      const k = LGI.findIndex((x) => x[0] === (e.currentTarget as HTMLElement).dataset.rule);
      setRuleK((cur) => (cur === k ? -1 : k));
      clearTimeout(t); t = window.setTimeout(() => setRuleK(-1), 5000);
    };
    dots.forEach((d) => d.addEventListener('click', on));
    return () => { clearTimeout(t); dots.forEach((d) => d.removeEventListener('click', on)); };
  }, [qhtml, mode]);
  const first = slice[0];
  const pageInfo = first ? 'صفحة ' + arDigits(page) + ' • الجزء ' + arDigits(first[3]) + ' • الحزب ' + arDigits(Math.ceil(first[4] / 4)) : '';
  const textInfo = first && surahs ? 'سورة ' + surahs[first[0] - 1][1] + ' • نص قرآني منسدل' : '';
  const info = useRef({ pageInfo, textInfo, slice, surahs });
  info.current = { pageInfo, textInfo, slice, surahs };
  useEffect(() => {
    if (!html) return;
    const { slice: sl, surahs: su } = info.current;
    const byId = (id: string) => sl.find((a) => a[0] + '-' + a[1] === id);
    return runMushaf69({
      pageInfo: info.current.pageInfo, textInfo: info.current.textInfo,
      onMode: (m: string) => go('/mushaf?page=' + page + '&m=' + m),
      ayat: sl.map((a) => ({ label: 'سورة ' + (su ? su[a[0] - 1][1] : '') + ' • آية ' + arDigits(a[1]), text: a[5] })),
      textOf: (id: string) => byId(id)?.[5] || '',
      tjOf: (id: string) => { const a = byId(id); return a ? tj(a[5]) : ''; },
    });
  }, [html]);
  // التقليب بالسحب: يمينًا للصفحة التالية ويسارًا للسابقة (اتجاه المصحف)
  const touch = useRef(0);
  const onTouchStart = (e: React.TouchEvent) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) < 60 || !first) return;
    let next = page;
    if (mode === 'text') {
      const s = first[0] + (dx > 0 ? 1 : -1);
      const target = ayat && ayat.find((a) => a[0] === s);
      if (target) next = target[2];
    } else next = page + (dx > 0 ? 1 : -1);
    if (next >= 1 && next <= 604 && next !== page) go('/mushaf?page=' + next);
  };
  // ترويسة وتذييل بتصميم ستيتش: عنوان السورة، الرئيسية، علامة؛ والجزء ورقم الصفحة والحزب
  const [wheel, setWheel] = useState(false);
  // المشغّل المصغّر يقفز للأعلى أو الأسفل تلقائيًا حتى لا يغطي الآية المظلّلة
  useEffect(() => {
    const tick = () => {
      const el = document.getElementById('mushaf-mini-player'), dock = document.getElementById('rw-dock');
      if (!el || !dock || getComputedStyle(el).display === 'none') return;
      const top = el.dataset.pos === 'top', H = el.offsetHeight;
      const hl = [...document.querySelectorAll('#mushaf-page-text .ayah-item.rw-hl, #mushaf-page-text .ayah-item.rw-cur')].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
      if (!hl.length) return;
      const topSlot = [38, 38 + H + 6];
      const base = dock.offsetHeight - (top ? 0 : H + 6);
      const botSlot = [innerHeight - base - H - 6, innerHeight - base];
      const [a, b] = top ? topSlot : botSlot;
      if (!hl.some((r) => r.bottom > a - 4 && r.top < b + 4)) return;
      const goTop = !top;
      el.dataset.pos = goTop ? 'top' : 'bottom';
      Object.assign(el.style, goTop ? { position: 'fixed', top: '38px', left: '50%', transform: 'translateX(-50%)', zIndex: '25', transition: 'top 200ms' } : { position: '', top: '', left: '', transform: '', zIndex: '' });
    };
    const t = window.setInterval(tick, 250);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { const on = () => setWheel(true); addEventListener('rw:tajweed-wheel', on); return () => removeEventListener('rw:tajweed-wheel', on); }, []);
  const [gotoOpen, setGotoOpen] = useState(false);
  const [gotoVal, setGotoVal] = useState('');
  const [gotoErr, setGotoErr] = useState('');
  const [tools, setTools] = useState(false);
  const [marked, setMarked] = useState(() => { try { return (JSON.parse(localStorage.getItem('rawafed_mushaf_marks') || '[]') as number[]).includes(page); } catch { return false; } });
  const [toast, setToast] = useState('');
  const flash = (t: string) => { setToast(t); window.setTimeout(() => setToast(''), 1800); };
  const toggleMark = () => {
    let arr: number[] = []; try { arr = JSON.parse(localStorage.getItem('rawafed_mushaf_marks') || '[]'); } catch { /* ignore */ }
    const has = arr.includes(page);
    arr = has ? arr.filter((x) => x !== page) : [...arr, page];
    localStorage.setItem('rawafed_mushaf_marks', JSON.stringify(arr)); setMarked(!has); flash(has ? 'أُزيلت العلامة' : 'أُضيفت علامة على الصفحة ' + arDigits(page));
  };
  const submitGoto = () => {
    const raw = gotoVal.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).trim();
    const n = parseInt(raw, 10);
    if (!raw || isNaN(n) || String(n) !== raw || n < 1 || n > 604) { setGotoErr('أدخل رقم صفحة صحيحاً من ١ إلى ٦٠٤'); return; }
    setGotoOpen(false); go('/mushaf?page=' + n);
  };
  const titleSurah = first && surahs ? arDigits(first[0]) + '. ' + surahs[first[0] - 1][1] : '';
  const juzNo = first ? arDigits(first[3]) : '', hizbNo = first ? arDigits(Math.ceil(first[4] / 4)) : '';
  return (
    <>
    <div className="min-h-screen w-full max-w-md md:max-w-none mx-auto bg-dark-background flex flex-col pb-20">
      {/* Mushaf Top Header */}
      <div aria-hidden={'true'} className="h-8" />
      <header id={'rw-top'} className="fixed top-0 inset-x-0 z-20 w-full max-w-md md:max-w-none mx-auto h-8 px-page-margin bg-dark-surface border-b border-dark-outline-variant flex items-center justify-between gap-gutter-xs">
        <a href={'#/mushaf/index'} aria-label={'فهرس السور'} className="font-title text-[15px] leading-[20px] font-medium text-dark-primary">
          <span>{titleSurah}</span>
        </a>
        <a href={'#/'} aria-label={'الرئيسية'} title={'الرئيسية'} className="inline-flex items-center justify-center p-gutter-xs text-dark-primary">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2L3 10.7h2.4V20h5.2v-5.6h2.8V20h5.2v-9.3H21L12 3.2z"></path></svg>
        </a>
        <span className="flex items-center gap-1">
          <button type={'button'} onClick={() => setTools(!tools)} aria-label={'أدوات المصحف'} aria-expanded={tools} className="inline-flex items-center justify-center p-gutter-xs text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>tune</span>
          </button>
          <button type={'button'} onClick={toggleMark} aria-label={'إضافة علامة'} aria-pressed={marked} className="inline-flex items-center justify-center p-gutter-xs text-dark-primary">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill={marked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v14l-5.5-3.5L5 19V5z"></path><circle cx="17.5" cy="16.5" r="4" fill="currentColor" stroke="none"></circle><path d="M17.5 14.8v3.4M15.8 16.5h3.4" stroke="#F6F0E4" strokeWidth="1.6"></path></svg>
          </button>
        </span>
      </header>
      <header className={(tools ? '' : 'hidden ') + 'px-page-margin py-gutter-xs bg-dark-surface/75 backdrop-blur-md sticky top-0 z-10 border-b border-dark-outline-variant flex items-center justify-between gap-gutter-xs min-w-0'}>
        <div className="flex items-center gap-gutter-xs shrink-0">
          
          <button id={'mushaf-mode-toggle'} type={'button'} title={'تبديل نمط المصحف'} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-dark-surface-variant border border-accent font-label text-label-sm text-dark-primary shrink-0">
            <span id={'mushaf-mode-label'}>
              المدني
            </span>
          </button>
          <div id={'mushaf-font-controls'} className="hidden inline-flex items-center gap-0.5 px-1 py-0.5 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 shrink-0" aria-label={'حجم خط النص القرآني'}>
            <button id={'font-dec-btn'} type={'button'} aria-label={'تصغير الخط'} className="w-5 h-5 rounded-full flex items-center justify-center font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant">
              أ-
            </button>
            <span id={'font-size-badge'} className="font-mono text-mono-sm text-dark-primary px-1 tabular-nums">
              ٢٢
            </span>
            <button id={'font-inc-btn'} type={'button'} aria-label={'تكبير الخط'} className="w-5 h-5 rounded-full flex items-center justify-center font-label text-label-sm text-dark-on-surface hover:bg-dark-surface-variant">
              أ+
            </button>
          </div>
          <a href={'#/mushaf/format'} aria-label={'تحديد نوع المصحف: مدني أو نص قرآني'} title={'تحديد نوع المصحف'} className="w-7 h-7 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-primary border border-dark-outline-variant/60 flex items-center justify-center shrink-0 hover:bg-dark-surface-container">
            <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
              menu_book
            </span>
          </a>
        </div>
        <span id={'mushaf-page-info'} className="hidden font-label text-label-sm text-dark-on-surface-variant tabular-nums truncate">
          {pageInfo}
        </span>
      </header>
      <main className="px-1.5 md:px-page-margin pt-gutter-xs pb-gutter-sm flex-1 flex flex-col">
        {/* Mushaf Page (Madinah Parchment & Exact Tajweed Colors) */}
        <section onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-label={'صفحة المصحف'} className="py-gutter-sm flex-1 flex flex-col justify-between gap-gutter-md min-w-0">
          {mode === 'mushaf' && page < 3 && surahs ? (
            <div className="rw-frame relative w-full max-w-[540px] mx-auto aspect-[615/1054] overflow-hidden rounded-[6px] shadow-lg">
              <img src={dark ? 'frames/frame-dark.png' : 'frames/frame-light.png'} alt={''} aria-hidden={'true'} className="absolute max-w-none pointer-events-none select-none" style={dark ? { width: '111.75%', left: '-5.87%', top: '-14.93%', height: '129.68%' } : { width: '114.5%', left: '-8%', top: '-15.1%', height: '130.2%' }} />
              <div className="absolute left-[24%] right-[25.5%] top-[3.5%] h-[16.5%] flex items-center justify-center text-center">
                <span className="font-surah font-bold text-[19px] sm:text-[26px] leading-[1.2] whitespace-nowrap" style={{ color: dark ? '#F2EFE9' : '#3B2A1A', WebkitTextStroke: '0.45px currentColor' }}>{'سُورَةُ ' + surahs[page - 1][1]}</span>
              </div>
              <div className="absolute inset-x-[19%] top-[23.5%] bottom-[23.5%] flex flex-col items-center justify-center px-2">
                          <div ref={textRef} id={'mushaf-page-text'} className={'relative z-10 ' + (mode === 'mushaf' ? (page < 3 ? 'flex flex-col min-w-0' : 'flex flex-col justify-between flex-1 min-w-0') : 'flex flex-col gap-gutter-md min-w-0')} dangerouslySetInnerHTML={{ __html: html }} />
              </div>
              <div className="absolute left-[24%] right-[25.5%] bottom-[3.5%] h-[16.5%] flex items-center justify-center text-center">
                <span className="font-label text-[12px] sm:text-[14px]" style={{ color: dark ? '#F2EFE9' : '#3B2A1A' }}>{arDigits(surahs[page - 1][2]) + (surahs[page - 1][2] > 10 ? ' آية' : ' آيات')}</span>
              </div>
            </div>
          ) : (
                      <div ref={textRef} id={'mushaf-page-text'} className={'relative z-10 ' + (mode === 'mushaf' ? (page < 3 ? 'flex flex-col min-w-0' : 'flex flex-col justify-between flex-1 min-w-0') : 'flex flex-col gap-gutter-md min-w-0')} dangerouslySetInnerHTML={{ __html: html }} />
          )}
        </section>
        {toast && <div role={'status'} className="fixed bottom-28 inset-x-0 mx-auto w-max max-w-[80%] rounded-full bg-dark-surface-container-high px-gutter-md py-gutter-xs font-label text-label-sm text-dark-on-surface shadow-lg z-30">{toast}</div>}
      </main>
      {/* Fixed Bottom Dock: Ultra-Compact Mini Player + Ayah Action Sheet + Bottom Tajweed Bar + 4-Tab Navigation */}
      <div id={'rw-dock'} className="fixed bottom-0 inset-x-0 z-20 w-full max-w-md md:max-w-none mx-auto">
        {/* Ultra-Compact Mushaf Mini-Player (appears slimly over the page without blocking reading) */}
        <section id={'mushaf-mini-player'} aria-label={'مشغل المصحف المصغر'} className="hidden mx-auto w-[calc(100%-1.5rem)] max-w-[390px] mb-1.5 bg-dark-surface-container-low/90 backdrop-blur-md border border-dark-outline/30 rounded-2xl px-gutter-sm py-1 shadow-md flex flex-col gap-0.5">
          <div className="flex items-center justify-between gap-gutter-xs min-w-0">
            <div className="flex items-center gap-1 min-w-0">
              <button id={'mini-prev-ayah'} type={'button'} aria-label={'الآية السابقة'} className="w-6 h-6 rounded-full text-dark-on-surface-variant hover:bg-dark-surface-container/75 backdrop-blur-sm flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  skip_next
                </span>
              </button>
              <button id={'mini-play-btn'} type={'button'} aria-label={'تشغيل أو إيقاف التلاوة'} className="w-7 h-7 rounded-full bg-dark-surface-variant border border-accent text-dark-primary flex items-center justify-center shrink-0">
                <span id={'mini-play-icon'} className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  pause
                </span>
              </button>
              <button id={'mini-next-ayah'} type={'button'} aria-label={'الآية التالية'} className="w-6 h-6 rounded-full text-dark-on-surface-variant hover:bg-dark-surface-container/75 backdrop-blur-sm flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  skip_previous
                </span>
              </button>
              <span id={'mini-player-ayah'} className="font-label text-label-sm text-dark-on-surface truncate">
                سورة الفجر • آية ١
              </span>
              <span className="font-label text-label-sm text-dark-on-surface-variant shrink-0">
                •
              </span>
              <span id={'mini-player-reciter'} className="font-label text-label-sm text-dark-primary truncate">
                كريم منصوري
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button id={'mini-speed-btn'} type={'button'} className="px-1.5 py-0.5 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 font-mono text-mono-sm text-dark-on-surface">
                ١×
              </button>
              <button id={'mini-reciter-toggle'} type={'button'} aria-expanded={'false'} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 font-label text-label-sm text-dark-primary">
                <span>
                  القارئ
                </span>
              </button>
              <button id={'close-mini-player'} type={'button'} aria-label={'إغلاق المشغل'} className="w-6 h-6 rounded-full flex items-center justify-center text-dark-on-surface-variant hover:bg-dark-surface-container/75 backdrop-blur-sm">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  close
                </span>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-wrap pt-1">
            <button id={'mini-scope-btn'} type={'button'} aria-label={'نطاق التشغيل'} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] text-dark-on-surface">
              <span className="material-symbols-outlined text-[14px]" aria-hidden={'true'}>playlist_play</span>
              <span id={'mini-scope-label'}>حتى نهاية السورة</span>
            </button>
            <button id={'mini-rpt-btn'} type={'button'} aria-label={'تكرار الآية'} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] text-dark-on-surface">
              <span className="material-symbols-outlined text-[14px]" aria-hidden={'true'}>repeat</span>
              <span id={'mini-rpt-label'}>بلا تكرار</span>
            </button>
            <button id={'mini-sleep-btn'} type={'button'} aria-label={'مؤقّت النوم'} className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] text-dark-on-surface">
              <span className="material-symbols-outlined text-[14px]" aria-hidden={'true'}>bedtime</span>
              <span id={'mini-sleep-label'}>مؤقّت النوم</span>
            </button>
            <span id={'mini-player-err'} className="hidden font-label text-[11px] text-dark-error"></span>
          </div>
          <div id={'mini-reciter-drawer'} className="hidden border-t border-dark-outline-variant pt-1.5 px-1"><ReciterPicker /></div>
        </section>
        {/* Ayah Options Sheet (shown automatically when an ayah is tapped) */}
        <section id={'ayah-action-sheet'} aria-label={'خيارات الآية'} className="hidden mx-page-margin mb-gutter-sm bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md p-gutter-sm shadow-sm flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-xs border-b border-dark-outline-variant pb-gutter-xs">
            <div className="flex items-center gap-gutter-xs min-w-0">
              <span className="material-symbols-outlined text-title-md text-dark-primary shrink-0" aria-hidden={'true'}>
                auto_awesome
              </span>
              <span id={'selected-ayah-label'} className="font-label text-label-sm text-dark-on-surface truncate">
                سورة الفجر • آية ١
              </span>
            </div>
            <button id={'close-ayah-sheet'} type={'button'} aria-label={'إغلاق خيارات الآية'} className="w-7 h-7 rounded-full flex items-center justify-center text-dark-on-surface-variant hover:bg-dark-surface-container/75 backdrop-blur-sm shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                close
              </span>
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            <a id={'ayah-tafsir-link'} href={'#/s/Tafsir'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                menu_book
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                تفسير
              </span>
            </a>
            <button type={'button'} data-action={'نسخ الآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                content_copy
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                نسخ
              </span>
            </button>
            <button type={'button'} data-action={'استماع للآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                volume_up
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                استماع
              </span>
            </button>
            <button type={'button'} data-action={'إضافة علامة مرجعية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                bookmark_add
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                علامة
              </span>
            </button>
            <a id={'ayah-details-link'} href={'#/ayah'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                info
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                تفاصيل
              </span>
            </a>
            <button type={'button'} data-action={'حفظ مقطع'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                content_cut
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                مقطع
              </span>
            </button>
            <button type={'button'} data-action={'تلوين الآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                palette
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                تلوين
              </span>
            </button>
            <button type={'button'} data-action={'البحث عن كلمة'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                search
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                البحث عن كلمة
              </span>
            </button>
            <button type={'button'} data-action={'الآيات المتشابهة'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                compare_arrows
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                شبيهه
              </span>
            </button>
            <button type={'button'} data-action={'إعراب الآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                spellcheck
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                إعراب
              </span>
            </button>
            <button type={'button'} data-action={'دروس التجويد'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                school
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                دروس التجويد
              </span>
            </button>
            <button type={'button'} data-action={'إضافة ملاحظة'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                edit_note
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                ملاحظة
              </span>
            </button>
            <button type={'button'} data-action={'تكرار الآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                repeat
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                تكرار
              </span>
            </button>
            <button type={'button'} data-action={'إضافة إلى مجموعات'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                folder_special
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                مجموعات
              </span>
            </button>
            <button type={'button'} data-action={'مشاركة الآية'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                share
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                مشاركة
              </span>
            </button>
            <button type={'button'} data-action={'ضبط تذكير'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                notifications_active
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                تذكير
              </span>
            </button>
            <a href={'#/mushaf/index'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                toc
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                الفهرست
              </span>
            </a>
            <button type={'button'} data-action={'بحث'} className="ayah-opt flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded bg-dark-surface-container/75 backdrop-blur-sm hover:bg-dark-surface-variant text-dark-on-surface border border-dark-outline-variant/60">
              <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                manage_search
              </span>
              <span className="font-label text-label-sm text-center leading-tight">
                بحث
              </span>
            </button>
          </div>
          {/* Interactive Sub-Panel for Word Search & Similar Ayahs (شبيهه) */}
          <div id={'ayah-detail-drawer'} className="hidden border-t border-dark-outline-variant pt-gutter-xs flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span id={'detail-drawer-title'} className="font-label text-label-sm text-dark-primary">
              </span>
              <button id={'close-detail-drawer'} type={'button'} aria-label={'إغلاق النافذة الفرعية'} className="text-dark-on-surface-variant hover:text-dark-on-surface">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  close
                </span>
              </button>
            </div>
            <div id={'word-search-box'} className="hidden flex items-center gap-gutter-xs bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded px-gutter-sm py-1">
              <span className="material-symbols-outlined text-body-md text-dark-on-surface-variant" aria-hidden={'true'}>
                search
              </span>
              <input id={'word-search-input'} type={'text'} placeholder={'ابحث عن كلمة في القرآن...'} className="w-full bg-transparent border-0 p-0 font-body text-body-md text-dark-on-surface focus:ring-0" />
            </div>
            <div id={'ayah-note-box'} className="hidden flex items-center gap-gutter-xs">
              <input id={'ayah-note-input'} type={'text'} placeholder={'اكتب ملاحظتك حول هذه الآية...'} className="flex-1 bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded px-gutter-sm py-1 font-body text-body-md text-dark-on-surface focus:ring-0" />
              <button id={'save-ayah-note'} type={'button'} className="px-gutter-md py-1 rounded bg-dark-primary text-dark-on-primary font-label text-label-sm shrink-0">
                حفظ
              </button>
            </div>
            <div id={'detail-drawer-list'} className="flex flex-col gap-1.5 max-h-36 overflow-y-auto">
            </div>
          </div>
          <span id={'ayah-action-status'} className="hidden font-label text-label-sm text-dark-primary text-center pt-gutter-xs border-t border-dark-outline-variant">
          </span>
        </section>
        <footer id={'rw-footer'} className="w-full px-page-margin py-0.5 grid grid-cols-3 items-center bg-dark-surface border-t border-dark-outline-variant">
          <a href={'#/mushaf/index?seg=juz'} id={'rw-footer-juz'} className="font-label text-[12px] font-medium text-dark-primary justify-self-start hover:opacity-80">{first ? 'الجزء ' + juzNo : ''}</a>
          <button type={'button'} onClick={() => { setGotoVal(''); setGotoErr(''); setGotoOpen(true); }} aria-label={'الانتقال إلى صفحة'} className="justify-self-center inline-flex items-center justify-center px-2.5 py-0 min-w-[38px] rounded-full border border-dark-outline bg-dark-surface text-dark-primary">
            <span className="font-label text-[12px] font-medium">{arDigits(page)}</span>
          </button>
          <a href={'#/mushaf/index?seg=hizb'} id={'rw-footer-hizb'} className="font-label text-[12px] font-medium text-dark-primary justify-self-end hover:opacity-80">{first ? 'الحزب ' + hizbNo : ''}</a>
        </footer>
        {/* Bottom Tajweed Color Explanation Bar (aligned with bottom navigation) */}
        <div id={'rw-tajweed-bar'} className="px-page-margin py-gutter-xs bg-dark-surface border-t border-dark-outline-variant flex flex-col gap-1">
          <div className="flex items-center justify-between gap-gutter-xs flex-wrap" aria-label={'ألوان أحكام التجويد'}>
            <div className="flex items-center gap-1.5" role={'group'} aria-label={'أزرار ألوان التجويد الثمانية'}>
              <button type={'button'} data-rule={'lazim'} data-rule-name={ruleName('lazim')} aria-label={'مد لازم ست حركات'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('lazim', dark) }}>
              </button>
              <button type={'button'} data-rule={'wajib'} data-rule-name={ruleName('wajib')} aria-label={'مد واجب أربع أو خمس حركات'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('wajib', dark) }}>
              </button>
              <button type={'button'} data-rule={'jaiz'} data-rule-name={ruleName('jaiz')} aria-label={'مد جائز'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('jaiz', dark) }}>
              </button>
              <button type={'button'} data-rule={'tabii'} data-rule-name={ruleName('tabii')} aria-label={'مد طبيعي حركتان'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('tabii', dark) }}>
              </button>
              <button type={'button'} data-rule={'ghunna'} data-rule-name={ruleName('ghunna')} aria-label={'غنة وإخفاء حركتان'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('ghunna', dark) }}>
              </button>
              <button type={'button'} data-rule={'idgham'} data-rule-name={ruleName('idgham')} aria-label={'إدغام وما لا يلفظ'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('idgham', dark) }}>
              </button>
              <button type={'button'} data-rule={'tafkhim'} data-rule-name={ruleName('tafkhim')} aria-label={'تفخيم'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('tafkhim', dark) }}>
              </button>
              <button type={'button'} data-rule={'qalqala'} data-rule-name={ruleName('qalqala')} aria-label={'قلقلة'} aria-pressed={'false'} className="tajweed-dot w-3.5 h-3.5 rounded-full border border-light-surface-container-lowest ring-1 ring-light-outline-variant transition-transform duration-state-change" style={{ backgroundColor: ruleColor('qalqala', dark) }}>
              </button>
            </div>
            <div className="flex items-center gap-1.5 min-w-0">
              <span id={'tajweed-rule-label'} className="flex-1 min-w-0 font-label text-label-sm text-dark-on-surface-variant truncate" data-design-text-token={'label-sm'}>
                المس أي لون لعرض حكمه
              </span>
              <button id={'toggle-tajweed-legend'} type={'button'} aria-expanded={'false'} className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 font-label text-label-sm text-dark-primary">
                <span>
                  الشرح
                </span>
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  expand_less
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AyahMenu />
    <TasmeeBar />
    <ReaderHud page={page} flash={flash} />
    {wheel && <TajweedWheel onClose={() => setWheel(false)} />}
    {gotoOpen && (
      <div role={'dialog'} aria-modal={'true'} aria-labelledby={'goto-title'} onClick={(e) => { if (e.target === e.currentTarget) setGotoOpen(false); }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4">
        <div className="w-full max-w-[320px] rounded-2xl border border-dark-outline/30 bg-dark-surface-container p-5 shadow-2xl">
          <h2 id={'goto-title'} className="font-title text-[20px] leading-[28px] font-medium text-dark-on-surface text-center mb-3">الانتقال إلى صفحة</h2>
          <input autoFocus value={gotoVal} onChange={(e) => setGotoVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') submitGoto(); if (e.key === 'Escape') setGotoOpen(false); }} inputMode={'numeric'} dir={'ltr'} placeholder={'١ - ٦٠٤'} aria-label={'رقم الصفحة المطلوبة'} className="w-full rounded-xl border border-dark-outline/40 bg-dark-surface px-4 py-2.5 text-center font-label text-[20px] font-medium text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-dark-primary" />
          {gotoErr && <p className="text-center font-title text-[13px] text-dark-error mt-2">{gotoErr}</p>}
          <div className="flex items-center gap-2.5 mt-4">
            <button type={'button'} onClick={submitGoto} className="flex-1 rounded-full bg-dark-primary text-dark-on-primary py-2.5 font-title text-[16px] font-medium">انتقل</button>
            <button type={'button'} onClick={() => setGotoOpen(false)} className="flex-1 rounded-full border border-dark-outline/40 text-dark-on-surface-variant py-2.5 font-title text-[16px] font-medium">إلغاء</button>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
