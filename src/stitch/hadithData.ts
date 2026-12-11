// @ts-nocheck
/**
 * بيانات كاشف الحديث: لقطة كاملة من تحقيقات موقع الموسوعة (public/data/hadithcheck/all.json، أُخذت من قاعدة الموقع نفسها)،
 * مع ما يصل لاحقاً من تحقيقات جديدة (يجلبها السكربت من الموقع عند كل فتح، ويحفظها محلياً في rw_hc_delta).
 */
import { loadEdits, mountHadithAdmin } from './hadithAdmin';
const san = (t) => String(t || '').replace(/✍️[^\n]*/g, '').replace(/https?:\/\/\S+/g, '').trim();
export async function loadHC() {
  const j = await fetch('/data/hadithcheck/all.json').then((r) => r.json()).catch(() => ({ items: [] }));
  const base = (j.items || []).filter((r) => r.kind === 'تحقيق' && (r.hadith_text || r.answer)).map((r) => ({ v: (r.verdict || 'غير محدد'), a: r.attributed_to || '', d: String(r.posted_at || '').slice(0, 10), q: r.hadith_text ? '«' + r.hadith_text + '»' : 'تحقيق حديثي', f: san(r.answer) || 'لم يُضف نص التحقيق بعد.' })).map((x) => ({ ...x, k: x.q }));
  let delta = []; try { delta = JSON.parse(localStorage.getItem('rw_hc_delta') || '[]'); } catch (e) {}
  const seen = new Set(base.map((x) => x.q));
  delta.forEach((x) => { if (!seen.has(x.q)) { seen.add(x.q); base.unshift(x); } });
  base.forEach((x) => { x.k = x.k || x.q; });
  const E = await loadEdits().catch(() => ({}));
  base.forEach((x) => { const e = E[x.k]; if (e) { x.v = e.v; x.a = e.a; x.q = e.q; x.f = e.f; x.ed = 1; } });
  window.__rwHCadmin = mountHadithAdmin;
  window.__rwHC = base; window.__rwHCnew = [];
}
