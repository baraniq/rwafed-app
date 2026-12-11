// @ts-nocheck
/** جدول الاستخارة بالصفحات منقول حرفيًا من روافد ك (/data/istikharah)، وتقسيمه بقواعد روافد ك نفسها */
let P = null;
export const loadIst = () => P || (P = Promise.all([
  fetch('/data/istikharah/results.json').then((r) => r.json()),
  fetch('/data/istikharah/levels.json').then((r) => r.json()),
]).then(([results, levels]) => ({ results, levels })));

/** مستويات روافد ك: الاسم، ومقابله في أنماط بطاقات الستيتش */
export const LV = { 1: ['ممتازة · جيدة جدًا', 'excellent'], 2: ['جيدة', 'good'], 3: ['جيدة بشروط', 'conditional'], 4: ['محيّرة · وسط', 'conditional'], 5: ['غير جيدة · سيئة', 'bad'], 6: ['سيئة جدًا', 'bad'] };

const MOD = new Set('غير جيد جيدة جيده جدا جداً جدًا جداُ وسط ووسط سيئة سيء سيئ محيرة محيّرة محير محيّر ومحير مخير مخيرة وممتازة وممتاز ممتازة ممتاز بل مائلة ومائلة مائل ومائل إلى الى للجيد للجيدة للسيء الجيد الجيدة السيء السيئة الحسن حالياً حاليا بتاتاً بتاتا نهائياً نهائيا وثباتاً الخيرة الاستخارة إنها انها ليست وقريبة قريبة من لا تقدم تفعل'.split(' '));
/** يفصل الحكم في أول النص (وسم البطاقة) عن بقيته، كما في verdictSpan بروافد ك */
function verdict(text) {
  const t = String(text || '').trim(), W = t.split(/(\s+)/);
  let n = 0, i = 0;
  for (; i < W.length; i += 2) {
    const w = W[i], bare = w.replace(/[ً-ْ]/g, '').replace(/[,،:.؛]+$/, '');
    if (!MOD.has(bare) || n >= 6) break;
    n++;
    if (/[,،:.؛]$/.test(w)) { i += 2; break; }
  }
  if (!n) return { tag: '', text: t };
  const head = W.slice(0, Math.min(i, W.length)).join('').trim().replace(/[,،:.؛]+$/, '');
  return { tag: head, text: t.slice(t.indexOf(head) + head.length) };
}

/** مدخل صفحة بصيغة سكربت شاشة النتيجة (25) */
export function istEntry(data, page) {
  const d = data.results[String(page)], L = data.levels[String(page)];
  if (!d || !L) return null;
  const a0 = String(d[0]).trim(), k0 = a0.search(/\S*[ً-ْ]/);
  const head = (k0 > 0 ? a0.slice(0, k0) : a0).replace(/[:\s]+$/, ''), verse = k0 > 0 ? a0.slice(k0).replace(/^[:\s]+/, '').trim() : '';
  const sec = (x, lv) => { const v = verdict(x); return { level: LV[lv][1], badge: LV[lv][0], tag: v.tag, text: v.text }; };
  const m = head.match(/من سورة\s*(\S+)/);
  return { head, surah: m ? m[1] : '', verse: verse ? '﴿' + verse + '﴾' : '', rating: LV[L[0]][0],
    general: sec(d[1], L[0]), transaction: sec(d[2], L[1]), marriage: sec(d[3], L[2]) };
}
